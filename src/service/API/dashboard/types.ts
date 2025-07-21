export interface ListHoSoDetail {
  id: string;
  tenLoaiHoSo: string;
  soDangKy?: string;
  ngayLap?: string;
  ngayDangKy?: string;
  trichYeu?: string;
  hanThucHien?: string;
  quaHan?: string;
}

export interface UserStats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
}
