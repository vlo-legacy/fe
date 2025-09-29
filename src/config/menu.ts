import { nanoid } from '@reduxjs/toolkit';
import { RoleEnums } from '@/constants/enums';

export const MenuConfigAdmin = [
  {
    name: '01.01',
    description: 'Trang chủ',
    id: nanoid(),
    url: '/trang-chu',
    iconCls: 'HomeOutlined',
    component: 'Dashboard'
  },
  {
    name: '01.02',
    description: 'Danh mục',
    id: nanoid(),
    url: '/danh-muc',
    iconCls: 'BookOutlined',
    children: [
      {
        name: '01.02.01',
        description: 'Danh sách ngân hàng',
        id: nanoid(),
        url: '/danh-muc/quan-ly-danh-sach-ngan-hang',
        iconCls: 'BankOutlined',
        component: 'QuanLyDanhSachNganHang'
      },
      {
        name: '01.02.02',
        description: 'Danh sách quốc gia',
        id: nanoid(),
        url: '/danh-muc/quan-ly-danh-sach-quoc-gia',
        iconCls: 'GlobalOutlined',
        component: 'QuanLyDanhSachQuocGia'
      },
      {
        name: '01.02.03',
        description: 'Mạng xã hội liên kết',
        id: nanoid(),
        url: '/danh-muc/quan-ly-mang-xa-hoi-lien-ket',
        iconCls: 'LinkOutlined',
        component: 'QuanLyMangXaHoiLienKet'
      },
      {
        name: '01.02.04',
        description: 'Mối quan hệ gia đình',
        id: nanoid(),
        url: '/danh-muc/quan-ly-moi-quan-he-gia-dinh',
        iconCls: 'TeamOutlined',
        component: 'QuanLyMoiQuanHeGiaDinh'
      },
      {
        name: '01.02.05',
        description: 'Địa giới hành chính',
        id: nanoid(),
        url: '/danh-muc/quan-ly-dia-gioi-hanh-chinh',
        iconCls: 'GlobalOutlined',
        component: 'DanhMucDiaGioiHanhChinh'
      }
    ]
  },
  {
    name: '01.03',
    description: 'Quản lý tài khoản',
    id: nanoid(),
    url: '/quan-ly-tai-khoan',
    iconCls: 'KeyOutlined',
    children: [
      {
        name: '01.03.01',
        description: 'Tài khoản người dùng',
        id: nanoid(),
        url: '/quan-ly-tai-khoan/quan-ly-tai-khoan',
        iconCls: 'FileOutlined',
        component: 'QuanLyTaiKhoan'
      },
      {
        name: '01.03.02',
        description: 'Tài khoản hệ thống',
        id: nanoid(),
        url: '/quan-ly-tai-khoan/quan-ly-tai-khoan-he-thong',
        iconCls: 'FileOutlined',
        component: 'QuanLyTaiKhoanHeThong'
      }
    ]
  },
  {
    name: '01.10',
    description: 'Quản lý OTP',
    id: nanoid(),
    url: '/quan-ly-otp',
    iconCls: 'SafetyOutlined',
    children: [
      {
        name: '01.10.01',
        description: 'Danh sách OTP',
        id: nanoid(),
        url: '/quan-ly-otp/quan-ly-otp',
        iconCls: 'UnorderedListOutlined',
        component: 'QuanLyOTP'
      },
      {
        name: '01.04.02',
        description: 'Tra cứu spam OTP',
        id: nanoid(),
        url: '/quan-ly-otp/tra-cuu-spam-otp',
        iconCls: 'SearchOutlined',
        component: 'TraCuuSpamOTP'
      }
    ]
  },
  {
    name: '01.04',
    description: 'Tra cứu',
    id: nanoid(),
    url: '/tra-cuu',
    iconCls: 'SearchOutlined',
    component: 'TraCuu'
  },
  {
    name: '01.05',
    description: 'Duyệt spam thủ công',
    id: nanoid(),
    url: '/duyet-thu-cong',
    iconCls: 'CheckCircleOutlined',
    component: 'DuyetThuCong'
  },
  {
    name: '01.06',
    description: 'QL tài khoản ngân hàng',
    id: nanoid(),
    url: '/quan-ly-tai-khoan-ngan-hang',
    iconCls: 'BankOutlined',
    children: [
      {
        name: '01.06.01',
        description: 'Duyệt báo cáo',
        id: nanoid(),
        url: '/quan-ly-tai-khoan-ngan-hang/duyet-bao-cao',
        iconCls: 'CheckCircleOutlined',
        component: 'DuyetBaoCaoTaiKhoanNganHang'
      },
      {
        name: '01.06.02',
        description: 'Danh sách tài khoản',
        id: nanoid(),
        url: '/quan-ly-tai-khoan-ngan-hang/danh-sach-tai-khoan-ngan-hang',
        iconCls: 'FileOutlined',
        component: 'DanhSachTaiKhoanNganHang'
      }
    ]
  },
  {
    name: '01.07',
    description: 'Chính sách và quy định',
    id: nanoid(),
    url: '/chinh-sach-va-quy-dinh',
    iconCls: 'FileOutlined',
    component: 'ChinhSachVaQuyDinh'
  },
  {
    name: '01.09',
    description: 'Giới hạn tìm kiếm',
    id: nanoid(),
    url: '/gioi-han-tim-kiem',
    iconCls: 'ControlOutlined',
    component: 'CauHinhGioiHanTimKiem'
  },
  {
    name: '01.08',
    description: 'Cấu hình',
    id: nanoid(),
    url: '/cau-hinh',
    iconCls: 'SettingOutlined',
    component: 'CauHinh'
  }
];

