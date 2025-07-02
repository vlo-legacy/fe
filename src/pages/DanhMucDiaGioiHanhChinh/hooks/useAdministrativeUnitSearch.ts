import { useEffect, useState } from 'react';
import { QuanLyDiaGioiHanhChinhApi } from '@/service/API';

export function useAdministrativeUnitSearch(
  provinces: QuanLyDiaGioiHanhChinhApi.ProvinceRes[],
  wardsByProvince: Record<string, QuanLyDiaGioiHanhChinhApi.WardRes[]>
) {
  const [searchText, setSearchText] = useState<string>('');
  const [searchLevel, setSearchLevel] = useState<1 | 2>(1);
  const [searchingWards, setSearchingWards] = useState<QuanLyDiaGioiHanhChinhApi.WardRes[]>([]);
  const [loadingSearchWards, setLoadingSearchWards] = useState<boolean>(false);
  const [searchPage, setSearchPage] = useState<number>(1);
  const [searchPageSize, setSearchPageSize] = useState<number>(20);
  const [searchTotal, setSearchTotal] = useState<number>(0);

  // Filter logic
  const filterBySearch = (item: { name: string; code: string }) =>
    item.name.toLowerCase().includes(searchText.toLowerCase()) ||
    item.code.toLowerCase().includes(searchText.toLowerCase());

  // Khi searchLevel === 1, chỉ filter tỉnh/thành, không filter xã/phường
  const filteredProvinces = provinces.filter((p) => searchLevel === 1 && filterBySearch(p));

  // Khi searchLevel === 1, giữ nguyên toàn bộ xã/phường của từng tỉnh/thành
  const filteredWardsByProvince: Record<string, QuanLyDiaGioiHanhChinhApi.WardRes[]> = {};
  Object.keys(wardsByProvince).forEach((provinceCode) => {
    filteredWardsByProvince[provinceCode] = wardsByProvince[provinceCode];
  });

  // API search xã/phường
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (searchLevel === 2 && searchText.trim()) {
      setLoadingSearchWards(true);
      timeout = setTimeout(async () => {
        try {
          const res = await QuanLyDiaGioiHanhChinhApi.searchWardsByKeyword({
            keyword: searchText.trim(),
            page: searchPage - 1,
            size: searchPageSize
          });
          setSearchingWards(res.data.content);
          setSearchTotal(res.data.total || 0);
        } catch (e) {
          setSearchingWards([]);
          setSearchTotal(0);
        } finally {
          setLoadingSearchWards(false);
        }
      }, 1000);
    } else {
      setSearchingWards([]);
      setSearchTotal(0);
    }
    return () => clearTimeout(timeout);
  }, [searchLevel, searchText, searchPage, searchPageSize, wardsByProvince, provinces]);

  // Reset page về 1 khi searchText hoặc searchLevel thay đổi
  useEffect(() => {
    setSearchPage(1);
  }, [searchText, searchLevel]);

  return {
    searchText,
    setSearchText,
    searchLevel,
    setSearchLevel,
    filteredProvinces,
    filteredWardsByProvince,
    searchingWards,
    loadingSearchWards,
    searchPage,
    setSearchPage,
    searchPageSize,
    setSearchPageSize,
    searchTotal
  };
}
