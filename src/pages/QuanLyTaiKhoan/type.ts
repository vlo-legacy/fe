import { QuanLyTaiKhoanApi } from '@/service/API';

export interface DialogViewProps {
  open: boolean;
  close: () => void;
  data?: QuanLyTaiKhoanApi.Customer;
}
