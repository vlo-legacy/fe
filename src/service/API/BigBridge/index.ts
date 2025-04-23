import { BigBridge } from './types';
import { categoryHttp } from '@/service';

export const getListBigBridge = (params: { page: number; size: number }) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: '/v1/structure/big-bridge/search',
    params: params
  });
};

export const getDetailBigBridge = (id: number) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/structure/big-bridge/detail/${id}`
  });
};
export const createBigBridge = (body: any) => {
  return categoryHttp.post<Service.PageResponse<BigBridge>>({
    url: '/v1/structure/big-bridge',
    data: body
  });
};
export const updateBigBridge = (body: any) => {
  return categoryHttp.put<Service.PageResponse<BigBridge>>({
    url: `/v1/structure/big-bridge/${body.id}`,
    data: body
  });
};
export const deleteBigBridge = (id: string) => {
  return categoryHttp.delete<Service.PageResponse<BigBridge>>({
    url: `/v1/structure/big-bridge/${id}`
  });
};

export const exportExcel = ({ ...rest }) => {
  return categoryHttp.downloadFile(
    { url: '/v1/structure/big-bridge/export', params: { ...rest } },
    { saveAs: true, noMessage: true }
  );
};

export const getTypeBridge = () => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/category/big-bridge-type`,
    params: {
      page: 0,
      size: 100
    }
  });
};

export const getListPillarBridge = (id: number) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${id}/bridge-pillar`
  });
};

export const createPillarBridge = (body: any) => {
  return categoryHttp.post<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${body.bigBridgeId}/bridge-pillar`,
    data: body
  });
};

export const updatePillarBridge = (body: any) => {
  return categoryHttp.put<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${body.bigBridgeId}/bridge-pillar/${body.id}`,
    data: body
  });
};

export const getDetailPillarBridge = (id: number, bigBridgeId: number) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${bigBridgeId}/bridge-pillar/${id}`
  });
};

export const deletePillarBridge = (id: string, bigBridgeId: number) => {
  return categoryHttp.delete<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${bigBridgeId}/bridge-pillar/${id}`
  });
};

export const getListBearingBridge = (id: number) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${id}/bridge-bearing`
  });
};

export const createBearingBridge = (body: any) => {
  return categoryHttp.post<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${body.bigBridgeId}/bridge-bearing`,
    data: body
  });
};

export const updateBearingBridge = (body: any) => {
  return categoryHttp.put<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${body.bigBridgeId}/bridge-bearing/${body.id}`,
    data: body
  });
};

export const getDetailBearingBridge = (id: number, bigBridgeId: number) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${bigBridgeId}/bridge-bearing/${id}`
  });
};

export const deleteBearingBridge = (id: string, bigBridgeId: number) => {
  return categoryHttp.delete<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${bigBridgeId}/bridge-bearing/${id}`
  });
};

export const getListAbutmentBridge = (id: number) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${id}/bridge-abutment`
  });
};

export const createAbutmentBridge = (body: any) => {
  return categoryHttp.post<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${body.bigBridgeId}/bridge-abutment`,
    data: body
  });
};

export const updateAbutmentBridge = (body: any) => {
  return categoryHttp.put<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${body.bigBridgeId}/bridge-abutment/${body.id}`,
    data: body
  });
};

export const getDetailAbutmentBridge = (id: number, bigBridgeId: number) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${bigBridgeId}/bridge-abutment/${id}`
  });
};

export const deleteAbutmentBridge = (id: string, bigBridgeId: number) => {
  return categoryHttp.delete<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${bigBridgeId}/bridge-abutment/${id}`
  });
};

export const getListSpanBridge = (id: number) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${id}/bridge-span`
  });
};

export const createSpanBridge = (body: any) => {
  return categoryHttp.post<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${body.bigBridgeId}/bridge-span`,
    data: body
  });
};

export const updateSpanBridge = (body: any) => {
  return categoryHttp.put<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${body.bigBridgeId}/bridge-span/${body.id}`,
    data: body
  });
};

export const getDetailSpanBridge = (id: number, bigBridgeId: number) => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${bigBridgeId}/bridge-span/${id}`
  });
};

export const deleteSpanBridge = (id: string, bigBridgeId: number) => {
  return categoryHttp.delete<Service.PageResponse<BigBridge>>({
    url: `/v1/big-bridge/${bigBridgeId}/bridge-span/${id}`
  });
};

export const getFoundationStructure = () => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/category/foundation-structure`,
    params: {
      page: 0,
      size: 10000
    }
  });
};

export const getBodyStructure = () => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/category/body-structure`,
    params: {
      page: 0,
      size: 10000
    }
  });
};

export const getBearingBridge = () => {
  return categoryHttp.get<Service.PageResponse<BigBridge>>({
    url: `/v1/category/cushion-bridge-type`,
    params: {
      page: 0,
      size: 10000
    }
  });
};
