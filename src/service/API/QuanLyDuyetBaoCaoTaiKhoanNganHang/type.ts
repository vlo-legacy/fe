export interface BankAccountReportResponse {
  id: string;
  bank_id: string;
  bank_name: string;
  bank_code: string;
  country_code: string;
  account_number: string;
  account_name: string;
  classification: string;
  verified: boolean;
  created_at: string;
}

export interface DetailBankAccountReportResponse extends BankAccountReportResponse {
  countSameReport: number;
}

export interface CountSameReportRequest {
  accountNumber: string;
  bankId: string;
  id: string;
}

export interface UpdateLabelBankAccountReportRequest {
  id: string;
  label: string;
  reason?: string;
}

export interface UserReportResponse {
  user_id_reported: string;
  full_name: string;
  phone_number?: string;
  avatar?: string;
  status: number;
  created_at: string;
  description?: string;
}
export interface SearchBankAccountReportRequest extends Param.PageParams {
  accountNumber?: string;
  bankCode?: string;
  classification?: string;
  verified?: boolean;
  keyword?: string;
}

export interface PostBankAccountRequest {
  bank_id: string;
  bank_name: string;
  bank_code: string;
  account_number: string;
  account_name: string;
  classification: number;
  account_type: string;
  country_code: string;
}
