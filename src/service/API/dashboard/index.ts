import { ListHoSoDetail, UserStats } from './types';
import { userHttp, webHttp } from '@/service';

export type { ListHoSoDetail, UserStats };

export const getListHoSo = ({ page = 1, size = 99, ...rest }: Param.SearchListQueryParams) => {
  return webHttp.get<Service.PageResponse<ListHoSoDetail>>({
    url: '/canh-bao/ho-so',
    params: { page, size, ...rest }
  });
};

export const getUserStats = () => {
  return userHttp.get<Service.Response<UserStats>>({
    url: '/v1/users/stats'
  });
};
