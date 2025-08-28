export enum SearchType {
  PHONE = 'phone',
  TAX = 'tax',
  HOTLINE = 'hotline'
}

export enum TaxSubType {
  PERSONAL = 'personal',
  BUSINESS = 'business'
}

export enum LookupType {
  PHONE = 'phone',
  TAX_PERSONAL = 'tax_personal',
  TAX_BUSINESS = 'tax_business',
  HOTLINE = 'hotline'
}

export enum StatusType {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  BLOCKED = 'blocked',
  VERIFIED = 'verified'
}

export interface LookupResult {
  phone_id: string;
  number: string;
  name: string;
<<<<<<< HEAD
  type: number; // 1: phone, 2: hotline, etc.
  phone_type: string; // 0: personal, 1: business, etc.
  classification: string; // 1: verified, 0: unverified, etc.
  user_id?: string;
=======
  type: string; // 1: phone, 2: hotline, etc.
  phone_type: string;
  classification: string;
  user_id: string | null;
>>>>>>> 408ef3d98eb88adad032aabfc50d517bba9c528d
  // Fields for tax
  address?: string;
  registeredDate?: string;
  // Fields for hotline
  category?: string;
  description?: string;
  workingHours?: string;
  // Legacy fields for backward compatibility
  id?: string;
  status?: StatusType;
  details?: {
    owner?: string;
    company?: string;
    address?: string;
    registeredDate?: string;
    category?: string;
    description?: string;
  };
}

export interface SearchParams {
  query: string;
  type: SearchType;
  taxSubType?: TaxSubType;
  page: number;
  pageSize: number;
}

export interface TaxSearchParams {
  query: string;
  page: number;
  pageSize: number;
}

export interface TaxPersonalResult {
  id: string;
  fullName: string;
  taxNumber: string;
  identityNumber?: string;
  birthDate?: string;
  gender?: number; // 0: unknown, 1: male, 2: female
  address?: string;
  registeredAddress?: string;
  contactEmail?: string;
  contactPhone?: string;
  taxOffice?: string;
  status: string;
}

export interface TaxBusinessResult {
  id: string;
  businessName: string;
  taxNumber: string;
  businessType?: string;
  legalRepresentative?: string;
  establishmentDate?: string;
  fullName: string;
  identityNumber?: string;
  birthDate?: string;
  gender?: number;
  address?: string;
  registeredAddress?: string;
  contactEmail?: string;
  contactPhone?: string;
  taxOffice?: string;
  status: string;
}

export interface SearchResponse {
  results: LookupResult[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
  // API response có thể có cấu trúc khác
  data?: any[];
  pagination?: {
    total: number;
    page: number;
    pageSize: number;
  };
}

export interface LookupFilters {
  status?: string[];
  category?: string[];
  dateRange?: [string, string];
}
