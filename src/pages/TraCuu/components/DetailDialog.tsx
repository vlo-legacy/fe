import React, { useState } from 'react';
import {
  CalendarOutlined,
  EnvironmentOutlined,
  FlagOutlined,
  MailOutlined,
  PhoneOutlined,
  UserOutlined
} from '@ant-design/icons';
import { Card, Col, Descriptions, Divider, Row, Space, Tabs, Tag, Typography } from 'antd';
import { Drawer } from '@/components/Atoms';
import { LookupResult, TaxBusinessResult, TaxPersonalResult } from '@/service/API/TraCuu/types';

const { Text, Title } = Typography;

interface DetailDialogProps {
  visible: boolean;
  onClose: () => void;
  data: LookupResult | TaxPersonalResult | TaxBusinessResult | null;
  searchType: string;
  taxSubType?: string;
}

interface ReportItem {
  id: string;
  type: 'spam' | 'fraud' | 'harassment' | 'other';
  status: 'processing' | 'resolved' | 'rejected';
  description: string;
  reporter: string;
  date: string;
}

const DetailDialog: React.FC<DetailDialogProps> = ({ visible, onClose, data, searchType }) => {
  const [activeTab, setActiveTab] = useState('reports');

  // Mock data cho báo cáo và lịch sử
  const reports: ReportItem[] = [
    {
      id: '1',
      type: 'spam',
      status: 'processing',
      description: 'Gọi liên tục để quảng cáo sản phẩm',
      reporter: '+84909090909',
      date: '2024-01-20'
    },
    {
      id: '2',
      type: 'fraud',
      status: 'resolved',
      description: 'Giả mạo ngân hàng để lừa đảo',
      reporter: 'user123',
      date: '2024-01-18'
    },
    {
      id: '3',
      type: 'spam',
      status: 'processing',
      description: 'Gọi liên tục để quảng cáo sản phẩm',
      reporter: '+84909090909',
      date: '2024-01-20'
    },
    {
      id: '4',
      type: 'spam',
      status: 'processing',
      description: 'Gọi liên tục để quảng cáo sản phẩm',
      reporter: '+84909090909',
      date: '2024-01-20'
    },
    {
      id: '5',
      type: 'spam',
      status: 'processing',
      description: 'Gọi liên tục để quảng cáo sản phẩm',
      reporter: '+84909090909',
      date: '2024-01-20'
    },
    {
      id: '6',
      type: 'spam',
      status: 'processing',
      description: 'Gọi liên tục để quảng cáo sản phẩm',
      reporter: '+84909090909',
      date: '2024-01-20'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'resolved':
        return 'green';
      case 'processing':
        return 'orange';
      case 'rejected':
        return 'red';
      default:
        return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Hoạt động';
      case 'processing':
        return 'Đang xử lý';
      case 'resolved':
        return 'Đã giải quyết';
      case 'rejected':
        return 'Từ chối';
      default:
        return status;
    }
  };

  const getReportTypeColor = (type: string) => {
    switch (type) {
      case 'spam':
        return 'orange';
      case 'fraud':
        return 'red';
      case 'harassment':
        return 'purple';
      default:
        return 'default';
    }
  };

  const getReportTypeText = (type: string) => {
    switch (type) {
      case 'spam':
        return 'Spam';
      case 'fraud':
        return 'Lừa đảo';
      case 'harassment':
        return 'Quấy rối';
      default:
        return type;
    }
  };

  const getIdentifier = () => {
    if (!data) return '';

    if (searchType === 'tax') {
      return (data as TaxPersonalResult | TaxBusinessResult).taxNumber;
    }
    return (data as LookupResult).number;
  };

  const getName = () => {
    if (!data) return '';

    if (searchType === 'tax') {
      return (data as TaxPersonalResult | TaxBusinessResult).fullName;
    }
    return (data as LookupResult).name;
  };

  const getAddress = () => {
    if (!data) return '';

    if (searchType === 'tax') {
      return (data as TaxPersonalResult | TaxBusinessResult).address || 'Chưa cập nhật';
    }
    return (data as LookupResult).address || 'Chưa cập nhật';
  };

  const getRegistrationDate = () => {
    if (!data) return '';

    if (searchType === 'tax') {
      return (data as TaxPersonalResult | TaxBusinessResult).establishmentDate || 'Chưa cập nhật';
    }
    return (data as LookupResult).registeredDate || 'Chưa cập nhật';
  };

  const getEmail = () => {
    if (!data) return '';

    if (searchType === 'tax') {
      return (data as TaxPersonalResult | TaxBusinessResult).contactEmail || 'Chưa cập nhật';
    }
    return 'Chưa cập nhật';
  };

  const getPhone = () => {
    if (!data) return '';

    if (searchType === 'tax') {
      return (data as TaxPersonalResult | TaxBusinessResult).contactPhone || 'Chưa cập nhật';
    }
    return 'Chưa cập nhật';
  };

  const getStatus = () => {
    if (!data) return 'unknown';

    if (searchType === 'tax') {
      return (data as TaxPersonalResult | TaxBusinessResult).status || 'unknown';
    }
    return (data as LookupResult).classification === 1 ? 'active' : 'inactive';
  };

  return (
    <Drawer
      title={<div className='text-xl tracking-tight font-medium'>Chi tiết tra cứu</div>}
      open={visible}
      onClose={onClose}
      maskClosable={true}
    >
      {data && (
        <div className='flex flex-col gap-2 p-4 h-full'>
          {/* Header */}
          <div className='flex items-center gap-3 mb-2'>
            <UserOutlined className='text-xl text-blue-500' />
            <Title level={3} className='mb-0 font-mono'>
              {getIdentifier()}
            </Title>
            <Tag color={getStatusColor(getStatus())} className='text-sm'>
              {getStatusText(getStatus())}
            </Tag>
          </div>

          <Card>
            <Row gutter={16}>
              <Col span={12}>
                <Descriptions
                  column={1}
                  title={'Thông tin cơ bản'}
                  size='small'
                  styles={{
                    header: {
                      marginBottom: 16
                    }
                  }}
                  items={[
                    {
                      label: (
                        <Space>
                          <UserOutlined />
                          Tên
                        </Space>
                      ),
                      children: getName()
                    },
                    {
                      label: (
                        <Space>
                          <PhoneOutlined rotate={90} />
                          Số điện thoại
                        </Space>
                      ),
                      children: getPhone()
                    },
                    {
                      label: (
                        <Space>
                          <EnvironmentOutlined />
                          Địa chỉ
                        </Space>
                      ),
                      children: getAddress()
                    },
                    {
                      label: (
                        <Space>
                          <CalendarOutlined />
                          Ngày đăng ký
                        </Space>
                      ),
                      children: getRegistrationDate()
                    }
                  ]}
                />
              </Col>
              <Col span={12}>
                <Descriptions
                  title={'Thông tin bổ sung'}
                  styles={{
                    header: {
                      marginBottom: 16
                    }
                  }}
                  items={[
                    {
                      label: (
                        <Space>
                          <MailOutlined />
                          Email
                        </Space>
                      ),
                      children: getEmail()
                    }
                  ]}
                />
              </Col>
            </Row>
          </Card>

          <div className='space-y-2 mt-4 flex-1 flex flex-col overflow-hidden'>
            <div className='flex items-center gap-2 mb-1'>
              <FlagOutlined className='text-orange-500' />
              <Title level={5} className='mb-0'>
                Báo cáo vi phạm
              </Title>
            </div>
            <Text className='text-gray-600 block mb-4'>
              Danh sách các báo cáo từ người dùng về {searchType === 'tax' ? 'mã số thuế' : 'số'} này
            </Text>

            <div className='space-y-3 overflow-auto flex-1 p-2'>
              {reports.map((report) => (
                <div
                  key={report.id}
                  className='border border-gray-200 rounded-lg p-4 bg-gray-50 hover:shadow-sm transition-all duration-300'
                >
                  <div className='flex justify-between items-start mb-2'>
                    <Space>
                      <Tag color={getReportTypeColor(report.type)}>{getReportTypeText(report.type)}</Tag>
                    </Space>
                    <Text className='text-gray-500 text-sm'>{report.date}</Text>
                  </div>
                  <Text className='block mb-2'>{report.description}</Text>
                  <Text className='text-gray-600 text-sm'>Báo cáo bởi: {report.reporter}</Text>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Drawer>
  );
};

export default DetailDialog;
