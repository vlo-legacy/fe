export interface MFAFlow {
  id?: string;
  type?: string;
  expires_at?: string;
  issued_at?: string;
  request_url?: string;
  qrCodeUri?: string;
  secretKey?: string;
  isEnabled: boolean;
  ui?: {
    action: string;
    method: string;
    nodes: MFANode[];
    messages?: MFAMessage[];
  };
  identity?: MFAIdentity;
  state?: string;
}

export interface MFANode {
  type: 'input' | 'img' | 'text';
  group: 'default' | 'password' | 'totp';
  attributes: {
    node_type: string;
    name?: string;
    type?: string;
    value?: string;
    required?: boolean;
    disabled?: boolean;
    autocomplete?: string;
    id?: string;
    src?: string; // For QR code image
    text?: {
      id: number;
      text: string;
      type: string;
      context?: {
        secret: string;
      };
    };
  };
  messages: MFAMessage[];
  meta: {
    label?: {
      id: number;
      text: string;
      type: string;
    };
  };
}

export interface MFAMessage {
  id: number;
  text: string;
  type: 'success' | 'error' | 'info';
  context?: Record<string, any>;
}

export interface MFAIdentity {
  id: string;
  schema_id: string;
  schema_url: string;
  state: string;
  state_changed_at: string;
  traits: MFAIdentityTraits;
  metadata_public: any;
  created_at: string;
  updated_at: string;
  organization_id: string | null;
}

export interface MFAIdentityTraits {
  role: string;
  accountName: string;
}

export interface MFASettingsRequest {
  csrf_token?: string;
  method: string;
  totp_code?: string;
  totp_secret_key?: string;
}

export interface MFAEnableRequest {
  totpCode: string;
  secretKey?: string;
}

export interface MFADisableRequest {
  method: 'totp';
  csrf_token?: string;
}

export interface MFABackupCodes {
  codes: string[];
  generated_at: string;
  expires_at?: string;
}

export interface MFADevice {
  id: string;
  name: string;
  type: 'totp' | 'backup_codes';
  added_at: string;
  last_used_at?: string;
  is_active: boolean;
}

export interface MFASettingsResponse {
  flow: MFAFlow;
  devices?: MFADevice[];
  backup_codes?: MFABackupCodes;
}

export interface OTPBody {
  Code: string | number;
  ExpiresIn: string;
  Type: string | number;
}

// Props cho các components
export interface MFASetupProps {
  qrCodeUri: string;
  secretKey: string;
  onComplete: (totpCode: string) => void;
  onCancel: () => void;
  loading?: boolean;
}

export interface MFAStatusProps {
  isEnabled: boolean;
  onToggle: (enabled: boolean) => void;
  loading?: boolean;
}

export interface MFADeviceListProps {
  devices: MFADevice[];
  onRemoveDevice: (deviceId: string) => void;
  loading?: boolean;
}

export interface MFABackupCodesProps {
  codes: string[];
  onGenerate: () => void;
  onDownload: () => void;
  loading?: boolean;
}