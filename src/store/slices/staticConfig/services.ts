import { createAsyncThunk } from '@reduxjs/toolkit';
import { AsyncThunkConfig, GetThunkAPI } from '@reduxjs/toolkit/dist/createAsyncThunk';
import { DanhMucApi } from '@/service/API';
import { RootState } from '@/store';
import { STATIC_CONFIG_MANAGER } from '@/store/config';

const _getCurrentState = (
  currentConfig: GetThunkAPI<AsyncThunkConfig>,
  arrKey: any
): { hasData: boolean; checkUpdate: boolean; data?: any[] } => {
  const state = currentConfig.getState() as RootState;
  const staticConfigManagerInRedux = state[STATIC_CONFIG_MANAGER] as any;
  const configInRedux = staticConfigManagerInRedux[arrKey];
  if (configInRedux) {
    if (configInRedux.checkUpdate) {
      return {
        hasData: false,
        checkUpdate: true,
        data: undefined
      };
    }
    if (configInRedux.hasData) {
      return configInRedux;
    }
  }

  return {
    hasData: false,
    checkUpdate: false,
    data: undefined
  };
};
export const getStaticConfig = createAsyncThunk('static-config', async (key: any, thunkApi) => {
  const { hasData, checkUpdate, data } = _getCurrentState(thunkApi, key);
  if (hasData && !checkUpdate) {
    return data;
  }
  return await DanhMucApi.getListStaticConfig({}, `${key}`);
});
