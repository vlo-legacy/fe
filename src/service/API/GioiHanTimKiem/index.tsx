import { SearchLimit } from './type';
import { SearchLimitTypeEnums } from '@/constants/enums';
import { searchHttp } from '@/service';

export type { SearchLimit };

export const getListGioiHanTimKiem = () => {
  return searchHttp.get<Service.Response<SearchLimit[]>>({
    url: '/v1/cms/search-limits'
  });
};

export const updateGioiHanTimKiem = (typeSearch: SearchLimitTypeEnums, maxPerDay: number) => {
  return searchHttp.put<SearchLimit>({
    url: `/v1/cms/search-limits/${typeSearch}`,
    data: {
      max_per_day: maxPerDay
    }
  });
};
