import React, { useState } from 'react';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Image, List, Modal, message } from 'antd';
import { MAX_IMAGE_UPLOAD_SIZE_MB } from '@/constants/common';

interface ImageUploadModalProps {
  open: boolean;
  onClose: () => void;
  onDone: (base64Urls: string[]) => void;
}

const ImageUploadModal: React.FC<ImageUploadModalProps> = ({ open, onClose, onDone }) => {
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [base64Urls, setBase64Urls] = useState<string[]>([]);

  // Validate file
  const validate = (file: File): { pass: boolean; message: string } => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
      return { pass: false, message: 'Ảnh không đúng định dạng JPG hoặc PNG!' };
    }
    if (file.size / 1024 / 1024 > MAX_IMAGE_UPLOAD_SIZE_MB) {
      return { pass: false, message: `Ảnh không được vượt quá ${MAX_IMAGE_UPLOAD_SIZE_MB}MB!` };
    }
    return { pass: true, message: '' };
  };

  // Convert file to base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  // Xử lý chọn file
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles: File[] = [];

    files.forEach((file) => {
      const { pass, message: msg } = validate(file);
      if (pass) {
        validFiles.push(file);
      } else {
        message.error(msg);
      }
    });

    if (validFiles.length) {
      setPreviewUrls((prev) => [...prev, ...validFiles.map((file) => URL.createObjectURL(file))]);

      // Convert files to base64
      const base64Promises = validFiles.map((file) => fileToBase64(file));
      const base64Results = await Promise.all(base64Promises);
      setBase64Urls((prev) => [...prev, ...base64Results]);
    }
    e.target.value = '';
  };

  // Xóa ảnh khỏi danh sách
  const handleRemove = (index: number) => {
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
    setBase64Urls((prev) => prev.filter((_, i) => i !== index));
  };

  // Hoàn thành - trả về base64 URLs
  const handleDone = () => {
    if (base64Urls.length === 0) {
      message.warning('Vui lòng chọn ít nhất một ảnh!');
      return;
    }
    onDone(base64Urls);
    setPreviewUrls([]);
    setBase64Urls([]);
  };

  // Đóng modal reset state
  const handleClose = () => {
    setPreviewUrls([]);
    setBase64Urls([]);
    onClose();
  };

  return (
    <Modal
      open={open}
      title='Upload ảnh từ máy tính'
      onCancel={handleClose}
      onOk={handleDone}
      okText='Hoàn thành'
      destroyOnClose
    >
      <input
        type='file'
        accept='image/*'
        multiple
        style={{ display: 'none' }}
        id='image-upload-input'
        onChange={handleFileChange}
      />
      <Button icon={<PlusOutlined />} onClick={() => document.getElementById('image-upload-input')?.click()}>
        Chọn ảnh
      </Button>
      <List
        grid={{ gutter: 16, column: 4 }}
        dataSource={previewUrls}
        style={{ marginTop: 16 }}
        renderItem={(url, idx) => (
          <List.Item>
            <div style={{ position: 'relative' }}>
              <Image src={url} width={100} height={100} style={{ objectFit: 'cover' }} />
              <Button
                icon={<DeleteOutlined />}
                size='small'
                danger
                style={{ position: 'absolute', top: 4, right: 8 }}
                onClick={() => handleRemove(idx)}
              />
            </div>
          </List.Item>
        )}
      />
    </Modal>
  );
};

export default ImageUploadModal;
