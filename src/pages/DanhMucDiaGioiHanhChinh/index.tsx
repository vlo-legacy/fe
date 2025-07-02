import { useState } from 'react';
import { DownOutlined, InfoCircleOutlined, PlusOutlined, RightOutlined } from '@ant-design/icons';
import { Badge, Pagination, Spin, Tooltip, Typography, notification } from 'antd';
import AdministrativeUnitSearchBar from './components/AdministrativeUnitSearchBar';
import ModalDiaGioiHanhChinh from './components/ModalDiaGioiHanhChinh';
import WardsSearchResult from './components/WardsSearchResult';
import { useAdministrativeUnitSearch } from './hooks/useAdministrativeUnitSearch';
import { Button, Container, TableAction } from '@/components/Atoms';
import { ActionEnums } from '@/constants/enums';
import { useAsyncEffect } from '@/hooks';
import { QuanLyDiaGioiHanhChinhApi } from '@/service/API';

const fetchProvinces = async () => {
  const res = await QuanLyDiaGioiHanhChinhApi.getListProvince({ page: 0, size: 100 });
  return res.data.content;
};

const fetchWardsByProvince = async (provinceCode: string) => {
  const res = await QuanLyDiaGioiHanhChinhApi.getListWardByProvinceCode({ page: 0, size: 200 }, provinceCode);
  return res.data.content;
};

const deleteProvince = async (id: string, onSuccess: () => void) => {
  try {
    const res = await QuanLyDiaGioiHanhChinhApi.deleteProvinceById(id);
    if (res) {
      notification.success({ message: 'Xóa thành công' });
      onSuccess();
    }
  } catch (error) {
    //
  }
};

const deleteWard = async (id: string, onSuccess: () => void) => {
  try {
    const res = await QuanLyDiaGioiHanhChinhApi.deleteWardById(id);
    if (res) {
      notification.success({ message: 'Xóa thành công' });
      onSuccess();
    }
  } catch (error) {
    //
  }
};

