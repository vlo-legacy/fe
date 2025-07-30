import { useCallback, useState } from 'react';
import { message } from 'antd';
import { validateHotline, validatePhoneNumber, validateTaxNumber } from '../helper';
import {
  LookupResult,
  SearchParams,
  TaxBusinessResult,
  TaxPersonalResult,
  TaxSearchParams,
  getPhoneNumberDetail,
  reportPhoneNumber,
  searchPhoneNumbers,
  searchTaxBusiness,
  searchTaxPersonal
} from '@/service/API/TraCuu';
import { SearchType, TaxSubType } from '@/service/API/TraCuu/types';

export const useTraCuu = () => {
  const [results, setResults] = useState<LookupResult[] | null>(null);
  const [taxResults, setTaxResults] = useState<(TaxPersonalResult | TaxBusinessResult)[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(25);

  const validateInput = useCallback((query: string, type: SearchType, taxSubType?: TaxSubType) => {
    if (!query.trim()) {
      return { isValid: false, message: 'Vui lòng nhập từ khóa tìm kiếm' };
    }

    switch (type) {
      case SearchType.PHONE:
        if (!validatePhoneNumber(query)) {
          return { isValid: false, message: 'Số điện thoại không hợp lệ. Vui lòng kiểm tra lại.' };
        }
        break;
      case SearchType.TAX:
        if (!validateTaxNumber(query)) {
          return {
            isValid: false,
            message: `Mã số thuế ${taxSubType === TaxSubType.PERSONAL ? 'cá nhân' : 'doanh nghiệp'} không hợp lệ. Vui lòng kiểm tra lại.`
          };
        }
        break;
      case SearchType.HOTLINE:
        if (!validateHotline(query)) {
          return { isValid: false, message: 'Số hotline không hợp lệ. Vui lòng kiểm tra lại.' };
        }
        break;
    }

    return { isValid: true };
  }, []);

  const search = useCallback(
    async (params: SearchParams) => {
      setIsLoading(true);
      try {
        // Validate input before searching
        const isValid = validateInput(params.query, params.type, params.taxSubType);
        if (!isValid.isValid) {
          message.error(isValid.message);
          return;
        }

        // Xử lý tax search riêng biệt
        if (params.type === SearchType.TAX) {
          const taxParams: TaxSearchParams = {
            query: params.query,
            page: params.page,
            pageSize: params.pageSize
          };

          let response;
          if (params.taxSubType === TaxSubType.PERSONAL) {
            response = await searchTaxPersonal(taxParams);
          } else {
            response = await searchTaxBusiness(taxParams);
          }

          const results = response.data.content || [];
          const total = response.data.total || 0;
          const currentPageFromResponse = response.data.page || 0;
          const pageSizeFromResponse = response.data.size || 25;

          setTaxResults(results);
          setResults(null); // Clear phone results
          setTotal(total);
          setCurrentPage(currentPageFromResponse);
          setPageSize(pageSizeFromResponse);
        } else {
          // Phone và hotline search
          const response = await searchPhoneNumbers(params);
          const results = response.data.content || [];
          const total = response.data.total || 0;
          const currentPageFromResponse = response.data.page || 0;
          const pageSizeFromResponse = response.data.size || 25;

          setResults(results);
          setTaxResults(null); // Clear tax results
          setTotal(total);
          setCurrentPage(currentPageFromResponse);
          setPageSize(pageSizeFromResponse);
        }
      } catch (error) {
        console.error('Search error:', error);
        message.error('Có lỗi xảy ra khi tìm kiếm. Vui lòng thử lại.');
      } finally {
        setIsLoading(false);
      }
    },
    [validateInput]
  );

  const getDetail = useCallback(async (type: string, id: string): Promise<LookupResult | null> => {
    try {
      const result = await getPhoneNumberDetail(id);
      return result;
    } catch (error) {
      console.error('Get detail error:', error);
      message.error('Có lỗi xảy ra khi tải chi tiết. Vui lòng thử lại.');
      return null;
    }
  }, []);

  const report = useCallback(async (type: string, id: string, reason: string) => {
    try {
      await reportPhoneNumber(id, reason);
      message.success('Báo cáo đã được gửi thành công. Cảm ơn bạn đã đóng góp!');
    } catch (error) {
      console.error('Report error:', error);
      message.error('Có lỗi xảy ra khi gửi báo cáo. Vui lòng thử lại.');
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults(null);
    setTaxResults(null);
    setTotal(0);
    setCurrentPage(0);
  }, []);

  return {
    results,
    taxResults,
    isLoading,
    total,
    currentPage,
    pageSize,
    search,
    getDetail,
    report,
    validateInput,
    clearResults,
    setCurrentPage,
    setPageSize
  };
};
