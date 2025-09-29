import { useLocation } from 'react-router-dom';
import { BUTTON_KEY } from '@/config';
import { useAppSelector } from '@/hooks';
import { AUTH_MANAGER, CLIEN_ROLES } from '@/store/config';
import { checkPermission, findMenuKeyByPath } from '@/utilities/common';

interface Permission {
  ADD: boolean;
  DELETE: boolean;
  EDIT: boolean;
  VIEW: boolean;
}

// Hook kiểm tra quyền
export const usePermissionCheck = (): Permission => {
  const location = useLocation();
  const pathName = location.pathname;

  const skip = ['/', '/logout', '/login'].includes(pathName);
  const roles = useAppSelector((state) => state[AUTH_MANAGER][CLIEN_ROLES]);

  if (roles?.data?.includes('*')) {
    return {
      ADD: true,
      DELETE: true,
      EDIT: true,
      VIEW: true
    };
  }

  let menuKey: string | null = null;

  if (!skip) {
    const user: any = useAppSelector((state) => state[AUTH_MANAGER]);
    menuKey = findMenuKeyByPath(user?.menuOfUsers, pathName) || 'OUT_OF_MENU';
  }

  const permission: Permission = {
    ADD: skip || checkPermission(roles, menuKey?.concat(BUTTON_KEY.ADD)),
    DELETE: skip || checkPermission(roles, menuKey?.concat(BUTTON_KEY.DEL)),
    EDIT: skip || checkPermission(roles, menuKey?.concat(BUTTON_KEY.EDIT)),
    VIEW: skip || checkPermission(roles, menuKey?.concat(BUTTON_KEY.VIEW))
  };

  return permission;
};
