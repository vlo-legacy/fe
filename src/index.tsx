import React from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { library } from '@fortawesome/fontawesome-svg-core';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { App as AntdApp, ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import quarterOfYear from 'dayjs/plugin/quarterOfYear';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App';
import './index.css';
import { apolloClient } from './service/apollo';
import { store } from './store';

library.add(fas);
dayjs.extend(quarterOfYear).locale('vi');

const container = document.getElementById('app') as HTMLElement;
const root = createRoot(container);
const contextPath = import.meta.env.VITE_CONTEXT_PATH || '/';

const MainApp = () => {
  // useEffect(() => {
  //   if (window.location.pathname === '/') {
  //     window.location.replace(contextPath);
  //   }
  // }, [window.location.pathname]);

  return (
    <ApolloProvider client={apolloClient}>
      <App />
    </ApolloProvider>
  );
};

window.addEventListener('vite:preloadError', async (event) => {
  event.preventDefault();
  if (localStorage.getItem('fetchFailed') !== '1') {
    localStorage.setItem('fetchFailed', '1');
    setTimeout(() => {
      window.location.reload();
    }, 200);
  } else {
    if (confirm('Kết nối máy chủ thất bại, vui lòng tải lại trang!')) {
      window.location.reload();
    }
  }
});

root.render(
  // <React.StrictMode>
  <Provider store={store}>
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: '#24A85D',
          colorSuccess: '#52C41A',
          colorWarning: '#FAAD14',
          colorError: '#A9081C',
          colorInfo: '#2F49FF',
          colorLink: '#8A2BE2',
          colorBgLayout: '#E5E5E5',
          borderRadius: 5,
          fontSize: 14,
          fontFamily: 'Roboto, sans-serif',
          controlHeight: 32
        },
        components: {
          Menu: {
            darkItemBg: 'var(--gt-base-color)',
            darkPopupBg: 'var(--gt-base-color)',
            darkSubMenuItemBg: 'var(--gt-base-color)',
            darkItemColor: '#494949',
            darkItemSelectedBg: 'var(--gt-color-selected)',
            darkItemSelectedColor: 'var(--gt-hover-text-color)',
            darkItemHoverColor: 'var(--gt-hover-text-color)',
            darkItemHoverBg: '#E3E8ED',
            iconSize: 20,
            colorIcon: '#000',
            collapsedIconSize: 18
          },
          Layout: {
            siderBg: '#122827',
            motionDurationMid: '500ms'
          },
          Table: {
            headerBg: '#fff',
            rowSelectedBg: 'rgb(219,235,221)',
            rowSelectedHoverBg: 'rgb(219,235,221)',
            headerColor: '#595959',
            headerBorderRadius: 0,
            cellPaddingBlockSM: 4,
            headerSortActiveBg: 'var(--gt-active-sort-bg-color)'
          },
          Input: {
            colorPrimaryHover: '#939393',
            activeBorderColor: '#000'
          },
          Select: {
            colorPrimaryHover: '#939393',
            activeBorderColor: '#000'
          },
          DatePicker: {
            colorPrimaryHover: '#939393',
            activeBorderColor: '#000'
          },
          Button: {
            borderRadius: 4,
            defaultShadow: 'none',
            primaryShadow: 'none',
            dangerShadow: 'none'
          },
          Descriptions: {
            titleMarginBottom: 4
          },
          Progress: {
            defaultColor: 'rgb(27, 82, 79)',
            colorSuccess: 'rgb(0, 164, 126)'
          }
        }
      }}
    >
      <AntdApp>
        <MainApp />
      </AntdApp>
    </ConfigProvider>
  </Provider>
  // </React.StrictMode>
);
