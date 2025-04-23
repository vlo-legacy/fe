import { configPublicURL } from "@/service";

export const duong = {
  id: 2,
  dai: 200,
  rong: 20,
  khoang_cach: 0
};

export const vach_ke_duong = {
  khoang_cach: 20,
  dai: 20,
  rong: 3,
  mau_vk: 'yellow'
};

export const vach_di_bo = [
  {
    id: 2,
    dai_vs: 250, // cm
    rong_vs: 40, // cm
    mau_vs: '#ffffff',
    khoang_cach_vs: 60, // cm
    khoang_cach_mep_duong: 0,
    khoang_cach_km0: 10,
    so_vach_son: 15,
    full: true
  },
  {
    id: 3,
    dai_vs: 250, // cm
    rong_vs: 40, // cm
    mau_vs: '#ffffff',
    khoang_cach_vs: 60, // cm
    khoang_cach_mep_duong: 0,
    khoang_cach_km0: 600,
    full: true
  }
];
export const vach_giam_toc = [
  {
    id: 4,
    rong_vs: 10, // cm
    mau_vs: '#edb649',
    khoang_cach_vs: 20, // cm
    khoang_cach_mep_duong: 0,
    khoang_cach_km0: 300,
    so_vach_son: 5,
    vi_tri: 3,
    full: false
  },
  {
    id: 5,
    rong_vs: 10, // cm
    mau_vs: '#edb649',
    khoang_cach_vs: 20, // cm
    khoang_cach_mep_duong: 0,
    khoang_cach_km0: 330,
    so_vach_son: 5,
    vi_tri: 3,
    full: false
  },
  {
    id: 6,
    rong_vs: 10, // cm
    mau_vs: '#edb649',
    khoang_cach_vs: 20, // cm
    khoang_cach_mep_duong: 0,
    khoang_cach_km0: 570,
    so_vach_son: 5,
    vi_tri: 1,
    full: false
  },
  {
    id: 7,
    rong_vs: 10, // cm
    mau_vs: '#edb649',
    khoang_cach_vs: 20, // cm
    khoang_cach_mep_duong: 0,
    khoang_cach_km0: 640,
    so_vach_son: 5,
    vi_tri: 3,
    full: false
  },
  {
    id: 8,
    rong_vs: 10, // cm
    mau_vs: '#edb649',
    khoang_cach_vs: 20, // cm
    khoang_cach_mep_duong: 0,
    khoang_cach_km0: 800,
    so_vach_son: 8,
    vi_tri: 1,
    full: true
  },
];
export const vach_dung_xe = [
  {
    rong_vs: 30, 
    mau_vs: "white",
    khoang_cach_km0: 40,
    vi_tri: 3,
  },
];

export const bien_bao = [
  {
    id: 1,
    url: `${configPublicURL}/bien-bao/P_103a.jpg`,
    height: 30,
    width: 30,
    khoang_cach_km0: 10,
    khoang_cach_mep_duong: 0,
    vi_tri: 1, // 1 phải (dưới), 2 giữa, 3 trái (trên).
  },
  {
    id: 2,
    url: `${configPublicURL}/bien-bao/W_207b.jpg`,
    height: 30,
    width: 30,
    khoang_cach_km0: 290,
    khoang_cach_mep_duong: 0,
    vi_tri: 3, // 1 phải (dưới), 2 giữa, 3 trái (trên).
  },
  {
    id: 2,
    url: `${configPublicURL}/bien-bao/W_207b.jpg`,
    height: 30,
    width: 30,
    khoang_cach_km0: 1290,
    khoang_cach_mep_duong: 0,
    vi_tri: 3, // 1 phải (dưới), 2 giữa, 3 trái (trên).
  },
  {
    id: 3,
    url: `${configPublicURL}/bien-bao/P_102.jpg`,
    height: 30,
    width: 30,
    khoang_cach_km0: 1950,
    khoang_cach_mep_duong: 0,
    vi_tri: 3, // 1 phải (dưới), 2 giữa, 3 trái (trên).
  },
  {
    id: 4,
    url: `${configPublicURL}bien-bao/P_102.jpg`,
    height: 30,
    width: 30,
    khoang_cach_km0: 720,
    khoang_cach_mep_duong: 0,
    vi_tri: 1, // 1 phải (dưới), 2 giữa, 3 trái (trên).
  }
];
export const loi_re = [
  {
    khoang_cach_km0: 680,
    vi_tri: 1, 
    rong_loi_re: 40,
    chieu_dai: 40,
    mau: "#848484"
  },
  {
    khoang_cach_km0: 250,
    vi_tri: 3, 
    rong_loi_re: 30,
    chieu_dai: 20,
    mau: "#848484"
  },
  {
    khoang_cach_km0: 1250,
    vi_tri: 3, 
    rong_loi_re: 30,
    chieu_dai: 20,
    mau: "#848484"
  },
];
export const ho_ga_tn = [
  {
    khoang_cach_km0: 680,
    vi_tri: 1, 
    khoang_cach_mep_duong: 10,
  },
  {
    khoang_cach_km0: 180,
    vi_tri: 1, 
    khoang_cach_mep_duong: 0,
  },
  {
    khoang_cach_km0: 550,
    vi_tri: 3, 
    khoang_cach_mep_duong: 0,
  },
  {
    khoang_cach_km0: 1550,
    vi_tri: 3, 
    khoang_cach_mep_duong: 20,
  },
  {
    khoang_cach_km0: 1950,
    vi_tri: 1, 
    khoang_cach_mep_duong: 10,
  },
];
