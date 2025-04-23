import { createAsyncThunk } from '@reduxjs/toolkit';
import { AsyncThunkConfig, GetThunkAPI } from '@reduxjs/toolkit/dist/createAsyncThunk';
import { DanhMucEnums } from '@/constants/enums';
import { DanhMucApi } from '@/service/API';
import { RootState } from '@/store';
import { DANH_MUC_MANAGER } from '@/store/config';

const _getCurrentState = (
  currentConfig: GetThunkAPI<AsyncThunkConfig>,
  danhMucKey: any
): { hasData: boolean; checkUpdate: boolean; data?: any[] } => {
  const state = currentConfig.getState() as RootState;
  const danhMucManagerInRedux = state[DANH_MUC_MANAGER] as any;
  const danhMucInRedux = danhMucManagerInRedux[danhMucKey];
  if (danhMucInRedux) {
    if (danhMucInRedux.checkUpdate) {
      return {
        hasData: false,
        checkUpdate: true,
        data: undefined
      };
    }
    if (danhMucInRedux.hasData) {
      return danhMucInRedux;
    }
  }

  return {
    hasData: false,
    checkUpdate: false,
    data: undefined
  };
};

export const getCategoryRoadType = createAsyncThunk('danh-muc/road-type', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.RoadType);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'road-type');
});
export const getCategoryArea = createAsyncThunk('danh-muc/area', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.Area);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'area');
});

export const getCategoryRoadRank = createAsyncThunk('danh-muc/road-rank', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.RoadRank);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'road-rank');
});
export const getCategoryRoadRoute = createAsyncThunk('danh-muc/road-route', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.RoadRoute);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getListCategoryOrther({}, 'road-route/search');
});
export const getCategoryRoadLevel = createAsyncThunk('danh-muc/road-level', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.RoadLevel);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'road-level');
});
export const getCategoryRoadStatus = createAsyncThunk('danh-muc/road-status', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.RoadStatus);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getListCategoryOrther({}, 'road-level/get-all');
});

export const getCategoryTypeCulvert = createAsyncThunk('danh-muc/culvert-type', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.TypeCulvert);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'culvert-type');
});

export const getCategoryTypeCulvertSpan = createAsyncThunk('danh-muc/culvert-span-type', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.TypeCulvertSpan);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'culvert-span-type');
});

export const getCategoryRooftop = createAsyncThunk('danh-muc/upstream-apron-structure', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.Rooftop);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'upstream-apron-structure');
});

export const getCategoryUpstreamSewer = createAsyncThunk(
  'danh-muc/upstream-culvert-head-structure',
  async (_, thunkApi) => {
    const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.UpstreamSewer);
    if (hasData && !checkUpdate) {
      return { data: { list: data } };
    }
    return await DanhMucApi.getList({}, 'upstream-culvert-head-structure');
  }
);

export const getCategoryHeadWall = createAsyncThunk('danh-muc/headwall-structure', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.HeadWall);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'headwall-structure');
});

export const getCategorySewerBody = createAsyncThunk('danh-muc/culvert-body-structure', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.SewerBody);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'culvert-body-structure');
});

export const getCategoryDownstreamSewer = createAsyncThunk(
  'danh-muc/downstream-culvert-head-structure',
  async (_, thunkApi) => {
    const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.DownstreamSewer);
    if (hasData && !checkUpdate) {
      return { data: { list: data } };
    }
    return await DanhMucApi.getList({}, 'downstream-culvert-head-structure');
  }
);

export const getCategoryManhole = createAsyncThunk('danh-muc/manhole-type', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.Manhole);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'manhole-type');
});

export const getCategorySignPost = createAsyncThunk('danh-muc/signpost-pole-type', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.SignPost);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'signpost-pole-type');
});

export const getCategoryWaterChannel = createAsyncThunk('danh-muc/drainage-ditch-type', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.WaterChannel);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'drainage-ditch-type');
});

export const getCategoryStructureChannel = createAsyncThunk(
  'danh-muc/drainage-ditch-structure',
  async (_, thunkApi) => {
    const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.StructureChannel);
    if (hasData && !checkUpdate) {
      return { data: { list: data } };
    }
    return await DanhMucApi.getList({}, 'drainage-ditch-structure');
  }
);

export const getCategoryAntiGlare = createAsyncThunk('danh-muc/anti-glare-panel-type', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.AntiGlare);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'anti-glare-panel-type');
});

export const getCategorySoundproofingPanels = createAsyncThunk(
  'danh-muc/noise-barrier-panel-type',
  async (_, thunkApi) => {
    const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.SoundproofingPanels);
    if (hasData && !checkUpdate) {
      return { data: { list: data } };
    }
    return await DanhMucApi.getList({}, 'noise-barrier-panel-type');
  }
);
export const getCategoryTrafficCone = createAsyncThunk('danh-muc/traffic-cone', async (_, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, DanhMucEnums.TrafficCone);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, 'traffic-cone-type');
});

export const getCategoryCommon = createAsyncThunk('category-common', async (key: any, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, key);
  if (hasData && !checkUpdate) {
    return { data: { list: data } };
  }
  return await DanhMucApi.getList({}, `${key}`);
});
