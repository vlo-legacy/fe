import { LookupResult, LookupType, SearchType, StatusType, TaxSubType } from '@/service/API/TraCuu/types';

export const getStatusColor = (status: StatusType): string => {
  switch (status) {
    case StatusType.ACTIVE:
      return 'success';
    case StatusType.VERIFIED:
      return 'processing';
    case StatusType.INACTIVE:
      return 'default';
    case StatusType.BLOCKED:
      return 'error';
    default:
      return 'default';
  }
};

export const getStatusText = (status: StatusType): string => {
  switch (status) {
    case StatusType.ACTIVE:
      return 'Hoạt động';
    case StatusType.VERIFIED:
      return 'Đã xác minh';
    case StatusType.INACTIVE:
      return 'Không hoạt động';
    case StatusType.BLOCKED:
      return 'Bị chặn';
    default:
      return 'Không xác định';
  }
};

export const getTypeName = (type: LookupType): string => {
  switch (type) {
    case LookupType.PHONE:
      return 'Số điện thoại';
    case LookupType.TAX_PERSONAL:
      return 'MST Cá nhân';
    case LookupType.TAX_BUSINESS:
      return 'MST Doanh nghiệp';
    case LookupType.HOTLINE:
      return 'Hotline';
    default:
      return 'Không xác định';
  }
};

export const formatPhoneNumber = (phone: string): string => {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');

  // Format Vietnamese phone number
  if (cleaned.startsWith('84')) {
    return `+${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }

  return phone;
};

export const formatTaxNumber = (taxNumber: string): string => {
  // Add spaces every 3 digits for better readability
  return taxNumber.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

export const validatePhoneNumber = (phone: string): boolean => {
  // Vietnamese phone number validation
  const phoneRegex = /^(\+84|84|0)?[3|5|7|8|9][0-9]{8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateTaxNumber = (taxNumber: string): boolean => {
  // Vietnamese tax number validation (10-13 digits)
  const taxRegex = /^[0-9]{10,13}$/;
  return taxRegex.test(taxNumber.replace(/\s/g, ''));
};

export const validateHotline = (hotline: string): boolean => {
  // Hotline validation (usually starts with 1900, 1800, etc.)
  const hotlineRegex = /^1[89]00[0-9]{4,6}$/;
  return hotlineRegex.test(hotline.replace(/\s/g, ''));
};

export const filterResults = (
  results: LookupResult[],
  query: string,
  type: SearchType,
  taxSubType?: TaxSubType
): LookupResult[] => {
  return results.filter((result) => {
    const matchesQuery =
      result.number.includes(query) ||
      result.name.toLowerCase().includes(query.toLowerCase()) ||
      (result.details?.owner && result.details.owner.toLowerCase().includes(query.toLowerCase())) ||
      (result.details?.company && result.details.company.toLowerCase().includes(query.toLowerCase())) ||
      (result.details?.address && result.details.address.toLowerCase().includes(query.toLowerCase()));

    if (type === SearchType.PHONE) {
      return matchesQuery && result.type === 1;
    } else if (type === SearchType.TAX) {
      return (
        matchesQuery &&
        ((taxSubType === TaxSubType.PERSONAL && result.type === 2) ||
          (taxSubType === TaxSubType.BUSINESS && result.type === 3))
      );
    } else if (type === SearchType.HOTLINE) {
      return matchesQuery && result.type === 2;
    }

    return false;
  });
};

export const sortResults = (
  results: LookupResult[],
  sortBy: string,
  sortOrder: 'asc' | 'desc' = 'asc'
): LookupResult[] => {
  return [...results].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (sortBy) {
      case 'name':
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
        break;
      case 'number':
        aValue = a.number;
        bValue = b.number;
        break;
      case 'status':
        aValue = a.status;
        bValue = b.status;
        break;
      case 'registeredDate':
        aValue = new Date(a.details?.registeredDate || '');
        bValue = new Date(b.details?.registeredDate || '');
        break;
      default:
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
    }

    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });
};

export const getSearchPlaceholder = (type: SearchType, taxSubType?: TaxSubType): string => {
  switch (type) {
    case SearchType.PHONE:
      return 'Nhập số điện thoại (VD: +84901234567)';
    case SearchType.TAX:
      return `Nhập mã số thuế ${taxSubType === TaxSubType.PERSONAL ? 'cá nhân' : 'doanh nghiệp'}`;
    case SearchType.HOTLINE:
      return 'Nhập số hotline (VD: 1900123456)';
    default:
      return 'Nhập từ khóa tìm kiếm';
  }
};

export const getPhoneTypeText = (phoneType: string): string => {
  switch (phoneType) {
    case '0':
      return 'Cá nhân';
    case '1':
      return 'Doanh nghiệp';
    case '3':
      return 'Hotline';
    default:
      return 'Không xác định';
  }
};

export const getClassificationText = (classification: string): string => {
  switch (classification) {
    case '0':
      return 'UNKNOWN';
    case '1':
      return 'NORMAL';
    case '2':
      return 'WARNING';
    case '3':
      return 'ADVERTISING';
    case '4':
      return 'SPAM';
    case '5':
      return 'SCAM';
    default:
      return 'UNKNOWN';
  }
};

export const getClassificationColor = (classification: string): string => {
  switch (classification) {
    case '0':
      return 'gray';
    case '1':
      return 'blue';
    case '2':
      return 'warning';
    case '3':
      return 'warning';
    case '4':
      return 'error';
    case '5':
      return 'error';
    default:
      return 'default';
  }
};
