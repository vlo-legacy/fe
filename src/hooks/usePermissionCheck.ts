import { useLocation } from 'react-router-dom';
import useAccountLogin from './useAccountLogin';
import { BUTTON_KEY } from '@/config';
import { checkPermission, findMenuKeyByPath, isSkipAuth } from '@/utilities/common';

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

  const { clientRoles, menuOfUsers } = useAccountLogin();
  const skip = isSkipAuth(pathName);

  if (clientRoles?.includes('*' as any)) {
    return {
      ADD: true,
      DELETE: true,
      EDIT: true,
      VIEW: true
    };
  }

  let menuKey: string | null = null;

  if (!skip) {
    menuKey = findMenuKeyByPath(menuOfUsers, pathName) || 'OUT_OF_MENU';
  }

  const permission: Permission = {
    ADD: skip || checkPermission(clientRoles, menuKey?.concat(BUTTON_KEY.ADD)),
    DELETE: skip || checkPermission(clientRoles, menuKey?.concat(BUTTON_KEY.DEL)),
    EDIT: skip || checkPermission(clientRoles, menuKey?.concat(BUTTON_KEY.EDIT)),
    VIEW: skip || checkPermission(clientRoles, menuKey?.concat(BUTTON_KEY.VIEW))
  };

  return permission;
};
