import { FileUnknownOutlined } from '@ant-design/icons';
import { Image, ImageProps, Spin } from 'antd';
import { MINIO_ROOT_PATH } from '@/constants/common';
import { useCachedImage } from '@/hooks/useCachedImage';
import { CACHE_CONFIG } from '@/config/cacheConfig';

interface MinioImageFilesProps extends Omit<ImageProps, 'src'> {
  endPoint: string;
  alt?: string;
  width?: number;
  height?: number;
  ttl?: number; // Cache TTL in milliseconds
  showProgress?: boolean;
  fallback?: string;
}

const MinioImageFiles: React.FC<MinioImageFilesProps> = ({
  endPoint,
  alt,
  ttl = CACHE_CONFIG.TTL,
  showProgress = false,
  fallback,
  ...rest
}) => {
  const imageUrl = `${MINIO_ROOT_PATH}${endPoint}`;
  const fallbackUrl = fallback ? `${window.location.origin}${fallback}` : undefined;

  const { image, status, progress } = useCachedImage(imageUrl, {
    ttl,
    fallbackUrl
  });

  // Loading state
  if (status === 'loading') {
    return (
      <div className='flex flex-col items-center justify-center p-4'>
        <Spin size='small' />
        {showProgress && <div className='mt-2 text-sm text-gray-500'>Loading... {progress}%</div>}
      </div>
    );
  }

  // Error state
  if (status === 'failed') {
    return (
      <div className='flex flex-col items-center justify-center p-4'>
        <FileUnknownOutlined />
      </div>
    );
  }

  // Success state
  if (status === 'loaded' && image) {
    return <Image src={image.src} alt={alt} {...rest} />;
  }

  return null;
};

export default MinioImageFiles;
