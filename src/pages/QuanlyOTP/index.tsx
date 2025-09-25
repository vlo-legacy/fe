import { useEffect, useState } from 'react';
import { FilterOutlined, SyncOutlined } from '@ant-design/icons';
import { Col, Row, Select, TableColumnsType, Tag } from 'antd';
import Search from 'antd/es/input/Search';
import { Button, Container, TableAction, TextTooltip } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { OTP_STATUS_OPTIONS } from '@/constants/common';
import { QuanLyOTPApi } from '@/service/API';
import { formatDateTime } from '@/utilities/date';
import { PAGE_SIZE } from '@/utilities/pagination';
import { getColumnIndex } from '@/utilities/table';
import { bodyParser, getOtpType } from './helper';

interface OTPData {
  id: string;
  status: number;
  type: number;
  recipient: string;
  body: string;
  subject: string;
  templateType: string;
  channel: string;
  sendCount: number;
  createdAt: string;
  updatedAt: string;
}

const QuanLyOTP = () => {
  const [loading, setLoading] = useState(false);
  const [otpList, setOtpList] = useState<OTPData[]>([]);
  const [params, setParams] = useState({
    page: 0,
    limit: PAGE_SIZE,
    recipient: '',
  });
  const [total, setTotal] = useState(0);

  // Mock data - replace with actual API call

  const columns: TableColumnsType = [
    {
      title: 'STT',
      dataIndex: '',
      align: 'center',
      render(value, _, index) {
        return <span>{index + 1}</span>;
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
    }
  ];

  const handleViewDetail = (record: OTPData) => {
    // Handle view detail action
    console.log('View detail:', record);
  };

  const handleSearch = (value: string) => {
    setParams({ ...params, page: 0, recipient: value });
  };

  const handleRefresh = () => {
    fetchOTPList();
  };

  // const handleStatusFilter = (status: number | undefined) => {
  //   setParams({ ...params, page: 1, status });
  // };

  const fetchOTPList = async () => {
    try {
      setLoading(true);
      // Replace with actual API call
      // const res = await QuanLyTaiKhoanApi.getOTPList(params);
      // setOtpList(res.data.records);
      // setTotal(res.data.total);

      const res = await QuanLyOTPApi.getOtps(params);
      setOtpList(res.data.records);
      setTotal(res.data.total);
    } catch (error) {
      console.error('Error fetching OTP list:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOTPList();
  }, [params]);

  return (
    <Container>
      <DescriptionHeader
        title="Danh sách OTP"
        description="Quản lý danh sách OTP"
      />

      <div className="bg-white rounded-lg shadow-sm">
        {/* Search and Filter Section */}
        <div className="p-4 border-b border-gray-200">
          <Row gutter={[16, 16]}>
            <Col xl={8} lg={8} md={12} sm={24} xs={24}>
              <Search
                placeholder="Nhập số điện thoại để tìm kiếm..."
                allowClear
                onSearch={handleSearch}
                className="w-full"
              />
            </Col>
            <Col xl={16} lg={16} md={12} sm={24} xs={24}>
              <div className="flex justify-end">
                <Button
                  type="default"
                  icon={<SyncOutlined />}
                  onClick={handleRefresh}
                  loading={loading}
                >
                </Button>
              </div>
            </Col>
          </Row>
        </div>

        {/* Table Section */}
        <div className="p-4">
          <TableDynamicHeight
            columns={columns}
            dataSource={otpList}
            loading={loading}
            rowKey="id"
            pagination={{
              current: params.page,
              pageSize: params.limit,
              total,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} của ${total} mục`,
              onChange: (page, limit) => {
                setParams({ ...params, page, limit: limit || PAGE_SIZE });
              }
            }}
            scroll={{ x: 1000 }}
          />
        </div>
      </div>
    </Container>
  );
};

export default QuanLyOTP;