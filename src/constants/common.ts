import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import quarterOfYear from 'dayjs/plugin/quarterOfYear';
import { BankStatusEnums, PhoneTypeEnums, PolicyStatusEnums, PolicyTypeEnums, RoleEnums, StatusEnums, UserStateEnums } from './enums';
import { BaseDatePickerProps, BaseRangePickerProps } from '@/components/Atoms';
import { PAGE_SIZE } from '@/utilities/pagination';

dayjs.extend(quarterOfYear).locale('vi');

export const LOCAL_STORAGE = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  EXPIRES_AT: 'expires_at',
  SESSION_STATE: 'session_state',
  COLLAPSED_MENU: 'collapsedMenu',
  SCHEDULE_ON: 'scheduleOn',
  FIRST_LOGIN: 'firstLogin',
  REFRESH_EXPIRES_IN: 'refresh_expires_in',
  USER_INFO: 'userInfo',
  SESSION_FLOW: 'sessionFlow',
  SESSION_FLOW_EXPIRES_IN: 'sessionFlowExpiresIn',
  SESSION_TOKEN: 'sessionToken',
  SESSION_INFO: 'sessionInfo'
};

export const MINIO_ROOT_PATH = import.meta.env.VITE_MINIO_API_URL;

export const SCHEDULE_ON_STATUS = '1';

export const SESSION_STORAGE = {
  DANH_MUC: 'danhMuc'
};

export const REQUEST_METHOD = {
  GET: 'GET',
  POST: 'POST',
  DELETE: 'DELETE'
};

export const STATUS = {
  SUCCESS: '200'
};

export const MAX_IMAGE_UPLOAD_SIZE_MB = import.meta.env.VITE_MAX_SIZE;
export const MAX_BIEU_MAU_UPLOAD_SIZE_MB = 100;
export const MAX_CHUNK_SIZE_BYTES = 2500000; //2.5mb

export const DEFAULT_PAGE_PARAMS = {
  page: 1,
  size: PAGE_SIZE,
  sort: ['ngayTao,desc']
};

export const pastRangePresets: BaseRangePickerProps['presets'] = [
  { label: 'Tuần này', value: [dayjs().startOf('week'), dayjs()] },
  {
    label: 'Tuần trước',
    value: [dayjs().subtract(1, 'week').startOf('week'), dayjs().subtract(1, 'week').endOf('week')]
  },
  { label: 'Tháng này', value: [dayjs().startOf('month'), dayjs()] },
  {
    label: 'Tháng trước',
    value: [dayjs().subtract(1, 'month').startOf('month'), dayjs().subtract(1, 'month').endOf('month')]
  },
  { label: 'Quý này', value: [dayjs().startOf('quarter'), dayjs()] },
  {
    label: 'Quý trước',
    value: [dayjs().subtract(1, 'quarter').startOf('quarter'), dayjs().subtract(1, 'quarter').endOf('quarter')]
  },
  { label: 'Năm này', value: [dayjs().startOf('year'), dayjs()] },
  {
    label: 'Năm trước',
    value: [dayjs().subtract(1, 'year').startOf('year'), dayjs().subtract(1, 'year').endOf('year')]
  }
];

export const futureRangePresets: BaseRangePickerProps['presets'] = [
  { label: 'Tuần này', value: [dayjs(), dayjs().endOf('week')] },
  {
    label: 'Tuần tới',
    value: [dayjs().add(1, 'week').startOf('week'), dayjs().add(1, 'week').endOf('week')]
  },
  { label: 'Tháng này', value: [dayjs(), dayjs().endOf('month')] },
  {
    label: 'Tháng tới',
    value: [dayjs().add(1, 'month').startOf('month'), dayjs().add(1, 'month').endOf('month')]
  },
  { label: 'Quý này', value: [dayjs(), dayjs().endOf('quarter')] },
  {
    label: 'Quý tới',
    value: [dayjs().add(1, 'quarter').startOf('quarter'), dayjs().add(1, 'quarter').endOf('quarter')]
  },
  { label: 'Năm này', value: [dayjs(), dayjs().endOf('year')] },
  {
    label: 'Năm tới',
    value: [dayjs().add(1, 'year').startOf('year'), dayjs().add(1, 'year').endOf('year')]
  }
];

export const pastDatePresets: BaseDatePickerProps['presets'] = [
  { label: 'Hôm nay', value: dayjs() },
  { label: 'Hôm qua', value: dayjs().subtract(1, 'day') },
  { label: 'Tuần trước', value: dayjs().subtract(1, 'week') },
  { label: 'Tháng trước', value: dayjs().subtract(1, 'month') },
  { label: 'Quý trước', value: dayjs().subtract(1, 'quarter') },
  { label: 'Năm trước', value: dayjs().subtract(1, 'year') }
];

