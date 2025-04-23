export interface DanhMucBase extends Model.BasicInfo {
  id: string;
  name: string;
  code?: string;
  status?: number;
  description: string;
  displayName?: string;
  order?: string;
  statusName?: string;
}

export interface DanhMucConfig {
  // các trường của DM cần dùng khác
  id: string;
  ma: string;
  ten: string;
  maCha: string;
  existChild: number;
  levelId?: number;
  stepId?: number;
  roadStatusName?: string;
}

export interface StaticCommon {
  id: string;
  ma: string;
  ten: string;
  maCha: string;
  existChild: number;
  levelId?: number;
  stepId?: number;
  roadStatusName?: string;
}

export interface Category extends DanhMucBase {}

export interface StaticConfig {
  length: number;
  code: string;
  description: string;
  name: string;
  type: string;
}
