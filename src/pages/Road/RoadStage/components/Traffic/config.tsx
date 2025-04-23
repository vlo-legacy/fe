export const optionLaneRoadType: any = [
  { value: '1', label: 'Đường 1 chiều' },
  { value: '2', label: 'Đường 2 chiều' },
  { value: '3', label: 'Đường đôi' }
];

export const optionRestrictedRoadType = [
  { value: 1, label: 'Cấm xe tải' },
  { value: 2, label: 'Cấm ô tô' },
  { value: 3, label: 'Hạn chế tốc độ 60km/h' },
  { value: 4, label: 'Cấm dừng xe và đỗ xe' },
  { value: 5, label: 'Cấm xe tải xe khách' },
  { value: 6, label: 'Cấm đỗ xe' },
  { value: 7, label: 'Cấm xe ô tô khách và xe ô tô tải' },
  { value: 8, label: 'Cấm xe tải khách, taxi, xe hợp đồng' },
  { value: 9, label: 'Cấm xe thô sơ, xe thồ, xe đạp điện' },
  { value: 10, label: 'Hạn chế tốc độ 50km/h' },
  { value: 11, label: 'Hạn chế tốc độ 40km/h' },
  { value: 12, label: 'Hạn chế tốc độ' },
  { value: 13, label: 'Cấm xe kéo rơ moóc' },
  { value: 14, label: 'Cấm sử dụng còi' },
  { value: 15, label: 'Cấm vượt' }
];

export const optionLaneTypes = [
  { value: 1, label: "Làn ô tô" },
  { value: 2, label: "Làn hỗn hợp: xe máy, xe ô tô" },
  { value: 3, label: "Làn xe máy và xe thô sơ" },
  { value: 4, label: "Xe bus" },
  { value: 5, label: "Làn hỗn hợp có xe bus: xe ô tô, xe bus, xe máy" },
  { value: 6, label: "Làn đường dành cho xe thô sơ" },
  { value: 7, label: "Làn đỗ xe" },
  { value: 8, label: "Làn hỗn hợp" },
  { value: 9, label: "Làn đi bộ" },
  { value: 10, label: "Làn dừng khẩn cấp" },
  { value: 11, label: "Làn xe máy" },
  { value: 12, label: "Làn dành riêng xe buýt nhanh BRT" },
  { value: 13, label: "Làn đường dành cho xe thô sơ" }
];


export const optionDirectionRoadType = [
  { value: 1, label: 'Hướng trái' },
  { value: 2, label: 'Hướng phải' },
  { value: 3, label: 'Hai chiều' }
];

export const optionDirectionLaneType = [
  { value: 1, label: 'Trái' },
  { value: 2, label: 'Phải' },
  { value: 3, label: 'Tim' }
];

export const upperFirstStr = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
