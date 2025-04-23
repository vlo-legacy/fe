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


export interface DanhMucGioiTinh extends DanhMucBase { }
export interface Category extends DanhMucBase { }

export interface RoadDistanceTraffic extends Model.BasicInfo {
  id: number;
  name: string;
  dateStart?: any;
  laneDivision: number;
  laneNumber: number;
}


