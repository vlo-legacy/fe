import { DanhMucEnums } from '@/constants/enums';
import { DanhMucApi } from '@/service/API';

export interface DanhMucItem<T> {
  data: T[];
  hasData: boolean;
  checkUpdate: boolean;
}
// export interface DanhMucState {
//   [DanhMucEnums.RoadType]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.Area]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.RoadRank]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.RoadRoute]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.RoadLevel]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.RoadStatus]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.TypeCulvert]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.TypeCulvertSpan]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.Rooftop]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.UpstreamSewer]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.DownstreamSewer]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.HeadWall]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.SewerBody]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.Manhole]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.SignPost]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.WaterChannel]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.StructureChannel]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.AntiGlare]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.SoundproofingPanels]: DanhMucItem<DanhMucApi.Category>;
//   [DanhMucEnums.TrafficCone]: DanhMucItem<DanhMucApi.Category>;
// }
