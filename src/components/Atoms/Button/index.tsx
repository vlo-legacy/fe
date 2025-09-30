import React, { useMemo } from 'react';
import { Button as AntButton } from 'antd';
import { ButtonProps } from 'antd/lib/button';
import './index.less';
import useAccountLogin from '@/hooks/useAccountLogin';
import { checkPermission, findMenuKeyByPath, isSkipAuth } from '@/utilities/common';

export interface Props extends ButtonProps {
  permissionKey?: string;
}

export const Button: React.FC<Props> = ({ permissionKey, children, ...props }) => {
  const { clientRoles, menuOfUsers } = useAccountLogin();
  const pathName = location.pathname;

  const hasPermission = useMemo(() => {
    const skip = isSkipAuth(pathName);
    if (skip) return true;

    if (!permissionKey) return false;

    if (clientRoles?.includes('*' as any)) return true;

    const menuKey = findMenuKeyByPath(menuOfUsers, pathName);

    if (!menuKey) return false;

    return checkPermission(clientRoles || [], menuKey?.concat(permissionKey));
  }, [permissionKey, clientRoles, menuOfUsers, pathName]);

  return (
    <AntButton
      key={permissionKey}
      disabled={!hasPermission || props?.disabled}
      onClick={hasPermission ? props.onClick : undefined}
      title={
        !permissionKey
          ? 'Chưa cấu hình quyền cho nút này'
          : !hasPermission
            ? 'Bạn không có quyền thực hiện hành động này'
            : undefined
      }
      {...props}
    >
      {children}
    </AntButton>
  );
};
