// src/hooks/useCachedImage.ts
import { useCallback, useEffect, useState } from 'react';
import { indexedDBImageCache } from '@/service/indexedDBImageCache';

interface UseCachedImageOptions {
  ttl?: number; // Time to live in milliseconds
  preload?: boolean; // Start loading immediately
  fallbackUrl?: string; // Fallback image if failed
}

export const useCachedImage = (url: string, options: UseCachedImageOptions = {}) => {
  const { ttl, preload = true, fallbackUrl } = options;

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'loaded' | 'failed'>('idle');
  const [error, setError] = useState<Error | null>(null);
  const [progress, setProgress] = useState(0);

  const loadImage = useCallback(async () => {
    if (!url) return;

    setStatus('loading');
    setError(null);
    setProgress(0);

    try {
      // Get cached blob URL
      const blobUrl = await indexedDBImageCache.getImage(url, ttl);

      // Create image element
      const img = new Image();

      // Track loading progress (approximation)
      const progressInterval = setInterval(() => {
        setProgress((prev) => Math.min(prev + 10, 90));
      }, 100);

      await new Promise<void>((resolve, reject) => {
        img.onload = () => {
          clearInterval(progressInterval);
          setProgress(100);
          resolve();
        };

        img.onerror = () => {
          clearInterval(progressInterval);
          reject(new Error('Failed to load image'));
        };

        img.src = blobUrl;
      });

      setImage(img);
      setStatus('loaded');
    } catch (err) {
      const error = err as Error;
      setError(error);

      // Try fallback
      if (fallbackUrl && fallbackUrl !== url) {
        try {
          const fallbackBlobUrl = await indexedDBImageCache.getImage(fallbackUrl, ttl);
          const fallbackImg = new Image();

          await new Promise<void>((resolve, reject) => {
            fallbackImg.onload = () => resolve();
            fallbackImg.onerror = () => reject(new Error('Fallback also failed'));
            fallbackImg.src = fallbackBlobUrl;
          });

          setImage(fallbackImg);
          setStatus('loaded');
        } catch {
          setStatus('failed');
        }
      } else {
        setStatus('failed');
      }
    }
  }, [url, ttl, fallbackUrl]);

  const reload = useCallback(() => {
    loadImage();
  }, [loadImage]);

  useEffect(() => {
    if (preload) {
      loadImage();
    }
  }, [loadImage, preload]);

  return {
    image,
    status,
    error,
    progress,
    reload
  } as const;
};
