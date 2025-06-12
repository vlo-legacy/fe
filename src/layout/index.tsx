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
import { useAppDispatch } from '@/hooks';
import useAccountLogin from '@/hooks/useAccountLogin';
import useTheme from '@/hooks/useTheme';
import NotFound from '@/pages/404';
import LoginForm from '@/pages/Login';
import ForgotPassword from '@/pages/Login/ForgotPassword';
import { bottomMenu } from '@/routes';
import { setUserConfig } from '@/store/slices/auth';

const contextPath = import.meta.env.VITE_CONTEXT_PATH || '/';
// Định nghĩa kiểu dữ liệu cho tham số children là ReactNode
const { Content } = Layout;
const PageLayout = () => {
  const dispatch = useAppDispatch();
  const sideBarRef = useRef<SideBarRef>(null);
  const headerRef = useRef<HeaderRef>(null);
  const user = useAccountLogin();
  const navigate = useNavigate();
  const { theme, selectTheme } = useTheme();
  const activeMenu = localStorage.getItem('activeMenu') || '';
  useEffect(() => {
    dispatch(
      setUserConfig({
        config: {
          ...user.config,
          menuUser: user.config?.menuSidebar[activeMenu] || []
        }
      })
    );
  }, [activeMenu, user.config?.menuSidebar]);

  // Điều hướng đến trang hiện tại khi F5
  useEffect(() => {
    navigate(window.location.pathname);
  }, [navigate]);
  const mainMenu = useMemo(() => {
    return user.currentMenu || user.config?.menuSidebar[activeMenu];
  }, [user.currentNhomQuyen, user.currentMenu, activeMenu, user.config?.menuSidebar]);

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

      <Route
        element={
          <PrivateRoute>
            <PageLayout />
          </PrivateRoute>
        }
      >
        {routes.map((prop: MenuItem, key: number) => {
          return (
            <Route
              path={`${prop.key}`}
              key={key}
              errorElement={<NotFound />}
              element={
                prop.component && (
                  <Suspense fallback={<LoadComponentFallback />}>{createElement(prop.component)}</Suspense>
                )
              }
            ></Route>
          );
        })}
      </Route>

      <Route path='*' element={<NotFound notFound />} />
    </Route>
  );

const AuthLayout: React.FC = () => {
  //TODO: logic dynamic router here
  const user = useAccountLogin();
  const router = useMemo(() => {
    return createBrowserRouter(switchRoutes([...user.currentMenu, ...bottomMenu]), {
      basename: `${contextPath}`
    });
  }, [user.currentMenu, bottomMenu, contextPath]);
  return <RouterProvider router={router} />;
};

export default AuthLayout;
