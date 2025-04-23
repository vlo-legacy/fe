import { DefaultOptionType } from 'antd/es/select';
import dayjs from 'dayjs';
import { TrangThaiTrinhKyEnums } from '@/constants/enums';
import { QuanLyCanBoApi } from '@/service/API';

export interface CongViecCongTacNghiepVu {
  id: string;
  soDangKy: string;
  ngayDangKy: string;
  loaiHoSo: string;
  trichYeu: string;
  noiDungCongViec: string;
  trangThai: string;
  hanThucHien: string;
}

export interface SoLuongHoSoColumn extends QuanLyCanBoApi.SoLuongHoSo {
  key: string;
}
export interface SearchBoxCongViecChoXuLyProps {
  onSearch: (formData: FormSearchBox) => void;
}

export interface FormSearchBox extends Param.PageParams {
  tuKhoaTimKiem: string;
  trangThaiTrinhKy?: TrangThaiTrinhKyEnums;
  canBoTrinhKy?: DefaultOptionType[];
  ngayTrinhDuyet?: [dayjs.Dayjs, dayjs.Dayjs];
}

export interface FormSearchCanBoTrongDonViProps {
  onSearch?: (value: any) => void;
}

export interface BgImageBase64Obj {
  deXuat: string;
  hoSo: string;
  doiTuong: string;
  lucLuong: string;
}
