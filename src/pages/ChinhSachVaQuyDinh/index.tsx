import { useEffect, useState } from 'react';
import { CaretDownOutlined, FilterOutlined, PlusOutlined } from '@ant-design/icons';
import { Select, TableColumnsType, notification } from 'antd';
import Search from 'antd/es/input/Search';
import { omit } from 'lodash';
import DrawerChinhSach from './components/DrawerChinhSach';
import SearchForm from './components/SearchForm';
import { Button, Container, TableAction, TextTooltip } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { BUTTON_KEY } from '@/config';
import { POLICY_STATUS_OPTIONS, POLICY_TYPE_OPTIONS } from '@/constants/common';
import { ActionEnums, PolicyStatusEnums, PolicyTypeEnums } from '@/constants/enums';
import { usePermissionCheck } from '@/hooks';
import { ChinhSachQuyDinhApi } from '@/service/API';
import { Policy } from '@/service/API/ChinhSachQuyDinh';
import { Content } from '@/service/API/ChinhSachQuyDinh/type';
import { omitNil } from '@/utilities/object';
import { PAGE_SIZE } from '@/utilities/pagination';
import { getColumnIndex } from '@/utilities/table';

const index = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [params, setParams] = useState<ChinhSachQuyDinhApi.SearchPolicyParams>({ page: 0, size: PAGE_SIZE });
  const [total, setTotal] = useState<number>(0);
  const [openDrawer, setOpenDrawer] = useState<boolean>(false);
  const [dataDrawer, setDataDrawer] = useState<ChinhSachQuyDinhApi.Policy | null>();
  const [action, setAction] = useState<ActionEnums>(ActionEnums.View);
  const { EDIT } = usePermissionCheck();

  const onSearch = (keySearch: string) => {
    const { size } = params;
    const newValue = { ...omit(params, ['page']), keySearch, size, page: 0 };
    fetchPolicies(newValue);
  };

  const onAdd = () => {
    setOpenDrawer(true);
    setAction(ActionEnums.Add);
  };

  const columnConfig: TableColumnsType<ChinhSachQuyDinhApi.Policy> = [
    {
      title: 'Tên chính sách',
      dataIndex: 'name',
      width: 200,
      render(value) {
        return <TextTooltip>{value}</TextTooltip>;
      },
      align: 'left'
    },
    {
      title: 'Version',
      dataIndex: 'version',
      align: 'center',
      width: 100,
      render(value) {
        return <TextTooltip>{value}</TextTooltip>;
      },
      fixed: 'left',
      filteredValue: params.version ? [params.version] : null,
      filterDropdown: ({ clearFilters }) => (
        <div style={{ padding: 8 }}>
          <Search
            placeholder='Tìm kiếm version...'
            onSearch={(value) => setParams({ ...params, version: value })}
            allowClear
            onClear={() => clearFilters && clearFilters()}
            style={{ width: 200, display: 'block' }}
          />
        </div>
      ),
      filterIcon: (filtered) => <FilterOutlined style={{ color: filtered ? 'var(--gt-base-color)' : undefined }} />
    },
    {
      title: 'Loại chính sách',
      dataIndex: 'type',
      width: 150,
      render(value) {
        return <TextTooltip>{POLICY_TYPE_OPTIONS.find((item) => item.value === value)?.label ?? ''}</TextTooltip>;
      },
      filterDropdown: () => (
        <Select
          className='min-w-[185px] m-2'
          options={POLICY_TYPE_OPTIONS}
          placeholder='Lọc loại chính sách'
          allowClear
          onChange={(value) => setParams({ ...params, type: value as PolicyTypeEnums })}
        />
      ),
      filteredValue: params.type ? [params.type] : null,
      filterIcon: (filtered) => <FilterOutlined style={{ color: filtered ? 'var(--gt-base-color)' : undefined }} />
    },
    {
      title: 'Ngôn ngữ hỗ trợ',
      dataIndex: 'contents',
      width: 120,
      render(value) {
        return <div className='line-clamp-1'>{value.map((item: Content) => item.languageCode).join(', ')}</div>;
      }
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      align: 'center',
      width: 150,
      render(value, record) {
        return (
          <Select
            className='min-w-[155px]'
            options={POLICY_STATUS_OPTIONS}
            value={value}
            allowClear={false}
            disabled={!EDIT}
            suffixIcon={<CaretDownOutlined />}
            onChange={(value) => (EDIT ? changeStatusPolicy(record.id, value) : null)}
          />
        );
      },
      filterDropdown: () => (
        <Select
          className='min-w-[155px] m-2'
          options={POLICY_STATUS_OPTIONS}
          placeholder='Lọc trạng thái'
          allowClear
          onChange={(value) => setParams({ ...params, status: value as PolicyStatusEnums })}
        />
      ),
      filteredValue: params.status ? [params.status] : null,
      filterIcon: (filtered) => <FilterOutlined style={{ color: filtered ? 'var(--gt-base-color)' : undefined }} />
    },
    {
      title: 'Thao tác',
      dataIndex: 'action',
      width: 100,
      fixed: 'right',
      render(_, record) {
        return (
          <TableAction
            onViewDetail={() => {
              setDataDrawer(record);
              setOpenDrawer(true);
              setAction(ActionEnums.View);
            }}
            onEdit={() => {
              setDataDrawer(record);
              setOpenDrawer(true);
              setAction(ActionEnums.Edit);
            }}
            onDelete={() => {
              handleDeletePolicy(record.id);
            }}
          />
        );
      }
    }
  ];

  const columns: TableColumnsType<ChinhSachQuyDinhApi.Policy> = [getColumnIndex(params), ...columnConfig];

  async function fetchPolicies(paramsArgs: ChinhSachQuyDinhApi.SearchPolicyParams) {
    try {
      setLoading(true);
      const res = await ChinhSachQuyDinhApi.getPolicies(paramsArgs);
      setPolicies(res.data.content);
      setTotal(res.data.total);
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  const onCloseDrawer = (preLoad?: boolean) => {
    setOpenDrawer(false);
    setDataDrawer(null);
    if (preLoad) {
      fetchPolicies(params);
    }
  };

  useEffect(() => {
    if (params) {
      const newParams = omitNil({ ...params });
      fetchPolicies(newParams);
    }
  }, [params]);

  async function changeStatusPolicy(id: string, status: PolicyStatusEnums) {
    try {
      setLoading(true);
      await ChinhSachQuyDinhApi.changeStatusPolicy(id, { status });
      notification.success({
        message: 'Cập nhật trạng thái thành công !'
      });
      setParams({ ...params, page: 0 });
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function handleDeletePolicy(id: string) {
    try {
      setLoading(true);
      await ChinhSachQuyDinhApi.deletePolicy(id);
      notification.success({
        message: 'Xóa chính sách thành công !'
      });
      setParams({ ...params, page: 0 });
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container>
      <div className='flex flex-col gap-2 h-full'>
        <DescriptionHeader
          title='Quản lý chính sách và quy định'
          description='Quản lý thông tin các chính sách và quy định'
          extra={
            <Button type='primary' icon={<PlusOutlined />} onClick={onAdd} permissionKey={BUTTON_KEY.ADD}>
              Thêm chính sách
            </Button>
          }
        />

        <SearchForm onSearch={onSearch} />

        <div className='flex-1 overflow-auto'>
          <TableDynamicHeight
            loading={loading}
            dataSource={policies}
            columns={columns as TableColumnsType<any>}
            pagination={{
              current: params.page,
              pageSize: params.size,
              total: total,
              onChange(page, size) {
                setParams({ ...params, page, size });
              }
            }}
          />
        </div>
      </div>

      <DrawerChinhSach open={openDrawer} onClose={onCloseDrawer} data={dataDrawer} action={action} />
    </Container>
  );
};

export default index;
