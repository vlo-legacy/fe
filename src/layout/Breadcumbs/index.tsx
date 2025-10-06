import React, { useEffect, useState } from 'react';
import {
  BellOutlined,
  CaretRightOutlined,
  LockOutlined,
  LogoutOutlined,
  SettingOutlined,
  UserOutlined,
  SafetyOutlined
} from '@ant-design/icons';
import Avatar from 'antd/es/avatar';
import Breadcrumb from 'antd/es/breadcrumb';
import Button from 'antd/es/button';
import Dropdown from 'antd/es/dropdown/dropdown';
import Layout from 'antd/es/layout';
import type { MenuProps } from 'antd/lib/menu';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import ModalChangePassword from '../Header/components/ModalChangePassword';
import './styles.less';
import { useLocation } from '@/hooks';
import useAccountLogin from '@/hooks/useAccountLogin';
import { MenuItem } from '@/layout/SiderBar/types';
import { extraMenu } from '@/routes';
import { logout } from '@/utilities/auth';

const { Header } = Layout;
// 330.3;
const Breadcumbs: React.FC = () => {
  const defaultLabels = [''];
  const { pathname } = useLocation();
  const { currentMenu, currentUser } = useAccountLogin();
  const [labels, setLabels] = useState<string[]>(defaultLabels);
  const lastestLabel = labels[labels.length - 1];
  const menu: MenuItem[] = [...currentMenu, ...extraMenu];
  const navigate = useNavigate();
  function getActiveBreadCumbs(menu: MenuItem[], initialValue: string[] = []) {
    menu.forEach((item) => {
      item.key && item.key !== '/' && pathname.includes(item.key) && initialValue.push(item.label);
      item.children ? getActiveBreadCumbs(item.children, initialValue) : undefined;
    });
    return initialValue;
  }
  const [openChangePassword, setOpenChangePassword] = useState<boolean>(false);

  useEffect(() => {
    const activeLabelArr = getActiveBreadCumbs(menu);
    setLabels(activeLabelArr.length > 0 ? activeLabelArr : defaultLabels);
  }, [pathname, menu.length]);

  const items: MenuProps['items'] = [
    {
      key: '1',
      type: 'group',
      label: (
        <div className='flex items-center justify-start gap-2 p-2'>
          <div className='flex flex-col space-y-0.5'>
            <span className='text-sm font-medium text-gray-700'>{currentUser?.traits?.accountName}</span>
            <span className='text-xs text-slate-500'>{currentUser?.traits?.accountName}@vlo.com.vn</span>
          </div>
        </div>
      )
    },
    {
      type: 'divider'
    },
    {
      key: '2',
      type: 'item',
      label: 'Đổi mật khẩu',
      onClick: () => {
        setOpenChangePassword(true);
      },
      icon: <LockOutlined />
    },
    {
      key: '3',
      type: 'item',
      label: 'Cài đặt MFA TOTP',
      onClick: () => {
        navigate('/mfa-totp-settings');
      },
      icon: <SafetyOutlined />
    },
    {
      key: '4',
      type: 'item',
      label: 'Đăng xuất',
      icon: <LogoutOutlined />,
      onClick: () => {
        logout();
      }
    }
  ];

  return (
    <div>
      <Header className='breadcumbs-layout-header'>
        <div className='heading'>
          <Helmet>
            <title>{lastestLabel}</title>
            <meta name='description' content={lastestLabel} />
          </Helmet>
          <Breadcrumb
            className='header-breadcumbs'
            separator={<CaretRightOutlined style={{ fontSize: '14px' }} />}
            items={labels.map((item) => ({ title: item, key: item }))}
          />
        </div>

        <div className='flex items-center gap-5'>
          <Button icon={<BellOutlined style={{ fontSize: '18px' }} />} style={{ border: 'none' }} />
          <Button
            icon={<SettingOutlined style={{ fontSize: '18px' }} />}
            style={{ border: 'none' }}
            onClick={() => navigate('/cau-hinh')}
          />
          <Dropdown
            menu={{ items }}
            trigger={['click']}
            placement='bottomRight'
            arrow
            className='cursor-pointer leading-4'
          >
            <Avatar icon={<UserOutlined style={{ fontSize: '18px' }} />} />
          </Dropdown>
        </div>
      </Header>
      <ModalChangePassword
        open={openChangePassword}
        onClose={() => {
          setOpenChangePassword(false);
        }}
      />
    </div>
  );
};

export default Breadcumbs;
