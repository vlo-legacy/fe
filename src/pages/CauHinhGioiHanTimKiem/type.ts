import { SearchLimitTypeEnums } from '@/constants/enums';
import { SearchLimit } from '@/service/API/GioiHanTimKiem';

export interface SearchType {
  key: SearchLimitTypeEnums;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  bgColor: string;
  color: string;
}

export interface LimitCardProps {
  type: SearchType;
  onSave: (typeKey: SearchLimitTypeEnums, value: number) => void;
  hasLimitChanged: (typeKey: SearchLimitTypeEnums, currentValue: number) => boolean;
  onUpdateLimit: (typeKey: SearchLimitTypeEnums, value: number) => void;
  limits: SearchLimit[];
  loading: Record<string, boolean>;
  notPermission: boolean;
}
