import { useEffect, useState } from 'react';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Button, Col, Row, Space, TableColumnsType, Tag, Typography } from 'antd';
import Search from 'antd/es/input/Search';
import DialogView from './components/DialogView';
import { Container, TableAction, TextTooltip } from '@/components/Atoms';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { UserStateEnums } from '@/constants/enums';
import { useKratosPagination } from '@/hooks/useKratosPagination';
import { QuanLyTaiKhoanApi } from '@/service/API';
import { formatDate } from '@/utilities/date';

const fetchPageAsync = async (params: QuanLyTaiKhoanApi.CustomerParams) => {
  const res = await QuanLyTaiKhoanApi.getIdentities(params);

  return {
    data: res.data,
    nextToken: res.next
  };
};

const index = () => {
  const {
    data: customers,
    loading,
    goNext,
    goPrev,
    hasNext,
    hasPrev,
    fetchPage,
    reset
  } = useKratosPagination<QuanLyTaiKhoanApi.Customer>({
    fetchPageAsync
  });

  const [open, setOpen] = useState(false);
  const [data, setData] = useState<QuanLyTaiKhoanApi.Customer>();

  const columnConfig: TableColumnsType<QuanLyTaiKhoanApi.Customer> = [
    {
      title: 'Tên người dùng',
      dataIndex: 'traits.fullName',
      render(_, record) {
        return <TextTooltip>{record.traits.fullName}</TextTooltip>;
      },
      align: 'left',
      width: '250px'
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'traits.phoneNumber',
      render(_, record) {
        return <TextTooltip>{record.traits.phoneNumber}</TextTooltip>;
      },
      align: 'center',
      width: '120px'
    },
    {
      title: 'Mức độ spam',
      dataIndex: 'traits.spamLevel',
      render(_) {
        return <Tag color='red'></Tag>;
      },
      align: 'center',
      width: '120px'
    },
    {
      title: 'Tham gia',
      dataIndex: 'created_at',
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
          <Tag color={value === UserStateEnums.Active ? 'success' : 'warning'}>
            {value === UserStateEnums.Active ? 'Hoạt động' : 'Chưa xác thực'}
          </Tag>
        );
      }
    },
    {
      title: 'Thao tác',
      key: 'action',
      render(_, record) {
        return TableAction({
          onViewDetail: () => {
            setOpen(true);
            setData(record);
          }
        });
      },
      align: 'center',
      width: '100px'
    }
  ];

  useEffect(() => {
    fetchPage({});
  }, [fetchPage]);

  const handleSearch = (value: string) => {
    reset();
    fetchPage({ credentials_identifier: value });
  };

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <div className='flex justify-between items-center mx-3 mt-3'>
          <div className='flex flex-col'>
            <Typography.Text className='text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100'>
              Danh sách người dùng
            </Typography.Text>
            <Typography.Text className='text-gray-500'>Quản lý tài khoản người dùng trong hệ thống</Typography.Text>
          </div>
        </div>

        <Row gutter={[16, 16]} className='p-3'>
          <Col xl={8}>
            <Search placeholder='Nhập số điện thoại tìm kiếm...' onSearch={handleSearch} />
          </Col>
        </Row>

        <div className='flex-1 overflow-auto'>
          <TableDynamicHeight
            loading={loading}
            dataSource={customers}
            pagination={false}
            columns={columnConfig as TableColumnsType<any>}
            footer={() => (
              <Space className='mt-4 flex justify-end' style={{ display: customers.length <= 1 ? 'none' : 'flex' }}>
                <Button icon={<LeftOutlined />} onClick={goPrev} disabled={!hasPrev} />
                <Button icon={<RightOutlined />} onClick={goNext} disabled={!hasNext} />
              </Space>
            )}
          />
        </div>
      </div>
      <DialogView open={open} close={() => setOpen(false)} data={data} />
    </Container>
  );
};

export default index;
