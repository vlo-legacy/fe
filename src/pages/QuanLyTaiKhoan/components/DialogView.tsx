import {
  CalendarOutlined,
  CrownOutlined,
  DeleteOutlined,
  EditOutlined,
  EnvironmentOutlined,
  LockOutlined,
  MailOutlined,
  MessageOutlined,
  PhoneOutlined,
  SafetyOutlined,
  StopOutlined,
  UserOutlined
} from '@ant-design/icons';
import { Avatar, Button, Card, Col, Divider, Form, Progress, Row, Space, Table, Tag } from 'antd';
import { DialogViewProps } from '../type';
import { Drawer } from '@/components/Atoms';
import Tabs from '@/components/Atoms/Tabs';
import { UserStateEnums } from '@/constants/enums';
import { formatDate } from '@/utilities/date';

const DialogView: React.FC<DialogViewProps> = ({ open, close, data }) => {
  const [form] = Form.useForm();

  const handleClose = () => {
    form.resetFields();
    close();
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case UserStateEnums.Active:
        return <Tag color='success'>Hoạt động</Tag>;
      case UserStateEnums.Inactive:
        return <Tag color='warning'>Chưa xác thực</Tag>;
      default:
        return <Tag color='error'>Tạm khóa</Tag>;
    }
  };

  const getPlanBadge = (plan: string) => {
    return plan === 'Premium' ? (
      <Tag color='purple' icon={<CrownOutlined />}>
        {plan}
      </Tag>
    ) : (
      <Tag>{plan}</Tag>
    );
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'call':
        return <PhoneOutlined />;
      case 'report':
        return <SafetyOutlined />;
      case 'block':
        return <StopOutlined />;
      default:
        return <UserOutlined />;
    }
  };

  return (
    <Drawer
      title={<div className='text-xl tracking-tight font-medium'>Hồ sơ người dùng</div>}
      open={open}
      onClose={handleClose}
      maskClosable={true}
    >
      <div className='space-y-6 px-6 py-4'>
        <Row gutter={[24, 24]}>
          <Col span={16}>
            {/* User Overview Card */}
            <Card>
              <div className='flex items-start gap-6'>
                <Avatar size={80} className='bg-primary'>
                  {data?.traits.fullName?.[0]?.toUpperCase() || 'A'}
                </Avatar>
                <div className='flex-1'>
                  <div className='flex items-center gap-3 mb-2'>
                    <h3 className='text-xl font-semibold'>{data?.traits.fullName || 'Chưa cập nhật'}</h3>
                    {getStatusBadge(data?.state || '')}
                    {getPlanBadge('Premium')}
                  </div>
                  <Row gutter={[16, 16]} className='mt-4'>
                    <Col span={12}>
                      <div className='flex items-center gap-2 text-gray-600'>
                        <PhoneOutlined />
                        <span>{data?.traits.phoneNumber || 'Chưa cập nhật'}</span>
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className='flex items-center gap-2 text-gray-600'>
                        <MailOutlined />
                        <span>nguyenvana@email.com</span>
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className='flex items-center gap-2 text-gray-600'>
                        <EnvironmentOutlined />
                        <span>Hà Nội, Việt Nam</span>
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className='flex items-center gap-2 text-gray-600'>
                        <CalendarOutlined />
                        <span>Tham gia: {data?.created_at ? formatDate(data.created_at) : 'Chưa cập nhật'}</span>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>

              <Divider className='my-6' />

              <div>
                <h4 className='font-medium mb-4'>Điểm tin cậy</h4>
                <div className='flex items-center gap-4'>
                  <Progress percent={85} className='flex-1' showInfo={false} />
                  <span className='font-medium text-lg'>85/100</span>
                </div>
                <div className='text-sm text-gray-500 mt-2'>Dựa trên độ chính xác báo cáo và hoạt động tích cực</div>
              </div>

              <Divider className='my-6' />

              <Row gutter={[16, 16]}>
                <Col span={6}>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-blue-600'>1,247</div>
                    <div className='text-sm text-gray-500'>Tổng cuộc gọi</div>
                  </div>
                </Col>
                <Col span={6}>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-orange-600'>23</div>
                    <div className='text-sm text-gray-500'>Báo cáo spam</div>
                  </div>
                </Col>
                <Col span={6}>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-green-600'>156</div>
                    <div className='text-sm text-gray-500'>Spam đã chặn</div>
                  </div>
                </Col>
                <Col span={6}>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-purple-600'>92%</div>
                    <div className='text-sm text-gray-500'>Độ chính xác</div>
                  </div>
                </Col>
              </Row>
            </Card>

            {/* Tabs Section */}
            <Tabs
              defaultActiveKey='activity'
              size='small'
              className='mt-6'
              items={[
                {
                  key: 'activity',
                  label: 'Hoạt động gần đây',
                  children: (
                    <Card>
                      <div className='space-y-4'>
                        {[1, 2, 3].map((item) => (
                          <div key={item} className='flex items-center gap-4 p-3 border rounded-lg'>
                            <div className='p-2 rounded-full bg-gray-100'>{getActivityIcon('call')}</div>
                            <div className='flex-1'>
                              <div className='font-medium'>Thực hiện cuộc gọi đến +84987654321</div>
                              <div className='text-sm text-gray-500'>2024-01-15 14:30:00</div>
                            </div>
                            <Tag color='success'>Thành công</Tag>
                          </div>
                        ))}
                      </div>
                    </Card>
                  )
                },
                {
                  key: 'reports',
                  label: 'Báo cáo spam',
                  children: (
                    <Card>
                      <Table
                        columns={[
                          { title: 'Số spam', dataIndex: 'number' },
                          { title: 'Danh mục', dataIndex: 'category' },
                          { title: 'Thời gian', dataIndex: 'time' },
                          { title: 'Trạng thái', dataIndex: 'status' },
                          { title: 'Độ chính xác', dataIndex: 'accuracy' }
                        ]}
                        dataSource={[
                          {
                            key: '1',
                            number: '+84912345678',
                            category: 'Lừa đảo',
                            time: '2024-01-15 12:15:00',
                            status: 'Đã xử lý',
                            accuracy: 'Chính xác'
                          }
                        ]}
                      />
                    </Card>
                  )
                },
                {
                  key: 'calls',
                  label: 'Lịch sử cuộc gọi',
                  children: (
                    <Card>
                      <Table
                        columns={[
                          { title: 'Số điện thoại', dataIndex: 'number' },
                          { title: 'Loại', dataIndex: 'type' },
                          { title: 'Thời lượng', dataIndex: 'duration' },
                          { title: 'Thời gian', dataIndex: 'time' },
                          { title: 'Trạng thái', dataIndex: 'status' }
                        ]}
                        dataSource={[
                          {
                            key: '1',
                            number: '+84987654321',
                            type: 'Gọi đi',
                            duration: '00:03:45',
                            time: '2024-01-15 14:30:00',
                            status: 'Hoàn thành'
                          }
                        ]}
                      />
                    </Card>
                  )
                },
                {
                  key: 'subscription',
                  label: 'Gói dịch vụ',
                  children: (
                    <Card>
                      <Row gutter={[24, 24]}>
                        <Col span={12}>
                          <div className='space-y-4'>
                            <h4 className='font-medium'>Thông tin gói</h4>
                            <div className='space-y-2'>
                              <div className='flex justify-between'>
                                <span className='text-gray-500'>Gói hiện tại:</span>
                                {getPlanBadge('Premium')}
                              </div>
                              <div className='flex justify-between'>
                                <span className='text-gray-500'>Ngày bắt đầu:</span>
                                <span className='font-medium'>2024-01-10</span>
                              </div>
                              <div className='flex justify-between'>
                                <span className='text-gray-500'>Ngày hết hạn:</span>
                                <span className='font-medium'>2025-01-10</span>
                              </div>
                              <div className='flex justify-between'>
                                <span className='text-gray-500'>Tự động gia hạn:</span>
                                <Tag color='success'>Bật</Tag>
                              </div>
                            </div>
                          </div>
                        </Col>
                        <Col span={12}>
                          <div className='space-y-4'>
                            <h4 className='font-medium'>Tính năng Premium</h4>
                            <div className='space-y-2'>
                              {[
                                'Chặn spam nâng cao',
                                'Nhận diện số lạ',
                                'Ghi âm cuộc gọi',
                                'Sao lưu danh bạ',
                                'Không quảng cáo'
                              ].map((feature, index) => (
                                <div key={index} className='flex items-center gap-2'>
                                  <div className='w-2 h-2 rounded-full bg-green-500'></div>
                                  <span className='text-sm'>{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </Col>
                      </Row>
                    </Card>
                  )
                }
              ]}
            />
          </Col>

          {/* Actions Sidebar */}
          <Col span={8}>
            <Space direction='vertical' size={16} className='w-full'>
              <Card title='Hành động quản lý'>
                <Space direction='vertical' size={8} className='w-full'>
                  <Button icon={<EditOutlined />} block>
                    Chỉnh sửa hồ sơ
                  </Button>
                  <Button icon={<CrownOutlined />} block>
                    Nâng cấp Premium
                  </Button>
                  <Button icon={<MessageOutlined />} block>
                    Gửi thông báo
                  </Button>
                  <Divider />
                  <Button icon={<LockOutlined />} danger block>
                    Tạm khóa tài khoản
                  </Button>
                  <Button icon={<DeleteOutlined />} danger block>
                    Xóa tài khoản
                  </Button>
                </Space>
              </Card>

              <Card title='Thống kê nhanh'>
                <Space direction='vertical' size={16} className='w-full'>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-blue-600'>5</div>
                    <div className='text-sm text-gray-500'>Ngày sử dụng</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-green-600'>249</div>
                    <div className='text-sm text-gray-500'>Cuộc gọi/ngày</div>
                  </div>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-orange-600'>78%</div>
                    <div className='text-sm text-gray-500'>Báo cáo hữu ích</div>
                  </div>
                </Space>
              </Card>
            </Space>
          </Col>
        </Row>
      </div>
    </Drawer>
  );
};

export default DialogView;
