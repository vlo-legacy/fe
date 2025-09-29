import { QuanLyTaiKhoanApi } from '@/service/API';

export interface DialogViewProps {
  open: boolean;
  close: () => void;
  data?: QuanLyTaiKhoanApi.Customer;
}

export interface OTPBody {
  Code: string | number;
  ExpiresIn: string;
  Type: string | number;
}

export interface OTPData {
  id: string;
  status: number;
  type: number;
  recipient: string;
  body: string;
  subject: string;
  templateType: string;
  channel: string;
  sendCount: number;
  createdAt: string;
  updatedAt: string;
}
