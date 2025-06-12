import { Navigate } from 'react-router-dom';
import { getAuthenticator } from './utilities/localStorage';

export const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthen = getAuthenticator();
  return isAuthen ? <Navigate to='/trang-chu' replace /> : children;
};
