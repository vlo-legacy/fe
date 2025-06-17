import { UserStateEnums } from '@/constants/enums';

export interface Customer {
  id: string;
  schema_id: string;
  schema_url: string;
  state: UserStateEnums;
  state_changed_at: string;
  traits: Traits;
  metadata_public: any | null;
  metadata_admin: any | null;
  created_at: string;
  updated_at: string;
  organization_id: string | null;
}

export interface Traits {
  fullName: string | null;
  phoneNumber: string;
}

export interface CustomerParams extends Param.CursorParams {
  credentials_identifier?: string;
}
