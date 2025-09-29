import { useEffect, useState } from 'react';
import { FilterOutlined, PlusOutlined } from '@ant-design/icons';
import { Select, TableColumnsType, Tag } from 'antd';
import DialogUpdate from './components/DialogUpdate';
import { Button, Container, TableAction, TextTooltip } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { BUTTON_KEY } from '@/config';
import { SYSTEM_ACCOUNT_STATE_OPTIONS } from '@/constants/common';
import { ActionEnums, RoleEnums, UserStateEnums } from '@/constants/enums';
import { QuanLyTaiKhoanApi } from '@/service/API';
import { formatDate } from '@/utilities/date';
import { PAGE_SIZE } from '@/utilities/pagination';

const index = () => {
  const [customers, setCustomers] = useState<QuanLyTaiKhoanApi.AccountSystemResponse[]>([]);
  const [params, setParams] = useState<QuanLyTaiKhoanApi.AccountSystemParams>({
    page: 1,
    limit: PAGE_SIZE
  });
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<QuanLyTaiKhoanApi.AccountSystemResponse>();
  const [action, setAction] = useState<ActionEnums>(ActionEnums.Add);

  const columnConfig: TableColumnsType<QuanLyTaiKhoanApi.AccountSystemResponse> = [
    {
      title: 'STT',
      render(_, __, index) {
        return Math.max(0, params.page - 1) * params.limit + index + 1;
      },
      align: 'center',
      width: '50px'
    },
    {
      title: 'Tên tài khoản',
      render(_, record) {
        return <TextTooltip>{record.traits.accountName}</TextTooltip>;
      },
      align: 'left',
      width: '250px'
    },
    {
      title: 'Vai trò',
      render(_, record) {
        return <Tag color={record.traits.role === RoleEnums.Admin ? 'geekblue' : 'cyan'}>{record.traits.role}</Tag>;
      },
      align: 'center',
      width: '120px'
    },
    {
      title: 'Tham gia',
      dataIndex: 'createdAt',
      render(value, _) {
        return <TextTooltip>{formatDate(value)}</TextTooltip>;
      },
      align: 'center',
      width: '120px'
    },
    {
      title: 'Trạng thái',
      dataIndex: 'state',
      key: 'state',
      align: 'center',
      width: '80px',
      render(value, _) {
        return (
          <Tag color={value === UserStateEnums.Active ? '#87d068' : '#f50'}>
            {value === UserStateEnums.Active ? 'Hoạt động' : 'Ngừng hoạt động'}
          </Tag>
        );
      },
      filterDropdown: () => (
        <Select
          className='min-w-[185px] m-2'
          options={SYSTEM_ACCOUNT_STATE_OPTIONS}
          placeholder='Lọc trạng thái'
          allowClear
          onChange={(value) => setParams({ ...params, state: value as UserStateEnums })}
        />
      ),
      filteredValue: params.state ? [params.state] : null,
      filterIcon: (filtered) => <FilterOutlined style={{ color: filtered ? 'var(--gt-base-color)' : undefined }} />
    },
    {
      title: 'Thao tác',
      key: 'action',
      render(_, record) {
        return (
          <TableAction
            onEdit={() => {
              setOpen(true);
              setData(record);
              setAction(ActionEnums.Edit);
            }}
          />
        );
      },
      align: 'center',
      width: '100px'
    }
  ];

  const handleSuccess = (preload: boolean) => {
    setOpen(false);
    if (preload) {
      fetchPageAsync(params);
    }
  };

  const handleOpenDialogAdd = () => {
    setOpen(true);
    setAction(ActionEnums.Add);
  };

  const fetchPageAsync = async (params: QuanLyTaiKhoanApi.AccountSystemParams) => {
    try {
      setLoading(true);
      const res = await QuanLyTaiKhoanApi.getAccountSystem(params);
      setCustomers(res.data.records);
      setTotal(res.data.total);
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params) {
      fetchPageAsync(params);
    }
  }, [params]);

  // const handleSearch = (value: string) => {
  //   setParams({ ...params, page: 0, state: value as UserStateEnums });
  // };

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <DescriptionHeader
          title='Danh sách tài khoản hệ thống'
          description='Quản lý tài khoản hệ thống'
          style={{ marginBottom: 0 }}
          extra={
            <Button type='primary' icon={<PlusOutlined />} onClick={handleOpenDialogAdd} permissionKey={BUTTON_KEY.ADD}>
              Thêm mới tài khoản
            </Button>
          }
        />

        <div className='flex-1 overflow-auto'>
          <TableDynamicHeight
            loading={loading}
            dataSource={customers}
            pagination={{
              total,
              pageSize: params.limit,
              current: params.page,
              onChange: (page, limit) => setParams({ ...params, page, limit })
            }}
            columns={columnConfig as TableColumnsType<any>}
          />
        </div>
      </div>

      <DialogUpdate
        open={open}
        close={() => {
          setOpen(false);
          setData(undefined);
        }}
        data={data}
        onSuccess={handleSuccess}
        action={action}
      />
    </Container>
  );
};

export default index;
