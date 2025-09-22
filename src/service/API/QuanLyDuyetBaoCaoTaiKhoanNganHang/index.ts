import {
  BankAccountReportResponse,
  CountSameReportRequest,
  DetailBankAccountReportResponse,
  PostBankAccountRequest,
  SearchBankAccountReportRequest,
  UpdateLabelBankAccountReportRequest,
  UserReportResponse
} from './type';
import { bankAccountHttp } from '@/service';

export type {
  BankAccountReportResponse,
  DetailBankAccountReportResponse,
  UserReportResponse,
  UpdateLabelBankAccountReportRequest,
  SearchBankAccountReportRequest,
  PostBankAccountRequest
};

export const getBankAccountReports = (params: SearchBankAccountReportRequest) => {
  return bankAccountHttp.get<Service.PageResponse<BankAccountReportResponse>>({
    url: `/v1/cms/bank-account`,
    params: { ...params }
  });
};

export const getCountSameReport = (params: CountSameReportRequest) => {
  return bankAccountHttp.get<Service.ContentResponse<number>>({
    url: `/v1/bank-account/count`,
    params: params
  });
};

export const getUserReport = (accountNumber: string, bankId: string) => {
  return bankAccountHttp.get<Service.PageResponse<UserReportResponse>>({
    url: `/v1/bank-account/reports`,
    params: {
      accountNumber,
      bankId
    }
  });
};

export const updateLabelBankAccountReport = (data: UpdateLabelBankAccountReportRequest) => {
  return bankAccountHttp.post<Service.Response<void>>({
    url: `/v1/cms/bank-account/update-label/${data.id}`,
    data: {
      label: data.label,
      reason: data.reason
    }
  });
};

export const postBankAccount = (data: PostBankAccountRequest) => {
  return bankAccountHttp.post<Service.Response<void>>({
    url: `/v1/cms/bank-account/create`,
    data: data
  });
};
