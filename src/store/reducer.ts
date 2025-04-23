import { combineReducers } from '@reduxjs/toolkit';
import { AUTH_MANAGER, DANH_MUC_MANAGER, DIRTY_MANAGER, LOADING_MANAGER, STATIC_CONFIG_MANAGER } from './config';
import authReducer from './slices/auth';
import danhMucReducer from './slices/danhMuc';
import dirtyReducer from './slices/dirty';
import loadingReducer from './slices/loading';
import staticConficReducer from './slices/staticConfig';

const rootReducer = combineReducers({
  [AUTH_MANAGER]: authReducer,
  [LOADING_MANAGER]: loadingReducer,
  [DANH_MUC_MANAGER]: danhMucReducer,
  [STATIC_CONFIG_MANAGER]: staticConficReducer,
  [DIRTY_MANAGER]: dirtyReducer
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
