/**
 *
 * App.js
 *
 * This component is the skeleton around the actual pages, and should only
 * contain code that should be seen on all pages. (e.g. navigation bar)
 *
 */
import { useEffect } from 'react';
import { Spin } from 'antd';
import { useIdleTimer } from 'react-idle-timer';
import { useAppSelector, useAxiosInterceptor } from './hooks';
import useAuth from './hooks/useAuth';
import { NotificationApi } from './service/API';
import useStaticAlert from './staticAlert';
import { loadingStore } from './store/slices/loading';
import { logout } from './utilities/auth';
import AuthLayout from '@/layout';

export function App() {
  useAxiosInterceptor();
  const { loading } = useAppSelector(loadingStore);

  useIdleTimer({
    timeout: 3600000,
    promptBeforeIdle: 0,
    events: [
      'mousemove',
      'keydown',
      'wheel',
      'DOMMouseScroll',
      'mousewheel',
      'mousedown',
      'touchstart',
      'touchmove',
      'MSPointerDown',
      'MSPointerMove',
      'visibilitychange',
      'focus'
    ],
    onIdle: () => {
      handleLogout();
    }
  });

  const handleLogout = async () => {
    try {
      await NotificationApi.logoutNoti();
    } catch (_) {
      //
    } finally {
      logout();
    }
  };
  const { authLoading, initSessionFlow, createAuthState } = useAuth();

  useStaticAlert();

  useEffect(() => {
    initSessionFlow();
    createAuthState();
  }, []);

  return (
    <>
      <div className='app'>
        <Spin spinning={loading || authLoading} fullscreen style={{ zIndex: 3001 }} size='large' />
        <AuthLayout />
      </div>
    </>
  );
}

App.propTypes = {};

export default App;
