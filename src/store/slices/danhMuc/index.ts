import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { DANH_MUC_MANAGER } from '../../config';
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
} from './services';
import { DanhMucEnums } from '@/constants/enums';
import { DanhMucApi } from '@/service/API';
import { RootState } from '@/store';

const initialState: any = {
  [DanhMucEnums.RoadType]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.Area]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.RoadRank]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.RoadRoute]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.RoadLevel]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.RoadStatus]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.TypeCulvert]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.TypeCulvertSpan]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.Rooftop]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.UpstreamSewer]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.HeadWall]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.SewerBody]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.DownstreamSewer]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.Manhole]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.SignPost]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.WaterChannel]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.StructureChannel]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.AntiGlare]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.SoundproofingPanels]: {
    hasData: false,
    checkUpdate: false,
    data: []
  },
  [DanhMucEnums.TrafficCone]: {
    hasData: false,
    checkUpdate: false,
    data: []
  }
};

export const danhMucSlice = createSlice({
  name: DANH_MUC_MANAGER,
  initialState: initialState,
  reducers: {
    setData(state, action) {
      state = action.payload;
    },
    checkUpdateDm: (state, action: PayloadAction<{ danhMucKey: any; checkUpdate: boolean }>) => {
      const { danhMucKey, checkUpdate } = action.payload;
      if (state[danhMucKey]) {
        state[danhMucKey].checkUpdate = checkUpdate;
      }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getCategoryRoadType.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.RoadType].data = danhMuc;
      state[DanhMucEnums.RoadType].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryArea.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.Area].data = danhMuc;
      state[DanhMucEnums.Area].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryRoadRank.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.RoadRank].data = danhMuc;
      state[DanhMucEnums.RoadRank].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryRoadRoute.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.RoadRoute].data = danhMuc;
      state[DanhMucEnums.RoadRoute].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryRoadLevel.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.RoadLevel].data = danhMuc;
      state[DanhMucEnums.RoadLevel].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryRoadStatus.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.RoadStatus].data = danhMuc;
      state[DanhMucEnums.RoadStatus].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryTypeCulvert.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.TypeCulvert].data = danhMuc;
      state[DanhMucEnums.TypeCulvert].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryTypeCulvertSpan.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.TypeCulvertSpan].data = danhMuc;
      state[DanhMucEnums.TypeCulvertSpan].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryRooftop.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.Rooftop].data = danhMuc;
      state[DanhMucEnums.Rooftop].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryUpstreamSewer.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.UpstreamSewer].data = danhMuc;
      state[DanhMucEnums.UpstreamSewer].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryHeadWall.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.HeadWall].data = danhMuc;
      state[DanhMucEnums.HeadWall].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategorySewerBody.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.SewerBody].data = danhMuc;
      state[DanhMucEnums.SewerBody].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryDownstreamSewer.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.DownstreamSewer].data = danhMuc;
      state[DanhMucEnums.DownstreamSewer].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryManhole.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.Manhole].data = danhMuc;
      state[DanhMucEnums.Manhole].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategorySignPost.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.SignPost].data = danhMuc;
      state[DanhMucEnums.SignPost].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryWaterChannel.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.WaterChannel].data = danhMuc;
      state[DanhMucEnums.WaterChannel].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryStructureChannel.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.StructureChannel].data = danhMuc;
      state[DanhMucEnums.StructureChannel].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryAntiGlare.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.AntiGlare].data = danhMuc;
      state[DanhMucEnums.AntiGlare].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategorySoundproofingPanels.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.SoundproofingPanels].data = danhMuc;
      state[DanhMucEnums.SoundproofingPanels].hasData = danhMuc.length > 0 ? true : false;
    });
    builder.addCase(getCategoryTrafficCone.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      state[DanhMucEnums.TrafficCone].data = danhMuc;
      state[DanhMucEnums.TrafficCone].hasData = danhMuc.length > 0 ? true : false;
    });

    builder.addCase(getCategoryCommon.fulfilled, (state, action) => {
      const danhMuc = (action.payload as Service.PageResponse<DanhMucApi.Category>).data?.content;
      if (!state[action?.meta?.arg]) {
        state[action?.meta?.arg] = {};
      }
      state[action?.meta?.arg].data = danhMuc;
      state[action?.meta?.arg].hasData = danhMuc?.length > 0 ? true : false;
    });
  }
});

export const danhMucStore = (state: RootState) => state[DANH_MUC_MANAGER];
export const { setData, checkUpdateDm } = danhMucSlice.actions;

export default danhMucSlice.reducer;
