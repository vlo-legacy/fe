import { useEffect, useState } from 'react';
import { SyncOutlined } from '@ant-design/icons';
import { Col, Row, TableColumnsType, Tag } from 'antd';
import Search from 'antd/es/input/Search';
import { bodyParser, getOtpType } from './helper';
import { OTPData } from './type';
import { Button, Container } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { BUTTON_KEY } from '@/config';
import { OTP_STATUS_OPTIONS } from '@/constants/common';
import { QuanLyOTPApi } from '@/service/API';
import { formatDateTime } from '@/utilities/date';
import { PAGE_SIZE } from '@/utilities/pagination';

const index = () => {
  const [loading, setLoading] = useState(false);
  const [otpList, setOtpList] = useState<OTPData[]>([]);
  const [params, setParams] = useState({
    page: 0,
    limit: PAGE_SIZE,
    recipient: ''
  });
  const [total, setTotal] = useState(0);

  const columns: TableColumnsType = [
    {
      title: 'STT',
      dataIndex: '',
      width: 80,
      align: 'center',
      render(value, _, index) {
        return <span>{params.page * params.limit + index + 1}</span>;
      }
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'recipient',
      align: 'center',
      render(value, _) {
        return <span>{value}</span>;
      }
    },
    {
      title: 'Mã OTP',
      dataIndex: 'body',
      align: 'center',
      render(value, _) {
        return <span>{bodyParser(value)?.Code}</span>;
      }
    },
    {
      title: 'Loại',
      dataIndex: 'templateType',
      align: 'center',
      render(value, _) {
        return <span>{getOtpType(value)}</span>;
      }
    },
    {
      title: 'Kênh',
      dataIndex: 'type',
      align: 'center',
      render(value, _) {
        return <span>{value === 1 ? 'Email' : 'SMS'}</span>;
      }
    },
    {
      title: 'Thời gian tạo',
      dataIndex: 'createdAt',
      render(value, _) {
        return <span>{formatDateTime(value)}</span>;
      }
    },
    {
      title: 'Thời gian phát hành',
      dataIndex: 'extraFields',
      render(value, _) {
        if (!value) return <span>--</span>;
        const issuedAt = value.issuedAt;
        return <span>{formatDateTime(issuedAt)}</span>;
      }
    },
    {
      title: 'Thời gian hết hạn',
      dataIndex: 'extraFields',
      render(value, _) {
        if (!value) return <span>--</span>;
        const expiresAt = value.expiresAt;
        return <span>{formatDateTime(expiresAt)}</span>;
      }
    },
    {
      title: 'Thời gian sử dụng',
      dataIndex: 'extraFields',
      render(value, _) {
        if (!value) return <span>--</span>;
        const usedAt = value.usedAt;
        return <span>{formatDateTime(usedAt)}</span>;
      }
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      align: 'center',
      render(value, _) {
        const status = OTP_STATUS_OPTIONS.find((item) => item.value === value);
        return <Tag color={status?.color}>{status?.label}</Tag>;
      }
    },
    {
      title: 'Chi tiết trạng thái',
      dataIndex: 'providerUpdateInfo',
      render(value, _) {
        if (!value && !value?.detail) return <span>--</span>;
        return <span>{value.detail}</span>;
      }
    },
  ];

  const handleSearch = (value: string) => {
    setParams({ ...params, page: 0, recipient: value });
  };

  const handleRefresh = () => {
    fetchOTPList();
  };

  const fetchOTPList = async () => {
    try {
      setLoading(true);
      const res = await QuanLyOTPApi.getOtps(params);
      setOtpList(res.data.records);
      setTotal(res.data.total);
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOTPList();
  }, [params]);

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <DescriptionHeader title='Danh sách OTP' description='Quản lý danh sách OTP' />

        <Row gutter={[16, 16]} className='p-3'>
          <Col xl={8} lg={8} md={12} sm={24} xs={24}>
            <Search
              placeholder='Nhập số điện thoại để tìm kiếm...'
              allowClear
              onSearch={handleSearch}
              className='w-full'
            />
          </Col>
          <Col xl={16} lg={16} md={12} sm={24} xs={24}>
            <div className='flex justify-end'>
              <Button
                type='default'
                icon={<SyncOutlined />}
                onClick={handleRefresh}
                loading={loading}
                permissionKey={BUTTON_KEY.VIEW}
              />
            </div>
          </Col>
        </Row>

        <TableDynamicHeight
          columns={columns}
          dataSource={otpList}
          loading={loading}
          rowKey='id'
          pagination={{
            current: params.page,
            pageSize: params.limit,
            total,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} mục`,
            onChange: (page, limit) => {
              setParams({ ...params, page, limit: limit || PAGE_SIZE });
            }
          }}
        />
      </div>
    </Container>
  );
};

export default index;
