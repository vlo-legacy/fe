import { createSlice } from '@reduxjs/toolkit';
import { getDanhSachNhomQuyen } from './services';
import { Login, UserApi } from '@/service/API';
import { AUTH_MANAGER } from '@/store/config';

export interface UserState {
  userInfo?: Login.KratosIdentity;
  config?: {
    menuHeader: any[];
    menuSidebar: any;
    menuUser: any[];
  };
  nhomQuyen: {
    hasData: boolean;
    data: UserApi.Role[];
  };
  clientRoles: {
    hasData: boolean;
    data: UserApi.Role[];
  };
  menuOfUsers?: any[];
}

const initialState: UserState = {
  userInfo: undefined,
  config: {
    menuHeader: [],
    menuSidebar: {},
    menuUser: []
  },
  nhomQuyen: {
    hasData: false,
    data: []
  },
  clientRoles: {
    hasData: false,
    data: []
  },
  menuOfUsers: []
};

export const authSlice = createSlice({
  name: AUTH_MANAGER,
  initialState: initialState,
  reducers: {
    setUserInfo(state, action) {
      state.userInfo = action.payload?.userInfo;
      state.clientRoles = action.payload?.clientRoles;
      state.menuOfUsers = action.payload?.menuOfUsers?.filter((e: any) => e?.url?.length > 0);
    },
    setUserConfig(state, action) {
      state.config = {
        menuHeader: action.payload?.config?.menuHeader,
        menuSidebar: action.payload?.config?.menuSidebar,
        menuUser: action.payload?.config?.menuUser
      };
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getDanhSachNhomQuyen.fulfilled, (state, action) => {
      state.nhomQuyen.data = (action.payload as Service.PageResponse<UserApi.Role>)?.data?.list;
      state.nhomQuyen.hasData = true;
    });
  }
});

export const { setUserInfo, setUserConfig } = authSlice.actions;

export default authSlice.reducer;
