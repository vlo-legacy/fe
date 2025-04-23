import { useState } from 'react';
import { useAppDispatch } from './useAppDispatch';
import { useAsyncEffect } from './useAsyncEffect';
import { DanhMucEnums } from '@/constants/enums';
import { DanhMucBase, DanhMucConfig } from '@/service/API/category/types';
import { store } from '@/store';
import {
  getCategoryAntiGlare,
  getCategoryArea,
  getCategoryCommon,
  getCategoryDownstreamSewer,
  getCategoryHeadWall,
  getCategoryManhole,
  getCategoryRoadLevel,
  getCategoryRoadRank,
  getCategoryRoadRoute,
  getCategoryRoadStatus,
  getCategoryRoadType,
  getCategoryRooftop,
  getCategorySewerBody,
  getCategorySignPost,
  getCategorySoundproofingPanels,
  getCategoryStructureChannel,
  getCategoryTrafficCone,
  getCategoryTypeCulvert,
  getCategoryTypeCulvertSpan,
  getCategoryUpstreamSewer,
  getCategoryWaterChannel
} from '@/store/slices/danhMuc/services';

// import {
//   getDanhMuc,
// } from '@/store/slices/danhMuc/services';

export interface BaseDanhMucConfig extends Partial<DanhMucBase>, Partial<DanhMucConfig> {}

export function useDanhMuc(danhMucArr: any) {
  const [isFetched, setIsFetched] = useState(false);
  const dispatch = useAppDispatch();
  useAsyncEffect(async () => {
    try {
      await fetchDanhMuc();
    } catch (_) {
      //
    } finally {
      setIsFetched(true);
    }
  }, []);
  async function fetchDanhMuc() {
    for (const danhMuc of danhMucArr) {
      switch (danhMuc) {
        case DanhMucEnums.RoadType:
          await dispatch(getCategoryRoadType());
          break;
        case DanhMucEnums.Area:
          await dispatch(getCategoryArea());
          break;
        case DanhMucEnums.RoadRank:
          await dispatch(getCategoryRoadRank());
          break;
        case DanhMucEnums.RoadRoute:
          await dispatch(getCategoryRoadRoute());
          break;
        case DanhMucEnums.RoadLevel:
          await dispatch(getCategoryRoadLevel());
          break;
        case DanhMucEnums.RoadStatus:
          await dispatch(getCategoryRoadStatus());
          break;
        case DanhMucEnums.TypeCulvert:
          await dispatch(getCategoryTypeCulvert());
          break;
        case DanhMucEnums.TypeCulvertSpan:
          await dispatch(getCategoryTypeCulvertSpan());
          break;
        case DanhMucEnums.Rooftop:
          await dispatch(getCategoryRooftop());
          break;
        case DanhMucEnums.UpstreamSewer:
          await dispatch(getCategoryUpstreamSewer());
          break;
        case DanhMucEnums.DownstreamSewer:
          await dispatch(getCategoryDownstreamSewer());
          break;
        case DanhMucEnums.HeadWall:
          await dispatch(getCategoryHeadWall());
          break;
        case DanhMucEnums.SewerBody:
          await dispatch(getCategorySewerBody());
          break;
        case DanhMucEnums.Manhole:
          await dispatch(getCategoryManhole());
          break;
        case DanhMucEnums.SignPost:
          await dispatch(getCategorySignPost());
          break;
        case DanhMucEnums.WaterChannel:
          await dispatch(getCategoryWaterChannel());
          break;
        case DanhMucEnums.StructureChannel:
          await dispatch(getCategoryStructureChannel());
          break;
        case DanhMucEnums.AntiGlare:
          await dispatch(getCategoryAntiGlare());
          break;
        case DanhMucEnums.SoundproofingPanels:
          await dispatch(getCategorySoundproofingPanels());
          break;
        case DanhMucEnums.TrafficCone:
          await dispatch(getCategoryTrafficCone());
          break;
        default:
          await dispatch(getCategoryCommon(danhMuc));
          break;
      }
    }
  }

  if (!isFetched) return danhMucArr.map((_danhMucItem) => []);

  const state: any = store.getState().danhMucManager;

  return danhMucArr.map((danhMucItem) => (state[danhMucItem]?.data as BaseDanhMucConfig[]) || []);
}
