import { lazy, useMemo } from 'react';
import * as AntdIcons from '@ant-design/icons';
import { useAppSelector } from './useAppSelector';
import { MenuDefault } from '@/config';
import { componentMap } from '@/routes';
// import DemoDocumentEditor from '@/pages/DocumentEditor';
// import { componentMap } from '@/routes';
import { UserApi } from '@/service/API';
import { AUTH_MANAGER } from '@/store/config';
import { UserState } from '@/store/slices/auth';

const NotFound = lazy(() => import('../pages/404/index'));

export default function useAccountLogin() {
  const userState = useAppSelector<UserState>((state) => state[AUTH_MANAGER]);
  const currentUser = userState?.userInfo;
  const menuSidebar = userState?.config?.menuUser;
  const clientRoles = userState?.clientRoles?.data;
  const menuOfUsers = userState?.menuOfUsers;

  const currentMenu = useMemo(() => {
    return generateRoutes(menuSidebar ?? MenuDefault);
  }, [menuSidebar]);

  return {
    currentUser,
    currentMenu,
    clientRoles,
    menuOfUsers
  };
}

const generateRoutes = (menuByRole: UserApi.UserConfig['menuByRole']): MenuItem[] => {
  return (
    menuByRole?.map((item: any) => ({
      key: item.url ?? '',
      label: item.description,
      children: item.children ? generateRoutes(item.children) : undefined,
      component: item.component ? _loadComponent(item.component) : undefined,
      icon: item.iconCls ? <CustomIcon type={item.iconCls} /> : undefined,
      code: item.code
    })) ?? []
  );
};
export const _loadComponent = (componentName: string) => {
  const importFunc = componentMap[componentName];
  if (!importFunc) {
    return NotFound;
  }

  return importFunc;
};

const CustomIcon = ({ type }: { type: string }) => {
  const AntdIcon = (AntdIcons as any)[type];
  return AntdIcon && <AntdIcon />;
};
