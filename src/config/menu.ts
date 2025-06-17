import { nanoid } from '@reduxjs/toolkit';

export const MenuConfig = [
  {
    name: '01.01',
    description: 'Trang chủ',
    id: nanoid(),
    url: '/trang-chu',
    iconCls: 'HomeOutlined',
    component: 'Dashboard'
  },
  // {
  //   name: '01.02',
  //   description: 'Chính sách và quy định',
  //   id: nanoid(),
  //   url: '/chinh-sach-va-quy-dinh',
  //   iconCls: 'BookOutlined',
  //   component: 'ChinhSachVaQuyDinh'
  // },
  {
    name: '01.03',
    description: 'Quản lý danh sách ngân hàng',
    id: nanoid(),
    url: '/quan-ly-danh-sach-ngan-hang',
    iconCls: 'BankOutlined',
    component: 'QuanLyDanhSachNganHang'
  },
  {
    name: '01.04',
    description: 'Quản lý danh sách quốc gia',
    id: nanoid(),
    url: '/quan-ly-danh-sach-quoc-gia',
    iconCls: 'GlobalOutlined',
    component: 'QuanLyDanhSachQuocGia'
  },
  {
    name: '01.05',
    description: 'Quản lý mạng xã hội liên kết',
    id: nanoid(),
    url: '/quan-ly-mang-xa-hoi-lien-ket',
    iconCls: 'LinkOutlined',
    component: 'QuanLyMangXaHoiLienKet'
  },
  {
    name: '01.06',
    description: 'Quản lý mối quan hệ gia đình',
    id: nanoid(),
    url: '/quan-ly-moi-quan-he-gia-dinh',
    iconCls: 'TeamOutlined',
    component: 'QuanLyMoiQuanHeGiaDinh'
  },
  {
    name: '01.07',
    description: 'Người dùng',
    id: nanoid(),
    url: '/quan-ly-tai-khoan',
    iconCls: 'UserOutlined',
    component: 'QuanLyTaiKhoan'
  }
];
