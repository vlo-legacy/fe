import React, { useMemo, useState } from 'react';
import { DownloadOutlined, FileExcelOutlined, UploadOutlined } from '@ant-design/icons';
import { Button, Modal, Upload, UploadFile, message, notification } from 'antd';
import { QuanLyTaiKhoanApi } from '@/service/API';
import { validateExcelFile } from '@/utilities/file';

interface ImportPhoneDialogProps {
  open: boolean;
  onClose: () => void;
}

const ImportPhoneDialog: React.FC<ImportPhoneDialogProps> = ({ open, onClose }) => {
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [loading, setLoading] = useState(false);

  const isFileChosen = useMemo(() => fileList.length > 0, [fileList]);

  //   const handleDownloadTemplate = () => {
  //     // Tạo file template Excel mẫu
  //     const templateData = [
  //       ['STT', 'Số điện thoại', 'Ghi chú'],
  //       ['1', '0123456789', 'Ví dụ số điện thoại'],
  //       ['2', '0987654321', 'Ví dụ số điện thoại khác']
  //     ];

  //     // Tạo CSV content
  //     const csvContent = templateData.map((row) => row.join(',')).join('\n');
  //     const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  //     const link = document.createElement('a');
  //     const url = URL.createObjectURL(blob);
  //     link.setAttribute('href', url);
  //     link.setAttribute('download', 'template_import_phone.csv');
  //     link.style.visibility = 'hidden';
  //     document.body.appendChild(link);
  //     link.click();
  //     document.body.removeChild(link);
  //   };

  const handleImport = async () => {
    if (fileList.length === 0) {
      message.error('Vui lòng chọn file Excel để import!');
      return;
    }

    setLoading(true);
    try {
      const file = fileList[0].originFileObj as File;
      await handleImportPhone(file);
      message.success('Import thành công!');
      onClose();
      setFileList([]);
    } catch (error) {
      message.error('Có lỗi xảy ra khi import file!');
    } finally {
      setLoading(false);
    }
  };

  const beforeUpload = (file: File) => {
    const validation = validateExcelFile(file, 10);

    if (!validation.isValid) {
      message.error(validation.errorMessage);
      return false;
    }

    return false; // Prevent auto upload
  };

  async function handleImportPhone(file: File) {
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await QuanLyTaiKhoanApi.importPhone(formData);

      if (res.code === 200) {
        notification.success({
          message: 'Import thành công',
          description: res.data.message,
          duration: 3
        });

        onClose();
        setFileList([]);
        return;
      }

      notification.error({
        message: 'Import thất bại',
        description: res.data.message,
        duration: 3
      });
    } catch (error) {
      // message.error('Có lỗi xảy ra khi import!');
    }
  }

  async function handleDownloadTemplate() {
    try {
      setLoading(true);
      await QuanLyTaiKhoanApi.getTemplateImportPhone();
    } catch (error) {
      // message.error('Có lỗi xảy ra khi tải template!');
    } finally {
      setLoading(false);
    }
  }

  const handleFileChange = ({ fileList }: { fileList: UploadFile[] }) => {
    setFileList(fileList);
  };

  return (
    <Modal
      title={
        <div className='flex items-center gap-2'>
          <FileExcelOutlined className='text-blue-500' />
          <span>Import số điện thoại</span>
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={[
        <Button key='cancel' onClick={onClose}>
          Hủy
        </Button>,
        <Button
          key='import'
          type='primary'
          icon={<UploadOutlined />}
          loading={loading}
          onClick={handleImport}
          disabled={fileList.length === 0}
        >
          Import ngay
        </Button>
      ]}
      width={600}
      destroyOnClose
    >
      <div className='space-y-6'>
        <p className='text-gray-600 text-sm'>Tải lên file Excel để import hàng loạt số điện thoại vào hệ thống</p>

        {/* Bước 1: Tải template */}
        <div className='space-y-3'>
          <h4 className='font-medium text-gray-800'>Bước 1: Tải template</h4>
          <div className='bg-blue-50 border border-blue-200 rounded-lg p-4'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <FileExcelOutlined className='text-blue-500 text-xl' />
                <div>
                  <div className='font-medium text-blue-800'>Template Excel</div>
                  <div className='text-sm text-blue-600'>Tải file mẫu với định dạng chuẩn</div>
                </div>
              </div>
              <Button
                type='primary'
                icon={<DownloadOutlined />}
                onClick={handleDownloadTemplate}
                className='bg-blue-500 hover:bg-blue-600'
              >
                Tải template
              </Button>
            </div>
          </div>
        </div>

        {/* Bước 2: Chọn file Excel */}
        <div className='space-y-3'>
          <h4 className='font-medium text-gray-800'>Bước 2: Chọn file Excel</h4>
          <div className='text-center border-2 border-dashed border-gray-300 rounded-lg p-8 hover:border-blue-400 transition-colors bg-gray-50'>
            <Upload
              fileList={fileList}
              beforeUpload={beforeUpload}
              onChange={handleFileChange}
              maxCount={1}
              accept='.xlsx,.xls,.csv'
              showUploadList={false}
            >
              <div className='text-center'>
                <div className='mb-4'>
                  <div className='inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-3'>
                    <UploadOutlined className='text-2xl text-blue-500' />
                  </div>
                </div>
                <div className='space-y-2'>
                  <div className='text-lg font-medium text-gray-700'>
                    {isFileChosen ? fileList[0].name : 'Chọn file Excel'}
                  </div>
                  <div className='text-sm text-gray-500'>
                    {isFileChosen ? (
                      <span className='text-green-600 font-medium'>✓ File đã được chọn</span>
                    ) : (
                      <>
                        <span className='text-blue-500 font-medium'>Click để chọn file</span>
                        <span className='text-gray-400'> hoặc kéo thả vào đây</span>
                      </>
                    )}
                  </div>
                  <div className='text-xs text-gray-400 mt-2'>Hỗ trợ: .xlsx, .xls, .csv (tối đa 10MB)</div>
                </div>
              </div>
            </Upload>
          </div>

          {/* Hiển thị file đã chọn */}
          {isFileChosen && (
            <div className='bg-green-50 border border-green-200 rounded-lg p-4'>
              <div className='flex items-center gap-3'>
                <FileExcelOutlined className='text-green-500 text-lg' />
                <div className='flex-1'>
                  <div className='font-medium text-green-800'>{fileList[0].name}</div>
                  <div className='text-sm text-green-600'>
                    {fileList[0].size ? (fileList[0].size / 1024 / 1024).toFixed(2) : '0'} MB
                  </div>
                </div>
                <Button
                  type='text'
                  size='small'
                  danger
                  onClick={() => setFileList([])}
                  className='text-red-500 hover:text-red-700'
                >
                  Xóa
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default ImportPhoneDialog;
