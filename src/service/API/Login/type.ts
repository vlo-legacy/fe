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
  expires_at: string;
  authenticated_at: string;
  authenticator_assurance_level: string;
  authentication_methods: AuthenticationMethod[];
  issued_at: string;
  identity: KratosIdentity;
  devices: Device[];
}

export interface KratosIdentity {
  id: string;
  schema_id: string;
  schema_url: string;
  state: string;
  state_changed_at: string;
  traits: KratosIdentityTraits;
  metadata_public: any;
  created_at: string;
  updated_at: string;
  organization_id: string | null;
}

export interface KratosIdentityTraits {
  fullName: string;
  phoneNumber: string;
  accountName: string;
  role: RoleEnums;
}

export interface Device {
  id: string;
  ip_address: string;
  user_agent: string;
  location: string;
}

export interface AuthenticationMethod {
  method: string;
  aal: string;
  completed_at: string;
}
