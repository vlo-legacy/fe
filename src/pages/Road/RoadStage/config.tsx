export const typeModal: any = {
  traffic: 'traffic',
  geometric: 'geometric',
  split: 'split',
  mergeRoad: 'mergeRoad',
  fileCompleted: 'fileCompleted',
  legalDocuments: 'legalDocuments',
  viewOnMap: 'viewOnMap',
  roadLane: 'roadLane',
  roadRestricted: 'roadRestricted'
};

export const TITTLE: any = {
  traffic: 'Tổ chức giao thông',
  geometric: 'Yếu tố hình học',
  roadLane: 'Danh sách làn đường',
  roadRestricted: 'Đường cấm',
  split: 'Tách đoạn đường'
};

export const upperFirstStr = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
