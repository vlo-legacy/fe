import React from 'react';
import { Button as AntButton } from 'antd';
import { ButtonProps } from 'antd/lib/button';
import './index.less';

export interface Props extends ButtonProps {
  permissionKey?: string;
}

export const Button: React.FC<Props> = ({ permissionKey, children, ...props }) => {
  return (
    <AntButton
      key={permissionKey}
      // disabled={props?.disabled || menuKey === 'OUT_OF_MENU' || (!skip && !checkPermission(roles, filterKey))}
      {...props}
    >
      {children}
    </AntButton>
  );
};
