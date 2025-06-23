// Service upload và xóa ảnh trên MinIO
import { minioHttp } from '@/service';

export const uploadImage = (params: FormData) => {
  return minioHttp.formData<Service.Response<string>>({
    url: `/v1/file/policy`,
    data: params
  });
};

export const deleteImage = (filePath: string) => {
  return minioHttp.delete<Service.Response<string>>({
    url: `/v1/file?filePath=${filePath}`
  });
};