const DanhMucDiaGioiHanhChinh = () => {
  const [provinces, setProvinces] = useState<QuanLyDiaGioiHanhChinhApi.ProvinceRes[]>([]);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [wardsByProvince, setWardsByProvince] = useState<Record<string, QuanLyDiaGioiHanhChinhApi.WardRes[]>>({});
  const [loadingWards, setLoadingWards] = useState<Record<string, boolean>>({});
  const [loadingProvinces, setLoadingProvinces] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [dataEditing, setDataEditing] = useState<
    QuanLyDiaGioiHanhChinhApi.ProvinceRes | QuanLyDiaGioiHanhChinhApi.WardRes
  >();
  const [action, setAction] = useState<ActionEnums>(ActionEnums.Add);

  // Sử dụng custom hook cho toàn bộ logic tìm kiếm
  const {
    searchText,
    setSearchText,
    searchLevel,
    setSearchLevel,
    filteredProvinces,
    filteredWardsByProvince,
    searchingWards,
    loadingSearchWards,
    searchPage: searchPageFromHook,
    searchPageSize: searchPageSizeFromHook,
    searchTotal: searchTotalFromHook,
    setSearchPage,
    setSearchPageSize
  } = useAdministrativeUnitSearch(provinces, wardsByProvince);

  useAsyncEffect(async () => {
    await loadProvinces();
  }, []);

  const handleExpand = async (province: QuanLyDiaGioiHanhChinhApi.ProvinceRes) => {
    setExpanded((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(province.code)) {
        newSet.delete(province.code);
      } else {
        newSet.add(province.code);
      }
      return newSet;
    });

    // Nếu chưa có dữ liệu thì fetch
    if (!wardsByProvince[province.code]) {
      await loadWards(province.code);
    }
  };

  const loadProvinces = async () => {
    try {
      setLoadingProvinces(true);
      const data = await fetchProvinces();
      setProvinces(data);
    } catch (error) {
      //
    } finally {
      setLoadingProvinces(false);
    }
  };

  const loadWards = async (provinceCode: string) => {
    try {
      setLoadingWards((prev) => ({ ...prev, [provinceCode]: true }));
      const wards = await fetchWardsByProvince(provinceCode);
      setWardsByProvince((prev) => ({ ...prev, [provinceCode]: wards }));
    } catch (error) {
      //
    } finally {
      setLoadingWards((prev) => ({ ...prev, [provinceCode]: false }));
    }
  };

  const getStatusColor = (status: string) => (status === 'ACTIVE' ? 'green' : 'red');

  const handleOpenDialog = () => {
    setOpenDialog(true);
    setAction(ActionEnums.Add);
  };

  const handleCloseDialog = (isReload?: boolean, provinceCode?: string) => {
    setOpenDialog(false);
    setDataEditing(undefined);

    if (isReload) {
      if (provinceCode) {
        loadWards(provinceCode);
      } else {
        loadProvinces();
      }
    }
  };

  return (
    <Container>
      <div className='flex flex-col h-full'>
        <div className='flex items-center justify-between mb-4 p-5'>
          <div className='flex flex-col'>
            <Typography.Text className='text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100'>
              Quản lý địa giới hành chính
            </Typography.Text>
            <Typography.Text className='text-gray-500'>
              Quản lý thông tin các địa giới hành chính (Tỉnh/Thành phố, Xã/Phường)
            </Typography.Text>
          </div>
          <Button type='primary' icon={<PlusOutlined />} onClick={() => handleOpenDialog()}>
            Thêm đơn vị
          </Button>
        </div>
        <AdministrativeUnitSearchBar
          searchText={searchText}
          setSearchText={setSearchText}
          searchLevel={searchLevel}
          setSearchLevel={setSearchLevel}
        />
        {loadingProvinces ? (
          <div className='flex justify-center py-8'>
            <Spin />
          </div>
        ) : searchLevel === 2 && searchText.trim() ? (
          <>
            <WardsSearchResult
              wards={searchingWards}
              loading={loadingSearchWards}
              provinces={provinces}
              onEdit={(ward) => {
                setDataEditing(ward);
                setAction(ActionEnums.Edit);
                setOpenDialog(true);
              }}
              onDelete={(ward) => {
                deleteWard(ward.id, () => {
                  setSearchText(searchText);
                });
              }}
            />

            <div className='flex justify-end m-4'>
              <Pagination
                className='!mt-0'
                current={searchPageFromHook}
                pageSize={searchPageSizeFromHook}
                total={searchTotalFromHook}
                onChange={setSearchPage}
                onShowSizeChange={(_, size) => setSearchPageSize(size)}
                showSizeChanger
                style={{ marginTop: 16, textAlign: 'right' }}
              />
            </div>
          </>
        ) : (
          <div className='flex-1 overflow-auto space-y-2 px-10 pb-3'>
            {filteredProvinces.map((province) => (
              <div
                key={province.id}
                className='px-4'
                style={{ borderColor: '#E0E0E0', borderWidth: '1px', borderStyle: 'solid', borderRadius: '10px' }}
              >
                <div className='flex items-center justify-between px-4 py-2 cursor-pointer'>
                  <div className='flex items-center gap-3 flex-1' onClick={() => handleExpand(province)}>
                    <div>{expanded.has(province.code) ? <DownOutlined /> : <RightOutlined />}</div>
                    <div>
                      <div className='font-medium'>{province.name}</div>
                      <div className='text-sm text-gray-500'>Mã: {province.code}</div>
                    </div>
                  </div>
                  <div className='flex items-center gap-2'>
                    <Badge
                      color={getStatusColor(province.status)}
                      text={province.status === 'ACTIVE' ? 'Hoạt động' : 'Không hoạt động'}
                    />
                    <TableAction
                      onEdit={() => {
                        setDataEditing(province);
                        setAction(ActionEnums.Edit);
                        setOpenDialog(true);
                      }}
                      onDelete={() => {
                        deleteProvince(province.id, () => {
                          loadProvinces();
                        });
                      }}
                    />
                  </div>
                </div>
                {expanded.has(province.code) && (
                  <div className='border-gray-200' style={{ borderTop: '1px solid #E0E0E0' }}>
                    {loadingWards[province.code] ? (
                      <div className='p-4 pl-12'>
                        <Spin size='small' /> Đang tải phường/xã...
                      </div>
                    ) : (
                      <>
                        {(filteredWardsByProvince[province.code] || []).map((ward) => (
                          <div
                            key={ward.id}
                            style={{ borderBottom: '1px solid #E0E0E0' }}
                            className='flex items-center justify-between px-4 py-2 pl-10 ml-8 hover:bg-gray-50'
                          >
                            <div>
                              <div className='font-medium'>
                                {ward.name}
                                {ward.note && (
                                  <Tooltip title={ward.note} placement='top' className='ml-2'>
                                    <InfoCircleOutlined className='w-3 h-3 text-blue-500 cursor-help flex-shrink-0' />
                                  </Tooltip>
                                )}
                              </div>
                              <div className='text-sm text-gray-500'>Mã: {ward.code}</div>
                            </div>
                            <div className='flex items-center gap-2'>
                              <Badge
                                color={getStatusColor(ward.status)}
                                text={ward.status === 'ACTIVE' ? 'Hoạt động' : 'Không hoạt động'}
                              />
                              <TableAction
                                onEdit={() => {
                                  setDataEditing(ward);
                                  setAction(ActionEnums.Edit);
                                  setOpenDialog(true);
                                }}
                                onDelete={() => {
                                  deleteWard(ward.id, () => {
                                    setSearchText(searchText);
                                  });
                                }}
                              />
                            </div>
                          </div>
                        ))}
                        {(filteredWardsByProvince[province.code] || []).length === 0 && (
                          <div className='p-4 pl-12 text-gray-500 text-sm'>Chưa có quận/huyện nào</div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <ModalDiaGioiHanhChinh
          action={action}
          visible={openDialog}
          handleClose={handleCloseDialog}
          dataEditing={dataEditing}
          provinces={provinces}
        />
      </div>
    </Container>
  );
};

export default DanhMucDiaGioiHanhChinh;
