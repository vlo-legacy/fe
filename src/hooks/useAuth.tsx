import { useAppDispatch } from './useAppDispatch';
import { useAppSelector } from './useAppSelector';
import { MenuConfigAdmin, MenuConfigCollaborator, MenuDefault } from '@/config';
import { LOCAL_STORAGE } from '@/constants/common';
import { RoleEnums } from '@/constants/enums';
import { Login, UserApi } from '@/service/API';
import { setUserConfig, setUserInfo } from '@/store/slices/auth';
import { loadingStore, startAuthLoading, stopAuthLoading } from '@/store/slices/loading';
import { getRemainWorkingTimes, logout, logoutExpired } from '@/utilities/auth';
import { isDev } from '@/utilities/env';
import { getAuthenticator, getUserInfo, setStorageByName, setUserInfoStore } from '@/utilities/localStorage';
import { checkExpiredSessionFlow, getSessionStoreFlow, setSessionFlow } from '@/utilities/sessionStorage';

type AttributeType = {
  URL: string[];
  ICON?: string[];
  COMPONENT: string[];
};

type DataType = {
  composite: boolean;
  name: string;
  description: string;
  id: string;
  containerId: string;
  hasUser: boolean;
  attributes: AttributeType;
  children?: DataType[];
};
interface MenuItem {
  name: string;
  description: string;
  id: string;
  containerId: string;
  url?: string;
  icon?: string;
  component?: string;
  children?: MenuItem[];
}

export default function useAuth() {
  const dispatch = useAppDispatch();
  const { authLoading } = useAppSelector<any>(loadingStore);

  const initSessionFlow = async () => {
    const sessionFlow = getSessionStoreFlow();
    const token = getAuthenticator();

    if (!sessionFlow) {
      await _getSessionFlow();
      logoutExpired();
      return;
    }

    if (!!checkExpiredSessionFlow() && !token) {
      await _getSessionFlow();
    }
  };

  async function createAuthState() {
    const token = getAuthenticator();

    if (token) {
      await _initUser();
    }
  }

  const _initUser = async () => {
    const remainWorkingTimes = getRemainWorkingTimes();
    const token = getAuthenticator();

    if (remainWorkingTimes && remainWorkingTimes < 60) {
      logout();
      return;
    }

    const maybeTokenUndefined = 'Bearer undefined';
    if (!token || token === maybeTokenUndefined) {
      logout();
      return;
    }

    try {
      dispatch(startAuthLoading());
      _getUserInfoBySession();
      !isDev && (await _savingAppVersion());
    } catch (_) {
      //
    } finally {
      dispatch(stopAuthLoading());
    }
  };

  async function _getUserInfoBySession() {
    const token = getAuthenticator();

    if (token && getUserInfo()) {
      _updateOtherInfo(getUserInfo()!);
      return;
    }

    try {
      const res = await Login.getSessionWhoami();
      if (res && res?.identity) {
        setUserInfoStore(res?.identity);
        _updateOtherInfo(res.identity);
        setStorageByName(LOCAL_STORAGE.EXPIRES_AT, res?.expires_at);
      }
    } catch (_) {
      //
    }
  }

  const _getSessionFlow = async () => {
    const res = await Login.getSessionFlow();
    if (res.id && res.expires_at) {
      setSessionFlow(res);
    }
  };

  const _updateOtherInfo = async (identityTraits: Login.KratosIdentity) => {
    dispatch(
      setUserInfo({
        userInfo: { ...identityTraits }
      })
    );

    dispatch(
      setUserConfig({
        config: {
          menuUser:
            identityTraits.traits?.role === RoleEnums.Admin ? MenuConfigAdmin : MenuConfigCollaborator ?? MenuDefault
        }
      })
    );
  };

  const processData = (data: DataType[]) => {
    const parentArray: any[] = [];
    const childrenObject: Record<string, any[]> = {};
    data.forEach((item) => {
      const { attributes, children, ...rest } = item;
      const newItem = {
        ...rest,
        url: attributes?.URL?.[0] || '',
        component: attributes?.COMPONENT?.[0] || '',
        icon: attributes?.ICON?.[0] || '',
        attributes // Giữ lại attributes gốc
      };

      // Lưu vào parentArray
      parentArray.push(newItem);

      // Nếu có children, xử lý đệ quy
      if (children) {
        const convertMenu = (menu: any[]): MenuItem[] => {
          return menu.map((item) => ({
            name: item.name,
            description: item.description,
            id: item.id,
            containerId: item.containerId,
            url: item?.attributes?.URL?.[0] || `/`, // fix tạm
            icon: item?.attributes?.ICON?.[0] || '',
            component: item?.attributes?.COMPONENT?.[0] || '',
            children: item.children.length ? convertMenu(item.children) : undefined
          }));
        };
        childrenObject[item.name] = convertMenu(children);
      }
    });
    return { parentArray, childrenObject };
  };

  const _getUserConfig = async () => {
    try {
      dispatch(startAuthLoading());
      const res: any = await UserApi.getUserConfig();
      const { parentArray, childrenObject } = processData(res.data);
      dispatch(
        setUserConfig({
          config: {
            menuHeader: parentArray,
            menuSidebar: childrenObject
          }
        })
      );
      dispatch(stopAuthLoading());
    } catch (_) {
      dispatch(stopAuthLoading());
    }
  };

  const _savingAppVersion = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_CONTEXT_PATH}/version.json`);
      const serverVersionResponse = await response.json();
      localStorage.setItem('appVersion', serverVersionResponse.hash);
    } catch (_) {
      //
    }
  };

  return {
    createAuthState,
    authLoading,
    initSessionFlow
  };
}
