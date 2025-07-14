import { Image, ImageProps } from 'antd';
import { MINIO_URL } from '@/constants/common';

const MinioImageFiles = ({
  endPoint,
  alt,
  ...rest
}: {
  endPoint: string;
  alt?: string;
  width?: number;
  height?: number;
} & ImageProps) => {
  return <Image src={`${MINIO_URL}${endPoint}`} alt={alt} {...rest} />;
};

export default MinioImageFiles;
