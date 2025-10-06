import dayjs from 'dayjs';
import { clearAllStorage, getStorageByName } from './localStorage';
import { LOCAL_STORAGE } from '@/constants/common';
import { indexedDBImageCache } from '@/service/indexedDBImageCache';
import { modal } from '@/staticAlert';
import { Login } from '@/service/API';
import { message } from 'antd';

export const logoutExpired = () => {
  modal.warning({
    title: 'Phiên làm việc đã hết hạn',
    content: 'Vui lòng đăng nhập lại',
    centered: true,
    onOk: () => {
      logout();
    }
  });
};

export const logoutByAuthCodeExpired = () => {
  modal.warning({
    title: 'Tài khoản của bạn đã bị đăng xuất trên một thiết bị khác',
    content: 'Vui lòng đăng nhập lại',
    centered: true,
    onOk: () => {
      logout();
    }
  });
};

export const logoutByEventLogoutReceived = () => {
  modal.warning({
    title: 'Tài khoản của bạn đã bị đăng nhập hoặc đăng xuất trên một thiết bị khác',
    content: 'Vui lòng đăng nhập lại',
    centered: true,
    onOk: () => {
      logout();
    }
  });
};

export const logoutByGetMeFail = () => {
  modal.warning({
    title: 'Lấy thông tin tài khoản thất bại',
    content: 'Vui lòng đăng nhập lại',
    centered: true,
    onOk: () => {
      logout();
    }
  });
};

export const getRemainWorkingTimes = () => {
  const expiredDateStr = getStorageByName(LOCAL_STORAGE.EXPIRES_AT);
  if (!expiredDateStr) return;
  const currentTime = dayjs();
  const remainWorkingTimes = dayjs(expiredDateStr).diff(currentTime, 'minute');
  return remainWorkingTimes;
};

export const logout = async () => {
  const res = await Login.logout();
  console.log(1111111);
  console.log('logout', res);
  if (!res || (res && res.status === 204 || res.status === 200 || res.status === 401)) {
    clearAllStorage();
    sessionStorage.clear();
    indexedDBImageCache.clearAll();
    window.location.href = '/login';
  } else {
    message.error('Đăng xuất thất bại, vui lòng thử lại!');
  }
};
