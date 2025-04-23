import { property } from 'lodash';

export const tenBien: { [key: string]: string } = {
  taiKhoan: 'tên tài khoản',
  hoTen: 'họ và tên',
  matKhau: 'mật khẩu',
  email: 'email',
  nhomQuyen: 'nhóm quyền',
  donViTrucThuoc: 'đơn vị trực thuộc',
  donViQuanLy: 'đơn vị quản lý',
  chucVu: 'chức vụ',
  soDienThoai: 'số điện thoại',
  moTa: 'mô tả'
};

export const upperFirstStr = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const roadSurfaceLayer = [
  { id: 1, code: 'layer1', name: 'Lớp 1' },
  { id: 2, code: 'layer2', name: 'Lớp 2' },
  { id: 3, code: 'layer3', name: 'Lớp 3' },
  { id: 4, code: 'layer4', name: 'Lớp 4' },
  { id: 5, code: 'layer5', name: 'Lớp 5' },
  { id: 6, code: 'layer6', name: 'Lớp 6' }
];

export const MAX_LAYER = 6;
