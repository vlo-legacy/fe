import { DBSchema, IDBPDatabase, openDB } from 'idb';
import { CACHE_CONFIG } from '@/config/cacheConfig';

interface ImageCacheDB extends DBSchema {
  images: {
    key: string;
    value: {
      url: string;
      blob: Blob;
      timestamp: number;
      expires: number;
      size: number;
      mimeType: string;
    };
  };
  metadata: {
    key: string;
    value: {
      totalSize: number;
      lastCleanup: number;
    };
  };
}

class IndexedDBImageCache {
  private db: IDBPDatabase<ImageCacheDB> | null = null;
  private memoryCache = new Map<string, string>(); // url -> blobUrl
  private readonly maxCacheSize = CACHE_CONFIG.MAX_CACHE_SIZE;
  private readonly defaultTTL = CACHE_CONFIG.TTL;

  async init() {
    if (this.db) return;

    try {
      this.db = await openDB<ImageCacheDB>('ImageCache', 1, {
        upgrade(db) {
          // Store cho images
          const imageStore = db.createObjectStore('images', { keyPath: 'url' });
          (imageStore as any).createIndex('expires', 'expires');
          (imageStore as any).createIndex('timestamp', 'timestamp');

          // Store cho metadata
          db.createObjectStore('metadata', { keyPath: 'key' });
        }
      });

      // Auto cleanup khi init
      this.autoCleanup();
    } catch (error) {
      console.error('Failed to initialize IndexedDB:', error);
    }
  }

  async getImage(url: string, customTTL?: number): Promise<string> {
    await this.init();

    if (!this.db) {
      // Fallback nếu IndexedDB fail
      return this.loadImageDirect(url);
    }

    // Check memory cache trước
    if (this.memoryCache.has(url)) {
      return this.memoryCache.get(url)!;
    }

    try {
      // Check IndexedDB
      const cached = await this.db.get('images', url);
      if (cached && cached.expires > Date.now()) {
        const blobUrl = URL.createObjectURL(cached.blob);
        this.memoryCache.set(url, blobUrl);

        // Update last access time
        cached.timestamp = Date.now();
        await this.db.put('images', cached);

        return blobUrl;
      }

      // Cache miss hoặc expired - fetch mới
      return await this.fetchAndCache(url, customTTL);
    } catch (error) {
      console.error('Error accessing cache:', error);
      return this.loadImageDirect(url);
    }
  }

  private async fetchAndCache(url: string, customTTL?: number): Promise<string> {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status}`);
    }

    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);
    const ttl = customTTL || this.defaultTTL;

    // Cache trong IndexedDB
    const cacheEntry = {
      url,
      blob,
      timestamp: Date.now(),
      expires: Date.now() + ttl,
      size: blob.size,
      mimeType: blob.type
    };

    try {
      await this.db!.put('images', cacheEntry);
      await this.updateTotalSize(blob.size);

      // Check cache size limit
      await this.enforceStorageLimit();
    } catch (error) {
      console.error('Failed to cache image:', error);
    }

    // Cache trong memory
    this.memoryCache.set(url, blobUrl);
    return blobUrl;
  }

  private async loadImageDirect(url: string): Promise<string> {
    const response = await fetch(url);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  }

  private async updateTotalSize(deltaSize: number) {
    try {
      const metadata = (await this.db!.get('metadata', 'cache_stats')) || {
        key: 'cache_stats',
        totalSize: 0,
        lastCleanup: Date.now()
      };

      metadata.totalSize += deltaSize;
      await this.db!.put('metadata', metadata);
    } catch (error) {
      console.error('Failed to update cache metadata:', error);
    }
  }

  async enforceStorageLimit() {
    try {
      const metadata = await this.db!.get('metadata', 'cache_stats');
      if (!metadata || metadata.totalSize < this.maxCacheSize) return;

      // Lấy tất cả images, sort theo timestamp cũ nhất
      const allImages = await this.db!.getAll('images');
      allImages.sort((a, b) => a.timestamp - b.timestamp);

      let freedSize = 0;
      const targetReduction = this.maxCacheSize * 0.3; // Remove 30% khi over limit

      for (const image of allImages) {
        if (freedSize >= targetReduction) break;

        await this.db!.delete('images', image.url);
        freedSize += image.size;

        // Clear memory cache tương ứng
        this.memoryCache.delete(image.url);
      }

      // Update metadata
      metadata.totalSize -= freedSize;
      await this.db!.put('metadata', metadata);

      console.log(`Cache cleanup: freed ${(freedSize / 1024 / 1024).toFixed(2)}MB`);
    } catch (error) {
      console.error('Cache enforcement failed:', error);
    }
  }

  async cleanup() {
    if (!this.db) return;

    try {
      const now = Date.now();
      const transaction = this.db.transaction(['images'], 'readwrite');
      const store = transaction.objectStore('images');
      const index = store.index('expires' as never);

      // Lấy tất cả expired items
      const expiredCursor = await index.openCursor(IDBKeyRange.upperBound(now));
      let freedSize = 0;

      while (expiredCursor) {
        const image = expiredCursor.value;
        freedSize += image.size;

        // Xóa khỏi memory cache
        this.memoryCache.delete(image.url);

        // Xóa khỏi IndexedDB
        await expiredCursor.delete();
        await expiredCursor.continue();
      }

      // Update metadata
      if (freedSize > 0) {
        const metadata = await this.db.get('metadata', 'cache_stats');
        if (metadata) {
          metadata.totalSize = Math.max(0, metadata.totalSize - freedSize);
          metadata.lastCleanup = now;
          await this.db.put('metadata', metadata);
        }

        console.log(`Cleanup completed: freed ${(freedSize / 1024 / 1024).toFixed(2)}MB`);
      }
    } catch (error) {
      console.error('Cache cleanup failed:', error);
    }
  }

  private async autoCleanup() {
    try {
      const metadata = await this.db!.get('metadata', 'cache_stats');
      const lastCleanup = metadata?.lastCleanup || 0;
      const cleanupInterval = CACHE_CONFIG.CLEANUP_INTERVAL;

      if (Date.now() - lastCleanup > cleanupInterval) {
        await this.cleanup();
      }
    } catch (error) {
      console.error('Auto cleanup failed:', error);
    }
  }

  async getCacheStats() {
    if (!this.db) return null;

    try {
      const metadata = await this.db.get('metadata', 'cache_stats');
      const allImages = await this.db.getAll('images');

      return {
        totalItems: allImages.length,
        totalSize: metadata?.totalSize || 0,
        memoryItems: this.memoryCache.size,
        lastCleanup: metadata?.lastCleanup || 0
      };
    } catch (error) {
      console.error('Failed to get cache stats:', error);
      return null;
    }
  }

  async clearAll() {
    try {
      // Clear memory cache
      this.memoryCache.forEach((blobUrl) => URL.revokeObjectURL(blobUrl));
      this.memoryCache.clear();

      // Clear IndexedDB
      if (this.db) {
        await this.db.clear('images');
        await this.db.clear('metadata');
      }

      console.log('Cache cleared successfully');
    } catch (error) {
      console.error('Failed to clear cache:', error);
    }
  }

  async preloadImages(urls: string[], ttl?: number): Promise<void> {
    const promises = urls.map((url) =>
      this.getImage(url, ttl).catch((error) => {
        console.error(`Failed to preload ${url}:`, error);
        return null;
      })
    );

    await Promise.allSettled(promises);
  }
}

export const indexedDBImageCache = new IndexedDBImageCache();
