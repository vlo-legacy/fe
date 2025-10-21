import { ActionEnums } from '@/constants/enums';
import { ChinhSachQuyDinhApi } from '@/service/API';
import { Policy } from '@/service/API/ChinhSachQuyDinh/type';

export interface SearchFormsProps {
  onSearch: (keySearch: string) => void;
}

export interface PolicyProps {
  policyName?: string;
  version?: string;
  isActive?: boolean;
  date?: string[];
}

export interface DrawerChinhSachProps {
  open: boolean;
  onClose: (preload?: boolean) => void;
  data?: ChinhSachQuyDinhApi.Policy | null;
  loading?: boolean;
  action: ActionEnums;
}

export interface StatusProps {
  value: boolean;
  name: string;
}

export interface ContentRef {
  content: string | null;
  setContent: (content: string) => void;
  extractAndUploadImages: () => Promise<string | null>;
  rollbackUploadedImages: () => Promise<void>;
}

export interface PolicyGraphQL {
  searchTermPolicies: {
    data: Policy[];
    pageInfo: {
      page: number;
      pageSize: number;
      totalElements: number;
      totalPages: number;
    };
  };
}
