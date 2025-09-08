import {
  ModerateSpamLabelParams,
  PhoneReportByPhoneResponse,
  PhoneReportParams,
  PhoneReportResponse,
  SpamLabelResponse,
  UpdatePhoneReportPayload
} from './type';
import { spamEvaluatorHttp } from '@/service';

export type {
  PhoneReportResponse,
  PhoneReportParams,
  UpdatePhoneReportPayload,
  SpamLabelResponse,
  ModerateSpamLabelParams,
  PhoneReportByPhoneResponse
};

export const getPhoneReports = (params: PhoneReportParams) => {
  return spamEvaluatorHttp.get<Service.PageResponse<PhoneReportResponse>>({
    url: '/v1/cms/phone-reports',
    params
  });
};

export const updatePhoneReport = (phone: string, data: UpdatePhoneReportPayload) => {
  return spamEvaluatorHttp.put<Service.Response<PhoneReportResponse>>({
    url: `/v1/cms/phone-numbers/${phone}/spam-label`,
    data
  });
};

export const updateSpamLabel = (params: ModerateSpamLabelParams) => {
  return spamEvaluatorHttp.post<Service.Response<SpamLabelResponse>>({
    url: `/v1/cms/phone-numbers/${params.phone}/moderations`,
    data: {
      label: params.label,
      note: params.note
    }
  });
};

export const getCurrentSpamLabel = (phone: string) => {
  return spamEvaluatorHttp.get<Service.ContentResponse<SpamLabelResponse>>({
    url: `/v1/cms/phone-numbers/${phone}/spam-label/latest`
  });
};

export const getReportsByPhone = (params: PhoneReportParams) => {
  return spamEvaluatorHttp.get<Service.PageResponse<PhoneReportByPhoneResponse>>({
    url: `/v1/phone-numbers/${params.phone}/phone-reports`,
    params: {
      page: params.page,
      size: params.size
    }
  });
};

export const manualCalculateScore = (phone: string) => {
  return spamEvaluatorHttp.put<Service.Response<any>>({
    url: `/v1/cms/phone-numbers/${phone}/spam-score`
  });
};
