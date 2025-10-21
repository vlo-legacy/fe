import { useEffect, useState } from 'react';
import { useRef } from 'react';
import { DeleteOutlined, DownOutlined, EditOutlined, PlusOutlined, RightOutlined } from '@ant-design/icons';
import { gql } from '@apollo/client';
import { useLazyQuery, useQuery } from '@apollo/client/react';
import { Pagination, Spin, notification } from 'antd';
import AdministrativeUnitSearchBar from './components/AdministrativeUnitSearchBar';
import ModalDiaGioiHanhChinh from './components/ModalDiaGioiHanhChinh';
import WardsSearchResult from './components/WardsSearchResult';
import { useAdministrativeUnitSearch } from './hooks/useAdministrativeUnitSearch';
import { ProvinceResGraphQL, WardResGraphQL } from './type';
import { Button, Container } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import { BUTTON_KEY } from '@/config';
import { ActionEnums } from '@/constants/enums';
import { QuanLyDiaGioiHanhChinhApi } from '@/service/API';

const GET_PROVINCES = gql`
  query GetProvinces($page: Int, $pageSize: Int) {
    provinces(pagination: { page: $page, pageSize: $pageSize }) {
      data {
        name
        code
        status
        note
        createdAt
        updatedAt
      }
    }
  }
`;

