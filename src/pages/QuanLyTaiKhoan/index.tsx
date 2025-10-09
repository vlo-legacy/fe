import { useEffect, useState } from 'react';
import { FilterOutlined, UploadOutlined } from '@ant-design/icons';
import { Col, Row, Select, TableColumnsType, Tag } from 'antd';
import Search from 'antd/es/input/Search';
import DialogView from './components/DialogView';
import ImportPhoneDialog from './components/ImportPhoneDialog';
import { Button, Container, TableAction, TextTooltip } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { BUTTON_KEY } from '@/config';
import { USER_STATE_OPTIONS } from '@/constants/common';
import { UserStateEnums } from '@/constants/enums';
import { QuanLyTaiKhoanApi } from '@/service/API';
import { formatDate } from '@/utilities/date';
import { PAGE_SIZE } from '@/utilities/pagination';
import { getColumnIndex } from '@/utilities/table';

const index = () => {
  const [open, setOpen] = useState(false);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [customers, setCustomers] = useState<QuanLyTaiKhoanApi.Customer[]>([]);
  const [data, setData] = useState<QuanLyTaiKhoanApi.Customer>();
  const [params, setParams] = useState<QuanLyTaiKhoanApi.CustomerParams>({
    page: 0,
    size: PAGE_SIZE
  });
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const columnConfig: TableColumnsType<QuanLyTaiKhoanApi.Customer> = [
    getColumnIndex(params, 40),
    {
      title: 'Tên người dùng',
      dataIndex: 'fullName',
      render(_, record) {
        return <TextTooltip>{record.fullName}</TextTooltip>;
      },
      align: 'left',
      width: '250px'
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phoneNumber',
      render(_, record) {
        return <TextTooltip>{record.phoneNumber}</TextTooltip>;
      },
      align: 'center',
      width: '120px'
    },
    {
      title: 'Tham gia',
      dataIndex: 'joinAt',
      render(value, _) {
        return <TextTooltip>{formatDate(value)}</TextTooltip>;
      },
      align: 'center',
      width: '120px'
    },
    {
      title: 'Xác thực',
      dataIndex: 'verified',
      render(value, _) {
        return <Tag color={value ? 'blue' : 'warning'}>{value ? 'Đã xác thực' : 'Chưa xác thực'}</Tag>;
      },
      align: 'center',
      width: '120px'
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      align: 'center',
      width: '80px',
      render(value, _) {
        return (
          <Tag color={value === UserStateEnums.Active ? '#87d068' : '#ff4d4f'}>
            {value === UserStateEnums.Active ? 'Hoạt động' : 'Ngừng hoạt động'}
          </Tag>
        );
      },
      filterDropdown: () => (
        <Select
          className='min-w-[185px] m-2'
          options={USER_STATE_OPTIONS}
          placeholder='Lọc trạng thái'
          allowClear
          onChange={(value) => setParams({ ...params, status: value as UserStateEnums })}
        />
      ),
      filteredValue: params.status ? [params.status] : null,
      filterIcon: (filtered) => <FilterOutlined style={{ color: filtered ? 'var(--gt-base-color)' : undefined }} />
    },
    {
      title: 'Thao tác',
      key: 'action',
      render(_, record) {
        return (
          <TableAction
            onViewDetail={() => {
              setOpen(true);
              setData(record);
            }}
          />
        );
      },
      align: 'center',
      width: '100px'
    }
  ];

  const fetchPageAsync = async (params: QuanLyTaiKhoanApi.CustomerParams) => {
    try {
      setLoading(true);
      const res = await QuanLyTaiKhoanApi.getUsers(params);
      setCustomers(res.data.content);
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

  const handleSearch = (value: string) => {
    setParams({ ...params, keySearch: value, page: 0 });
  };

  const handleClose = (isReload?: boolean) => {
    setOpen(false);
    if (isReload) {
      fetchPageAsync(params);
    }
  };

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <DescriptionHeader
          title='Danh sách người dùng'
          description='Quản lý tài khoản người dùng trong hệ thống'
          style={{ marginBottom: 0 }}
          extra={
            <Button
              type='primary'
              icon={<UploadOutlined />}
              onClick={() => setImportDialogOpen(true)}
              permissionKey={BUTTON_KEY.ADD}
            >
              Import số điện thoại
            </Button>
          }
        />

        <Row gutter={[16, 16]} className='p-3'>
          <Col xl={8}>
            <Search placeholder='Nhập tên hoặc số điện thoại tìm kiếm...' onSearch={handleSearch} />
          </Col>
        </Row>

        <div className='flex-1 overflow-auto'>
          <TableDynamicHeight
            loading={loading}
            dataSource={customers}
            pagination={{
              total,
              pageSize: params.size,
              current: params.page,
              onChange: (page, size) => setParams({ ...params, page, size })
            }}
            columns={columnConfig as TableColumnsType<any>}
          />
        </div>
      </div>
      <DialogView open={open} close={handleClose} data={data} />
      <ImportPhoneDialog open={importDialogOpen} onClose={() => setImportDialogOpen(false)} />
    </Container>
  );
};

export default index;
