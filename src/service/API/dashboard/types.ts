import { SpamReportTypeEnums } from '@/constants/enums';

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

export interface SpamStatsResponse {
  content: SpamStats;
}

export interface SpamStats {
  total: number;
  by_type: SpamStatsByType[];
}

export interface SpamStatsByType {
  report_type: SpamReportTypeEnums;
  count: number;
}