const GET_WARDS_BY_PROVINCE_CODE = gql`
  query GetWardsByProvinceCode($provinceCode: String!, $page: Int, $pageSize: Int) {
    wardsByProvinceCode(provinceCode: $provinceCode, pagination: { page: $page, pageSize: $pageSize }) {
      data {
        name
        code
        status
        note
        createdAt
        updatedAt
      }
    }
  }
`;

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
  const {
    data: dataProvinces,
    loading: loadingProvinces,
    error
  } = useQuery<ProvinceResGraphQL>(GET_PROVINCES, {
    variables: { page: 1, pageSize: 100 },
    context: { clientName: 'cmsGraph' }
  });

  const [getWards] = useLazyQuery<WardResGraphQL>(GET_WARDS_BY_PROVINCE_CODE);

  const [provinces, setProvinces] = useState<QuanLyDiaGioiHanhChinhApi.ProvinceRes[]>([]);
  const [expandedProvinceCode, setExpandedProvinceCode] = useState<string | null>(null);
  const [wardsByProvince, setWardsByProvince] = useState<Record<string, QuanLyDiaGioiHanhChinhApi.WardRes[]>>({});
  const [openDialog, setOpenDialog] = useState(false);
  const [dataEditing, setDataEditing] = useState<
    QuanLyDiaGioiHanhChinhApi.ProvinceRes | QuanLyDiaGioiHanhChinhApi.WardRes
  >();
  const [action, setAction] = useState<ActionEnums>(ActionEnums.Add);
  const provinceRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Sử dụng custom hook cho toàn bộ logic tìm kiếm
  const {
    searchText,
    setSearchText,
    searchLevel,
    setSearchLevel,
    filteredProvinces,
    searchingWards,
    loadingSearchWards,
    searchPage: searchPageFromHook,
    searchPageSize: searchPageSizeFromHook,
    searchTotal: searchTotalFromHook,
    setSearchPage,
    setSearchPageSize
  } = useAdministrativeUnitSearch(provinces, wardsByProvince);

  useEffect(() => {
    if (error) {
      notification.error({ message: 'Lỗi khi tải danh sách tỉnh/thành phố' });
    }

    if (dataProvinces) {
      setProvinces(dataProvinces.provinces.data);
    }
  }, [dataProvinces, error]);

  const handleExpand = async (province: QuanLyDiaGioiHanhChinhApi.ProvinceRes) => {
    const isExpanding = expandedProvinceCode !== province.code;
    setExpandedProvinceCode(isExpanding ? province.code : null);
    if (isExpanding && !wardsByProvince[province.code]) {
      await loadWards(province.code);
    }
  };

  const loadWards = async (provinceCode: string) => {
    const res = await getWards({
      variables: { page: 1, pageSize: 100, provinceCode: provinceCode },
      context: { clientName: 'cmsGraph' }
    });

    const wards = res.data?.wardsByProvinceCode.data || [];
    setWardsByProvince((prev) => ({ ...prev, [provinceCode]: wards }));
  };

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
        // loadProvinces();
      }
    }
  };

  return (
    <Container>
      <div className='flex flex-col h-full'>
        <DescriptionHeader
          title='Quản lý địa giới hành chính'
          description='Quản lý thông tin các địa giới hành chính (Tỉnh/Thành phố, Xã/Phường)'
          extra={
            <Button
              type='primary'
              icon={<PlusOutlined />}
              onClick={() => handleOpenDialog()}
              permissionKey={BUTTON_KEY.ADD}
            >
              Thêm đơn vị
            </Button>
          }
        />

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
          <div className='overflow-y-auto py-3'>
            <div className='space-y-2'>
              {filteredProvinces.map((province) => {
                // WardRes không có type, mặc định tất cả là 'phường'
                const wardCount = (wardsByProvince[province.code] || []).length;
                const wardSummary = wardCount ? `${wardCount} phường` : '';
                return (
                  <div
                    key={province.id}
                    ref={(el) => (provinceRefs.current[province.code] = el)}
                    className='border rounded-lg bg-white shadow-sm mx-5'
                    style={{ border: '1px solid #E0E0E0' }}
                  >
                    {/* Parent Unit */}
                    <div
                      className='flex items-center rounded-t-lg justify-between p-3 hover:bg-gray-50 hover:shadow-sm'
                      style={{ borderBottom: expandedProvinceCode === province.code ? '1px solid #E0E0E0' : 'none' }}
                    >
                      <div
                        className='flex items-center gap-3 flex-1 cursor-pointer'
                        onClick={() => {
                          const willExpand = expandedProvinceCode !== province.code;
                          handleExpand(province);
                          if (willExpand) {
                            setTimeout(() => {
                              const ref = provinceRefs.current[province.code];
                              if (ref) {
                                ref.scrollIntoView({ behavior: 'smooth', block: 'start' });
                              }
                            }, 100);
                          }
                        }}
                      >
                        <div className=' flex items-center gap-2'>
                          {expandedProvinceCode === province.code ? (
                            <DownOutlined className='text-gray-500' />
                          ) : (
                            <RightOutlined className='text-gray-500' />
                          )}
                        </div>
                        {/* <BankOutlined className='h-5 w-5 text-gray-700' /> */}
                        <span className='font-medium text-gray-900'>{province.name}</span>
                        <span className='bg-blue-100 text-blue-800 rounded px-2 py-0.5 text-xs font-semibold'>
                          Mã: {province.code}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-semibold flex items-center gap-1 
                            ${province.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                        >
                          <span
                            className={`inline-block w-2 h-2 rounded-full ${province.status === 'ACTIVE' ? 'bg-green-500' : 'bg-red-500'}`}
                          ></span>
                          {province.status === 'ACTIVE' ? 'Hoạt động' : 'Không hoạt động'}
                        </span>
                        {wardSummary && (
                          <span className='bg-gray-200 text-gray-800 rounded px-2 py-0.5 text-xs font-semibold'>
                            {wardSummary}
                          </span>
                        )}
                      </div>
                      <div className='flex items-center gap-2'>
                        <Button
                          type='text'
                          size='small'
                          icon={<EditOutlined />}
                          permissionKey={BUTTON_KEY.EDIT}
                          onClick={() => {
                            setDataEditing(province);
                            setAction(ActionEnums.Edit);
                            setOpenDialog(true);
                          }}
                        />
                        <Button
                          type='text'
                          size='small'
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => {
                            deleteProvince(province.id, () => {
                              // loadProvinces();
                            });
                          }}
                          permissionKey={BUTTON_KEY.DEL}
                        />
                      </div>
                    </div>
                    {/* Children Units */}
                    {expandedProvinceCode === province.code && (
                      <div className='bg-gray-50 max-h-[500px] overflow-y-auto'>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 p-3'>
                          {(wardsByProvince[province.code] || []).map((ward) => (
                            <div
                              key={ward.id}
                              style={{ border: '1px solid #E0E0E0' }}
                              className='flex items-center justify-between p-2 bg-white rounded border hover:shadow-sm hover:bg-gray-50 transition-shadow'
                            >
                              <div className='flex items-center gap-2 flex-1 min-w-0'>
                                <span className='inline-block w-3 h-3 rounded-full bg-green-500 flex-shrink-0' />
                                <div className='flex-1 min-w-0'>
                                  <div className='text-sm font-medium text-gray-900 truncate'>{ward.name}</div>
                                  <div className='text-xs text-gray-500'>Mã: {ward.code}</div>
                                </div>
                              </div>
                              <div className='flex items-center gap-1 ml-2'>
                                <Button
                                  type='text'
                                  size='small'
                                  icon={<EditOutlined />}
                                  permissionKey={BUTTON_KEY.EDIT}
                                  onClick={() => {
                                    setDataEditing(ward);
                                    setAction(ActionEnums.Edit);
                                    setOpenDialog(true);
                                  }}
                                ></Button>
                                <Button
                                  type='text'
                                  size='small'
                                  danger
                                  icon={<DeleteOutlined />}
                                  permissionKey={BUTTON_KEY.DEL}
                                  onClick={() => {
                                    deleteWard(ward.id, () => {
                                      setSearchText(searchText);
                                    });
                                  }}
                                ></Button>
                              </div>
                            </div>
                          ))}
                          {(wardsByProvince[province.code] || []).length === 0 && (
                            <div className='p-4 pl-12 text-gray-500 text-sm'>Chưa có quận/huyện nào</div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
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