export const futureDatePresets: BaseDatePickerProps['presets'] = [
  { label: 'Hôm nay', value: dayjs() },
  { label: 'Ngày mai', value: dayjs().add(1, 'day') },
  { label: 'Tuần tới', value: dayjs().add(1, 'week') },
  { label: 'Tháng tới', value: dayjs().add(1, 'month') },
  { label: 'Quý tới', value: dayjs().add(1, 'quarter') },
  { label: 'Năm tới', value: dayjs().add(1, 'year') }
];

export const thangOptions = [
  {
    label: '01',
    value: 1
  },
  {
    label: '02',
    value: 2
  },
  {
    label: '03',
    value: 3
  },
  {
    label: '04',
    value: 4
  },
  {
    label: '05',
    value: 5
  },
  {
    label: '06',
    value: 6
  },
  {
    label: '07',
    value: 7
  },
  {
    label: '08',
    value: 8
  },
  {
    label: '09',
    value: 9
  },
  {
    label: '10',
    value: 10
  },
  {
    label: '11',
    value: 11
  },
  {
    label: '12',
    value: 12
  }
];

export const statusOptions = [
  {
    label: 'Hoạt động',
    value: StatusEnums.Active
  },
  {
    label: 'Tạm dừng',
    value: StatusEnums.Inactive
  },
  {
    label: 'Ngừng hoạt động',
    value: StatusEnums.Delete
  }
];

export const bankStatusOptions = [
  {
    label: 'Hoạt động',
    value: BankStatusEnums.Active
  },
  {
    label: 'Không hoạt động',
    value: BankStatusEnums.Inactive
  }
];

export const POLICY_TYPE_OPTIONS = [
  {
    label: 'Điều khoản sử dụng',
    value: PolicyTypeEnums.TermsOfUse
  },
  {
    label: 'Chính sách bảo mật',
    value: PolicyTypeEnums.PrivacyPolicy
  },
  {
    label: 'Điều khoản dịch vụ',
    value: PolicyTypeEnums.TermsOfService
  }
];

export const POLICY_STATUS_OPTIONS = [
  {
    label: 'Đang áp dụng',
    value: PolicyStatusEnums.Active
  },
  {
    label: 'Ngừng áp dụng',
    value: PolicyStatusEnums.Inactive
  },
  {
    label: 'Bản nháp',
    value: PolicyStatusEnums.Draft
  }
];

export const USER_STATE_OPTIONS = [
  {
    label: 'Hoạt động',
    value: UserStateEnums.Active
  },
  {
    label: 'Ngừng hoạt động',
    value: UserStateEnums.Inactive
  }
];

export const SYSTEM_ACCOUNT_STATE_OPTIONS = [
  {
    label: 'Hoạt động',
    value: UserStateEnums.Active
  },
  {
    label: 'Ngừng hoạt động',
    value: UserStateEnums.Inactive
  }
];

export const PHONE_TYPE_OPTIONS = [
  {
    label: 'Cá nhân',
    value: PhoneTypeEnums.Personal
  },
  {
    label: 'Doanh nghiệp',
    value: PhoneTypeEnums.Business
  },
  {
    label: 'Không xác định',
    value: PhoneTypeEnums.Unknown
  },
  {
    label: 'Hotline',
    value: PhoneTypeEnums.Hotline
  }
];

export const roleOptions = [
  {
    label: 'Quản trị viên',
    value: RoleEnums.Admin
  },
  {
    label: 'Vận hành',
    value: RoleEnums.Operator
  },
  {
    label: 'Đọc',
    value: RoleEnums.Reader
  },
  {
    label: 'Marketing',
    value: RoleEnums.Marketing
  }
];

export const classificationOptions = [
  {
    label: 'Bình thường',
    value: '0'
  },
  {
    label: 'Spam',
    value: '1'
  },
  {
    label: 'Lừa đảo',
    value: '2'
  },
  {
    label: 'Đáng ngờ',
    value: '3'
  },
  {
    label: 'Không xác định',
    value: '4'
  }
];

export const bankAccountTypeOptions = [
  {
    label: 'Tài khoản cá nhân',
    value: '0'
  },
  {
    label: 'Tài khoản doanh nghiệp',
    value: '1'
  },
  {
    label: 'Tài khoản không xác định',
    value: '2'
  }
];

export const OTP_STATUS_OPTIONS = [
  {
    label: 'Chờ gửi',
    value: 1,
    color: 'default'
  },
  {
    label: 'Đã gửi',
    value: 2,
    color: 'success'
  },
  {
    label: 'Đang xử lý',
    value: 3,
    color: 'processing'
  },
  {
    label: 'Đã hủy',
    value: 4,
    color: 'error'
  },
  {
    label: 'Nhà mạng đang xử lý',
    value: 5,
    color: 'processing'
  },
  {
    label: 'Nhà mạng gửi lỗi',
    value: 6,
    color: 'error'
  }
];
