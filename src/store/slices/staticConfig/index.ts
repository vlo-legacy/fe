import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { STATIC_CONFIG_MANAGER } from '../../config';
import { getStaticConfig } from './services';
import { StaticConfigEnums } from '@/constants/enums';
import { DanhMucApi } from '@/service/API';
import { RootState } from '@/store';

const initialState: any = {
  [StaticConfigEnums.Color]: {
    hasData: false,
    checkUpdate: false,
    data: []
  }
};

export const staticConfigSlice = createSlice({
  name: STATIC_CONFIG_MANAGER,
  initialState: initialState,
  reducers: {
    setData(state, action) {
      state = action.payload;
    },
    checkUpdateDm: (state, action: PayloadAction<{ arrKey: any; checkUpdate: boolean }>) => {
      const { arrKey, checkUpdate } = action.payload;
      if (state[arrKey]) {
        state[arrKey].checkUpdate = checkUpdate;
      }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getStaticConfig.fulfilled, (state, action) => {
      const config = (action.payload as Service.Response<DanhMucApi.StaticConfig>).data;
      if (!state[action?.meta?.arg]) {
        state[action?.meta?.arg] = {};
      }
      state[action?.meta?.arg].data = config;
      state[action?.meta?.arg].hasData = config.length > 0 ? true : false;
    });
  }
});

export const staticConfigStore = (state: RootState) => state[STATIC_CONFIG_MANAGER];
export const { setData, checkUpdateDm } = staticConfigSlice.actions;

export default staticConfigSlice.reducer;