export const MenuConfigCollaborator = [
  {
    name: '01.01',
    description: 'Trang chủ',
    id: nanoid(),
    url: '/trang-chu',
    iconCls: 'HomeOutlined',
    component: 'Dashboard'
  },
  {
    name: '01.06',
    description: 'QL tài khoản ngân hàng',
    id: nanoid(),
    url: '/quan-ly-tai-khoan-ngan-hang',
    iconCls: 'BankOutlined',
    children: [
      {
        name: '01.06.02',
        description: 'Duyệt báo cáo',
        id: nanoid(),
        url: '/quan-ly-tai-khoan-ngan-hang/duyet-bao-cao',
        iconCls: 'CheckCircleOutlined',
        component: 'DuyetBaoCaoTaiKhoanNganHang'
      },
      {
        name: '01.06.03',
        description: 'Danh sách tài khoản',
        id: nanoid(),
        url: '/quan-ly-tai-khoan-ngan-hang/danh-sach-tai-khoan-ngan-hang',
        iconCls: 'FileOutlined',
        component: 'DanhSachTaiKhoanNganHang'
      }
    ]
  }
];

export const MenuDefault = [
  {
    name: '01.01',
    description: 'Trang chủ',
    id: nanoid(),
    url: '/trang-chu',
    iconCls: 'HomeOutlined',
    component: 'Dashboard'
  }
];

