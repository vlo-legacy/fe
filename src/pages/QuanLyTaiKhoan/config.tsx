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
}

export const upperFirstStr = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
