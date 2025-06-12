import { Country, CountryParams } from './type';
import { cmsHttp } from '@/service';

export type { Country, CountryParams };

export const getCountries = (params: CountryParams) => {
  return cmsHttp.get<Service.PageResponse<Country>>({
    url: `/v1/countries`,
    params
  });
};

export const postCountry = (data: Country) => {
  return cmsHttp.post<Service.Response<Country>>({
    url: `/v1/countries`,
    data
  });
};

export const putCountry = (data: Country, id: string) => {
  return cmsHttp.put<Service.Response<Country>>({
    url: `/v1/countries/${id}`,
    data
  });
};

export const deleteCountry = (id: string) => {
  return cmsHttp.delete<Service.Response<string>>({
    url: `/v1/countries/${id}`
  });
};

export const patchCountry = (id: string) => {
  return cmsHttp.patch<Service.Response<Country>>({
    url: `/v1/countries/${id}`
  });
};
