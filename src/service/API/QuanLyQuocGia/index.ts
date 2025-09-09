import { Country, CountryParams } from './type';
import { contactsHttp } from '@/service';

export type { Country, CountryParams };

export const getCountries = (params: CountryParams) => {
  return contactsHttp.get<Service.PageResponse<Country>>({
    url: `/v1/countries/list`,
    params
  });
};

export const postCountry = (formData: FormData) => {
  return contactsHttp.formData<Service.Response<Country>>({
    url: `/v1/countries`,
    data: formData
  });
};

export const putCountry = (id: string, formData: FormData) => {
  return contactsHttp.formData<Service.Response<Country>>({
    url: `/v1/countries/${id}`,
    data: formData,
    method: 'PUT'
  });
};

export const deleteCountry = (id: string) => {
  return contactsHttp.delete<Service.Response<string>>({
    url: `/v1/countries/${id}`
  });
};

export const patchCountry = (id: string) => {
  return contactsHttp.patch<Service.Response<Country>>({
    url: `/v1/countries/${id}`
  });
};
