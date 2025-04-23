import { useEffect, useState } from 'react';
import { Modal, Typography } from 'antd';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import LoadComponentFallback from '@/components/Atoms/LoadComponentFallback';
import { LOCAL_STORAGE } from '@/constants/common';
import useAuth from '@/hooks/useAuth';
import { qtudApiUrl } from '@/service';
import { isDev } from '@/utilities/env';

export default function NotFound({ notFound }: { notFound?: boolean }) {
  const [modal, contextHolder] = Modal.useModal();
  const { authLoading } = useAuth();
  const [defaultContent, setDefaultContent] = useState<string>('');

  const checkForUpdates = async () => {
    const response = await fetch(`${import.meta.env.VITE_CONTEXT_PATH}/version.json`);
    const serverVersionResponse = await response.json();
    const currentVersion = localStorage.getItem('appVersion');
    if (currentVersion && currentVersion !== serverVersionResponse.hash) {
      setDefaultContent('Bản cập nhật mới khả dụng, vui lòng tải lại trang');
      modal.confirm({
        title: 'Cảnh báo',
        content: 'Bản cập nhật mới khả dụng, vui lòng tải lại trang',
        okText: 'Tải lại trang',
        cancelText: 'Đóng',
        centered: true,
        onOk: () => {
          localStorage.setItem('appVersion', serverVersionResponse.hash);
          location.reload();
        }
      });
    } else {
      localStorage.setItem('appVersion', serverVersionResponse.hash);
    }
  };

  const getAuthCodeHealthCheck = async () => {
    try {
      // const token = localStorage.getItem(LOCAL_STORAGE.ACCESS_TOKEN);
      // const authCode = localStorage.getItem(LOCAL_STORAGE.AUTH_CODE);
      // const maybeTokenUndefined = 'Bearer undefined';
      // if (!token || !authCode || token === maybeTokenUndefined) return;
      // const response: any = await fetch(`${qtudApiUrl}/api/health-check`, {
      //   method: 'GET',
      //   headers: {
      //     Authorization: `${token}`,
      //     AuthCode: `${authCode}`
      //   }
      // });
      // if (response.status === 499) {
      //   setDefaultContent('499: Dịch vụ đang bị chặn bởi phần mềm diệt virus, Đang tải lại trang...');
      // }
    } catch (_) {
      //
    } finally {
      //
    }
  };

  useEffect(() => {
    if (isDev) return;
    checkForUpdates();
    getAuthCodeHealthCheck();
  }, []);

  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    if (error.status === 499) {
      return (
        <>
          {contextHolder}
          <div style={{ height: 'calc(100vh - 37px)' }} className='flex items-center justify-center'>
            <Typography.Title style={{ color: 'white' }}>
              499: Dịch vụ đang bị chặn bởi phần mềm diệt virus, xin vui lòng tải lại trang
            </Typography.Title>
          </div>
        </>
      );
    }

    if (error.status === 404) {
      return (
        <>
          {contextHolder}
          <div style={{ height: 'calc(100vh - 37px)' }} className='flex items-center justify-center'>
            <Typography.Title style={{ color: 'white' }}>Yêu cầu hết hạn, xin vui lòng tải lại trang</Typography.Title>
          </div>
        </>
      );
    }
  }

  if (authLoading) {
    return <LoadComponentFallback />;
  }

  if (notFound) {
    return (
      // <div style={{ height: 'calc(100vh - 37px)' }} className='flex items-center justify-center'>
      //   <Typography.Title style={{ color: 'white' }}>Đường dẫn không hợp lệ!</Typography.Title>
      // </div>
      <div
        style={{
          height: 'calc(100vh - 37px)',
          backgroundColor: '#e6939f40',
          textAlign: 'center',
          paddingTop: '5%'
        }}
        className='flex flex-col items-center justify-center px-4'
      >
        <Typography.Title level={1} style={{ color: '#f87171', fontSize: '6rem', margin: 0 }}>
          404
        </Typography.Title>
        <Typography.Title level={3} style={{ color: 'white', marginTop: '-1rem' }}>
          Đường dẫn không hợp lệ!
        </Typography.Title>
        <p className='text-gray-400 text-lg mb-4'>Trang bạn đang tìm không tồn tại hoặc đã bị xoá.</p>
        <a
          href='/'
          className='mt-4 px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-md transition duration-300'
        >
          Quay về trang chủ
        </a>
      </div>
    );
  }

  if ((error as any)?.message?.includes('Failed to fetch dynamically imported module')) {
    return (
      <>
        {contextHolder}

        <div style={{ height: 'calc(100vh - 37px)' }} className='flex items-center justify-center'>
          <Typography.Title style={{ color: 'white' }}>Vui lòng tải lại trang</Typography.Title>
        </div>
      </>
    );
  }

  return (
    <>
      {contextHolder}

      <div style={{ height: 'calc(100vh - 37px)' }} className='flex items-center justify-center'>
        <Typography.Title style={{ color: 'white' }}>{defaultContent || 'Tính năng đang phát triển'}</Typography.Title>
      </div>
    </>
  );
}
