import React, { Suspense, createElement, useEffect, useMemo, useRef } from 'react';
import { Layout } from 'antd';
import {
  Navigate,
  Outlet,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
  useNavigate
} from 'react-router-dom';
import Breadcumbs from './Breadcumbs';
import { HeaderRef } from './Header/types';
import SiderBar from './SiderBar';
import { MenuItem, SideBarRef } from './SiderBar/types';
import PrivateRoute from '@/PrivateRoute';
import { PublicRoute } from '@/PublicRoute';
import LoadComponentFallback from '@/components/Atoms/LoadComponentFallback';
import { LOCAL_STORAGE } from '@/constants/common';
import { CollapsedStatusEnums } from '@/constants/enums';
import useAccountLogin from '@/hooks/useAccountLogin';
import useTheme from '@/hooks/useTheme';
import NotFound from '@/pages/404';
import LoginForm from '@/pages/Login';
import ForgotPassword from '@/pages/Login/ForgotPassword';
import { bottomMenu, extraMenu } from '@/routes';
import MFASettings from '@/pages/MFASettings';
import TOTPVerification from '@/pages/TOTPVerification';

const contextPath = import.meta.env.VITE_CONTEXT_PATH || '/';
// Định nghĩa kiểu dữ liệu cho tham số children là ReactNode

// Đệ quy map routes từ MenuConfig
const generateRouteComponents = (items: MenuItem[], parentPath = ''): JSX.Element[] => {
  const routes = items.flatMap((item) => {
    const fullPath = item.key.startsWith('/') ? item.key : `${parentPath}/${item.key}`.replace(/\/+/g, '/');

    if (item.children?.length) {
      return generateRouteComponents(item.children, fullPath);
    }

    return item.component ? (
      <Route
        key={fullPath}
        path={fullPath}
        element={<Suspense fallback={<LoadComponentFallback />}>{createElement(item.component)}</Suspense>}
        errorElement={<NotFound />}
      />
    ) : (
      []
    );
  });

  // Thêm route MFA Settings ẩn (không thuộc menu system)
  const mfaRoute = (
    <Route
      key="/mfa-totp-settings"
      path="/mfa-totp-settings"
      element={
        <Suspense fallback={<LoadComponentFallback />}>
          <MFASettings />
        </Suspense>
      }
      errorElement={<NotFound />}
    />
  );

  return [...routes, mfaRoute];
};

const { Content } = Layout;

const FallbackRouter = () => {
  return createRoutesFromElements(
    <Route>
      <Route
        index
        path={'/login'}
        element={
          <PublicRoute>
            <Suspense fallback={<LoadComponentFallback />}>
              <LoginForm />
            </Suspense>
          </PublicRoute>
        }
        errorElement={<NotFound />}
      />

      {/* TOTP Verification - NOT wrapped in PublicRoute */}
      <Route
        path='/totp-verification'
        element={
          <Suspense fallback={<LoadComponentFallback />}>
            <TOTPVerification />
          </Suspense>
        }
        errorElement={<NotFound />}
      />

      <Route
        path='/'
        element={
          <PublicRoute>
            <Navigate to='/login' replace />
          </PublicRoute>
        }
      />

      <Route
        path='/forgotpw'
        element={
          <PublicRoute>
            <Suspense fallback={<LoadComponentFallback />}>
              <ForgotPassword />
            </Suspense>
          </PublicRoute>
        }
        errorElement={<NotFound />}
      />

      <Route path='*' element={<NotFound />} />
    </Route>
  );
};

const PageLayout = () => {
  const sideBarRef = useRef<SideBarRef>(null);
  const headerRef = useRef<HeaderRef>(null);
  const user = useAccountLogin();
  const navigate = useNavigate();
  const { theme, selectTheme } = useTheme();
  // Điều hướng đến trang hiện tại khi F5
  useEffect(() => {
    navigate(window.location.pathname);
  }, [navigate]);

  const mainMenu = useMemo(() => {
    return user.currentMenu;
  }, []);

  useEffect(() => {
    const localStorageCollapseValue = localStorage.getItem(LOCAL_STORAGE.COLLAPSED_MENU);
    const convertedCollapseValueToBool = Boolean(localStorageCollapseValue && JSON.parse(localStorageCollapseValue));
    handleChangeCollapse(convertedCollapseValueToBool);
  }, []);

  function handleChangeCollapse(newState: boolean) {
    sideBarRef.current?.updateCollapse(newState);
    headerRef.current?.updateCollapse(newState);

    const newLocalStorageCollapseValue = (
      newState ? CollapsedStatusEnums.Collapsed : CollapsedStatusEnums.Expanded
    ).toString();
    localStorage.setItem(LOCAL_STORAGE.COLLAPSED_MENU, newLocalStorageCollapseValue);
  }

  return (
    <>
      <Layout style={{ height: '100vh' }}>
        <Layout>
          <SiderBar ref={sideBarRef} mainMenu={mainMenu} bottomMenu={bottomMenu} />
          <Layout>
            <Breadcumbs />
            <Content className='m-0 p-0 rounded-none'>
              <Outlet />
            </Content>
          </Layout>
        </Layout>
      </Layout>
    </>
  );
};
const switchRoutes = (routes: MenuItem[]) =>
  createRoutesFromElements(
    <Route>
      <Route
        element={
          <PublicRoute>
            <LoadComponentFallback />
          </PublicRoute>
        }
      />

      <Route
        element={
          <PrivateRoute>
            <PageLayout />
          </PrivateRoute>
        }
      >
        {generateRouteComponents(routes)}
      </Route>
    </Route>
  );

const AuthLayout: React.FC = () => {
  //TODO: logic dynamic router here
  const user = useAccountLogin();
  const router = useMemo(() => {
    if (!user.currentMenu?.length) {
      return null;
    }

    return createBrowserRouter(switchRoutes([...user.currentMenu, ...bottomMenu, ...extraMenu]), {
      basename: `${contextPath}`
    });
  }, [user.currentMenu, bottomMenu, contextPath]);

  if (!router) {
    return (
      <RouterProvider
        key='fallback-router'
        router={createBrowserRouter(FallbackRouter(), {
          basename: `${contextPath}`
        })}
      />
    );
  }

  return <RouterProvider key='main-router' router={router} />;
};

export default AuthLayout;