export const MenuConfigOperator = [
  {
    name: '01.01',
    description: 'Trang chủ',
    id: nanoid(),
    url: '/trang-chu',
    iconCls: 'HomeOutlined',
    component: 'Dashboard'
  },
  {
    name: '01.02',
    description: 'Danh mục',
    id: nanoid(),
    url: '/danh-muc',
    iconCls: 'BookOutlined',
    children: [
      {
        name: '01.02.01',
        description: 'Danh sách ngân hàng',
        id: nanoid(),
        url: '/danh-muc/quan-ly-danh-sach-ngan-hang',
        iconCls: 'BankOutlined',
        component: 'QuanLyDanhSachNganHang'
      },
      {
        name: '01.02.02',
        description: 'Danh sách quốc gia',
        id: nanoid(),
        url: '/danh-muc/quan-ly-danh-sach-quoc-gia',
        iconCls: 'GlobalOutlined',
        component: 'QuanLyDanhSachQuocGia'
      },
      {
        name: '01.02.03',
        description: 'Mạng xã hội liên kết',
        id: nanoid(),
        url: '/danh-muc/quan-ly-mang-xa-hoi-lien-ket',
        iconCls: 'LinkOutlined',
        component: 'QuanLyMangXaHoiLienKet'
      },
      {
        name: '01.02.04',
        description: 'Mối quan hệ gia đình',
        id: nanoid(),
        url: '/danh-muc/quan-ly-moi-quan-he-gia-dinh',
        iconCls: 'TeamOutlined',
        component: 'QuanLyMoiQuanHeGiaDinh'
      },
      {
        name: '01.02.05',
        description: 'Địa giới hành chính',
        id: nanoid(),
        url: '/danh-muc/quan-ly-dia-gioi-hanh-chinh',
        iconCls: 'GlobalOutlined',
        component: 'DanhMucDiaGioiHanhChinh'
      }
    ]
  },
  {
    name: '01.03',
    description: 'Quản lý tài khoản',
    id: nanoid(),
    url: '/quan-ly-tai-khoan',
    iconCls: 'KeyOutlined',
    children: [
      {
        name: '01.03.01',
        description: 'Tài khoản người dùng',
        id: nanoid(),
        url: '/quan-ly-tai-khoan/quan-ly-tai-khoan',
        iconCls: 'FileOutlined',
        component: 'QuanLyTaiKhoan'
      },
      {
        name: '01.03.02',
        description: 'Tài khoản hệ thống',
        id: nanoid(),
        url: '/quan-ly-tai-khoan/quan-ly-tai-khoan-he-thong',
        iconCls: 'FileOutlined',
        component: 'QuanLyTaiKhoanHeThong'
      }
    ]
  },
  {
    name: '01.05',
    description: 'Duyệt spam thủ công',
    id: nanoid(),
    url: '/duyet-thu-cong',
    iconCls: 'CheckCircleOutlined',
    component: 'DuyetThuCong'
  },
  {
    name: '01.06',
    description: 'QL tài khoản ngân hàng',
    id: nanoid(),
    url: '/quan-ly-tai-khoan-ngan-hang',
    iconCls: 'BankOutlined',
    children: [
      {
        name: '01.06.01',
        description: 'Duyệt báo cáo',
        id: nanoid(),
        url: '/quan-ly-tai-khoan-ngan-hang/duyet-bao-cao',
        iconCls: 'CheckCircleOutlined',
        component: 'DuyetBaoCaoTaiKhoanNganHang'
      },
      {
        name: '01.06.02',
        description: 'Danh sách tài khoản',
        id: nanoid(),
        url: '/quan-ly-tai-khoan-ngan-hang/danh-sach-tai-khoan-ngan-hang',
        iconCls: 'FileOutlined',
        component: 'DanhSachTaiKhoanNganHang'
      }
    ]
  },
  {
    name: '01.07',
    description: 'Chính sách và quy định',
    id: nanoid(),
    url: '/chinh-sach-va-quy-dinh',
    iconCls: 'FileOutlined',
    component: 'ChinhSachVaQuyDinh'
  },
  {
    name: '01.09',
    description: 'Giới hạn tìm kiếm',
    id: nanoid(),
    url: '/gioi-han-tim-kiem',
    iconCls: 'ControlOutlined',
    component: 'CauHinhGioiHanTimKiem'
  },
  {
    name: '01.08',
    description: 'Cấu hình',
    id: nanoid(),
    url: '/cau-hinh',
    iconCls: 'SettingOutlined',
    component: 'CauHinh'
  }
];

export const MenuConfigMarketing = [
  {
    name: '01.01',
    description: 'Trang chủ',
    id: nanoid(),
    url: '/trang-chu',
    iconCls: 'HomeOutlined',
    component: 'Dashboard'
  },
  {
    name: '01.07',
    description: 'Chính sách và quy định',
    id: nanoid(),
    url: '/chinh-sach-va-quy-dinh',
    iconCls: 'FileOutlined',
    component: 'ChinhSachVaQuyDinh'
  },
  {
    name: '01.08',
    description: 'Cấu hình',
    id: nanoid(),
    url: '/cau-hinh',
    iconCls: 'SettingOutlined',
    component: 'CauHinh'
  }
];

export const roleMenuConfig = [
  {
    role: RoleEnums.Admin,
    menu: MenuConfigAdmin
  },
  {
    role: RoleEnums.Reader,
    menu: MenuConfigAdmin.filter((menu) => !menu.name.startsWith('01.10') && !menu.name.startsWith('01.03'))
  },
  {
    role: RoleEnums.Collaborator,
    menu: MenuConfigCollaborator
  },
  {
    role: RoleEnums.Operator,
    menu: MenuConfigOperator
  },
  {
    role: RoleEnums.Marketing,
    menu: MenuConfigMarketing
  }
];
