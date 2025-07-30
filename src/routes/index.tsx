import { lazy } from 'react';
import { BookOutlined } from '@ant-design/icons';
import { MenuItem } from '@/layout/SiderBar/types';

export const componentMap: { [x: string]: any } = {
  Dashboard: lazy(() => import('../pages/Dashboard')),
  ChinhSachVaQuyDinh: lazy(() => import('../pages/ChinhSachVaQuyDinh')),
  QuanLyDanhSachNganHang: lazy(() => import('../pages/QuanLyDanhSachNganHang')),
  QuanLyDanhSachQuocGia: lazy(() => import('../pages/QuanLyDanhSachQuocGia')),
  QuanLyMangXaHoiLienKet: lazy(() => import('../pages/QuanLyMangXaHoiLienKet')),
  QuanLyMoiQuanHeGiaDinh: lazy(() => import('../pages/QuanLyMoiQuanHeGiaDinh')),
  QuanLyTaiKhoan: lazy(() => import('../pages/QuanLyTaiKhoan')),
  CauHinh: lazy(() => import('../pages/CauHinh')),
  DanhMucDiaGioiHanhChinh: lazy(() => import('../pages/DanhMucDiaGioiHanhChinh')),
  DuyetThuCong: lazy(() => import('../pages/DuyetThuCong')),
  TemplateThongBao: lazy(() => import('../pages/CauHinhTemplate')),
  TraCuu: lazy(() => import('../pages/TraCuu'))
};

export const extraMenu: MenuItem[] = [
  { key: '/cau-hinh', label: 'Cấu hình hệ thống', component: componentMap.CauHinh }
];

export const bottomMenu: MenuItem[] = [
  {
    key: '/log',
    icon: <BookOutlined />,
    label: 'Log hệ thống'
    // component: lazy(() => import('../pages/Dashboard'))
  }
];
