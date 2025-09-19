import { RoleEnums } from "@/constants/enums";

export interface KratosSessionFlow {
  id: string;
  expires_at: string;
  identity_id: string;
  identity_data: any;
  created_at: string;
  updated_at: string;
}

export interface LoginRequest {
  csrf_token?: string;
  method?: string;
  password: string;
  identifier: string;
  transient_payload?: string;
}

export interface KratosSessionToken {
  session_token?: string;
}

export interface KratosSessionWhoami {
  id: string;
  active: boolean;
  identity?: KratosIdentity;
  expires_at: string;
  tokenized: string;
}

export interface KratosIdentity {
  id?: string;
  state?: string;
  state_changed_at?: string;
  traits?: KratosIdentityTraits;
  created_at?: string;
  updated_at: string;
}

export interface KratosIdentityTraits {
  fullName: string;
  phoneNumber: string;
  accountName: string;
  role: RoleEnums;
}
