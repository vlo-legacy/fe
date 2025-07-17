import React from 'react';
import { DeleteOutlined, InboxOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import { Button } from 'antd';
import Dragger from 'antd/es/upload/Dragger';
import { UseImageUploadProps, useImageUpload } from '../../../hooks/useImageUpload';
import { MINIO_ROOT_PATH } from '@/constants/common';

export interface ImageUploaderProps extends UseImageUploadProps {
  label?: string;
  disabled?: boolean;
  description?: string;
  className?: string;
  style?: React.CSSProperties;
  initialImageUrl?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label = 'Logo ngân hàng',
  disabled = false,
  description = 'PNG, JPG tối đa 2MB. Khuyến nghị 64×64px',
  className,
  style,
  initialImageUrl,
  onFileChange,
  maxSize
}) => {
  const { imageUrl, setImageUrl, handleFileUpload, removeImage } = useImageUpload({
    onFileChange,
    maxSize
  });
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (initialImageUrl) {
      setImageUrl(initialImageUrl);
    }
  }, [initialImageUrl, setImageUrl]);

  // Determine image source: server image (with MINIO_ROOT_PATH) or local preview (blob URL)
  const getImageSrc = () => {
    if (!imageUrl) return '';

    // If it's a blob URL (local preview), use as is
    if (imageUrl.startsWith('blob:')) {
      return imageUrl;
    }

    // If it's from server, prepend MINIO_ROOT_PATH
    return `${MINIO_ROOT_PATH}${imageUrl}`;
  };

  const handleChangeImage = () => {
    removeImage();
    // Trigger file picker after removing image
    setTimeout(() => {
      fileInputRef.current?.click();
    }, 100);
  };

  const uploadProps: UploadProps = {
    name: 'file',
    listType: 'picture-card',
    className: 'image-uploader',
    showUploadList: false,
    beforeUpload: handleFileUpload,
    disabled
  };

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
    // Reset input value to allow selecting the same file again
    event.target.value = '';
  };

  return (
    <div className={className} style={style}>
      <label style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>{label}</label>

      {imageUrl ? (
        <div
          style={{
            border: '1px dashed #d9d9d9',
            borderRadius: 6,
            padding: 24,
            textAlign: 'center',
            backgroundColor: '#fafafa',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <div style={{ width: '100%' }}>
            <img
              src={getImageSrc()}
              alt='uploaded'
              style={{ width: '100%', maxWidth: 120, height: 'auto', marginBottom: 16 }}
            />
            <div>
              <Button icon={<DeleteOutlined />} size='small' danger onClick={handleChangeImage} disabled={disabled}>
                Thay đổi
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <Dragger
          name='file'
          multiple={false}
          accept='.png,.jpg,.jpeg'
          showUploadList={false}
          maxCount={1}
          customRequest={({ onSuccess }) => {
            setTimeout(() => {
              onSuccess?.('ok');
            }, 0);
          }}
          style={{
            border: '1px dashed #d9d9d9',
            borderRadius: 8,
            background: '#fafafa',
            textAlign: 'center'
          }}
          {...uploadProps}
        >
          <p style={{ fontSize: 24, color: '#999', marginBottom: 8, marginTop: 8 }}>
            <InboxOutlined />
          </p>
          <p style={{ fontSize: 12, color: '#999' }}>{description}</p>
          <Button type='default'>Chọn ảnh</Button>
        </Dragger>
      )}

      {/* Hidden file input for programmatic file selection */}
      <input
        ref={fileInputRef}
        type='file'
        accept='image/*'
        onChange={handleFileInputChange}
        style={{ display: 'none' }}
      />
    </div>
  );
};
