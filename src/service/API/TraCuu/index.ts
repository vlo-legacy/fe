import { LookupResult, SearchParams, TaxBusinessResult, TaxPersonalResult, TaxSearchParams } from './types';
import { contactsHttp, searchHttp } from '@/service';

export type { LookupResult, SearchParams, TaxSearchParams, TaxPersonalResult, TaxBusinessResult };

// Tìm kiếm thông tin phone number và hotline
export const searchPhoneNumbers = (params: SearchParams) => {
  const { query, type, page, pageSize } = params;

  // Xác định search type cho API
  let searchType = 'profile'; // default cho phone
  if (type === 'hotline') {
    searchType = 'hotline';
  }

  return searchHttp.get<Service.PageResponse<LookupResult>>({
    url: '/v1/cms/search/phone-numbers',
    params: {
      phoneNumber: query,
      type: searchType,
      page,
      pageSize
    }
  });
};

// Tìm kiếm mã số thuế cá nhân
export const searchTaxPersonal = (params: TaxSearchParams) => {
  const { query, page, pageSize } = params;

  return contactsHttp.get<Service.PageResponse<TaxPersonalResult>>({
    url: '/v1/tax/search/personal',
    params: {
      keySearch: query,
      page,
      pageSize
    }
  });
};

// Tìm kiếm mã số thuế doanh nghiệp
export const searchTaxBusiness = (params: TaxSearchParams) => {
  const { query, page, pageSize } = params;

  return contactsHttp.get<Service.PageResponse<TaxBusinessResult>>({
    url: '/v1/tax/search/business',
    params: {
      keySearch: query,
      page,
      pageSize
    }
  });
};

// Lấy chi tiết thông tin
export const getPhoneNumberDetail = (id: string) => {
  return searchHttp.get<LookupResult>({
    url: `/v1/cms/search/phone-numbers/${id}`
  });
};

// Báo cáo thông tin sai
export const reportPhoneNumber = (id: string, reason: string) => {
  return searchHttp.post<void>({
    url: `/v1/cms/search/phone-numbers/${id}/report`,
    data: { reason }
  });
};

// Lấy danh sách tất cả (cho chức năng "Hiển thị tất cả")
export const getAllPhoneNumbers = (type: string, page: number = 0, pageSize: number = 10) => {
  const searchType = type === 'hotline' ? 'hotline' : 'profile';

  return searchHttp.get<Service.PageResponse<LookupResult>>({
    url: '/v1/cms/search/phone-numbers',
    params: {
      type: searchType,
      page,
      pageSize
    }
  });
};

// Lấy thống kê
export const getPhoneNumberStats = () => {
  return searchHttp.get<{
    totalPhones: number;
    totalTaxPersonal: number;
    totalTaxBusiness: number;
    totalHotlines: number;
  }>({
    url: '/v1/cms/search/phone-numbers/stats'
  });
};

// Validate input
export const validatePhoneNumberInput = (type: string, value: string) => {
  return searchHttp.post<{ isValid: boolean; message?: string }>({
    url: '/v1/cms/search/phone-numbers/validate',
    data: { type, value }
  });
};
