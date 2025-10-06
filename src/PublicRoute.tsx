import { Navigate } from 'react-router-dom';
import { getAuthenticator } from './utilities/localStorage';
import { useLocation } from 'react-router-dom';

export const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthen = getAuthenticator();
  const location = useLocation();
  
  // Allow TOTP verification page even when authenticated (user has AAL1 but needs AAL2)
  if (location.pathname === '/totp-verification') {
    return <>{children}</>;
  }
  return isAuthen ? <Navigate to='/trang-chu' replace /> : <>{children}</>;
};
