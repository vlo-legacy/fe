import { QuanLyTaiKhoanApi } from '@/service/API';

export interface DialogViewProps {
  open: boolean;
  close: () => void;
  data?: QuanLyTaiKhoanApi.Customer;
}

export interface OTPBody {
  Code: string | interger;
  ExpiresIn: string;
  Type: string | interger;
}
