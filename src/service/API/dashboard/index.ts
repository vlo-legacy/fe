import { ListHoSoDetail, SpamStats, SpamStatsResponse, UserStats } from './types';
import { spamEvaluatorHttp, userHttp, webHttp } from '@/service';

export type { ListHoSoDetail, UserStats, SpamStats, SpamStatsResponse };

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

export const getSpamStats = () => {
  return spamEvaluatorHttp.get<Service.Response<SpamStatsResponse>>({
    url: '/v1/cms/phone-reports/statistics'
  });
};
