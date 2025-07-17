import { useCallback, useState } from 'react';
import { message } from 'antd';

export interface UseImageUploadProps {
  onFileChange?: (file: File | null) => void;
  maxSize?: number; // in MB
}

export const useImageUpload = ({ onFileChange, maxSize = 2 }: UseImageUploadProps = {}) => {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const validateFile = useCallback(
    (file: File): boolean => {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];

      if (!validTypes.includes(file.type)) {
        message.error('Chỉ hỗ trợ file PNG, JPG!');
        return false;
      }

      const maxSizeInBytes = maxSize * 1024 * 1024;
      if (file.size > maxSizeInBytes) {
        message.error(`Kích thước file không được vượt quá ${maxSize}MB!`);
        return false;
      }

      return true;
    },
    [maxSize]
  );

  const handleFileUpload = useCallback(
    (file: File) => {
      if (!validateFile(file)) {
        return false;
      }

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setImageUrl(previewUrl);
      setSelectedFile(file);

      // Notify parent component
      onFileChange?.(file);

      return false; // Prevent default upload behavior
    },
    [validateFile, onFileChange]
  );

  const removeImage = useCallback(() => {
    if (imageUrl && imageUrl.startsWith('blob:')) {
      URL.revokeObjectURL(imageUrl);
    }
    setImageUrl('');
    setSelectedFile(null);
    onFileChange?.(null);
  }, [imageUrl, onFileChange]);

  return {
    imageUrl,
    setImageUrl,
    selectedFile,
    handleFileUpload,
    removeImage
  };
};
