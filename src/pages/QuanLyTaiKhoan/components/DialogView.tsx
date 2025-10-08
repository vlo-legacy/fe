import { useEffect, useState } from 'react';
import {
  CalendarOutlined,
  CloseSquareOutlined,
  EnvironmentOutlined,
  FlagOutlined,
  MailOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined
} from '@ant-design/icons';
import { Avatar, Card, Col, Divider, Form, Popconfirm, Row, Space, Tag, Tooltip, notification } from 'antd';
import { DialogViewProps } from '../type';
import OptTab from './OptTab';
import ReportTab from './ReportTab';
import { Button, Drawer } from '@/components/Atoms';
import Tabs from '@/components/Atoms/Tabs';
import { BUTTON_KEY } from '@/config';
import { UserStateEnums } from '@/constants/enums';
import { QuanLyTaiKhoanApi } from '@/service/API';
import { formatDate } from '@/utilities/date';

const DialogView: React.FC<DialogViewProps> = ({ open, close, data }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const handleClose = () => {
    form.resetFields();
    close(isVerified !== data?.verified);
  };

  useEffect(() => {
    if (data && open) {
      setIsVerified(data.verified);
    }
  }, [data, open]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case UserStateEnums.Active:
        return <Tag color='success'>Hoạt động</Tag>;
      default:
        return <Tag color='error'>Chưa xác thực</Tag>;
    }
  };

  const getVerifiedBadge = (verified: boolean | undefined) => {
    return (
      verified && (
        <Tooltip title='Đã xác thực'>
          <SafetyCertificateOutlined className='text-blue-500' />
        </Tooltip>
      )
    );
  };

  const handleUnBlockOTP = () => {
    fetchUnBlockByNumber();
  };

  const handleVerifyAccount = () => {
    if (data?.id) {
      fetchVerifyAccount(data.id);
    }
  };

  async function fetchUnBlockByNumber() {
    try {
      setLoading(true);

      if (!data?.phoneNumber) {
        notification.error({
          message: 'Số điện thoại không hợp lệ!'
        });
        return;
      }

      await QuanLyTaiKhoanApi.unbanOTP(data.phoneNumber);
      notification.success({
        message: 'Đã bỏ chặn OTP thành công'
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchVerifyAccount(id: string) {
    try {
      setLoading(true);
      const res = await QuanLyTaiKhoanApi.verifyAccount(id);
      if (res) {
        setIsVerified(res.data);
      }

      notification.success({
        message: res.data ? 'Đã xác thực tài khoản thành công' : 'Đã hủy xác thực tài khoản thành công'
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Drawer
      title={<div className='text-xl tracking-tight font-medium'>Hồ sơ người dùng</div>}
      open={open}
      onClose={handleClose}
      maskClosable={true}
      loading={loading}
    >
      <div className='space-y-6 px-6 py-4'>
        <Row gutter={[24, 24]}>
          <Col span={16}>
            {/* User Overview Card */}
            <Card>
              <div className='flex items-start gap-6'>
                <Avatar size={80} className='bg-primary'>
                  {data?.fullName?.[0]?.toUpperCase() || 'A'}
                </Avatar>
                <div className='flex-1'>
                  <div className='flex items-center gap-3 mb-2'>
                    <h3 className='text-xl font-semibold'>{data?.fullName || 'Chưa cập nhật'}</h3>
                    {getVerifiedBadge(isVerified)}
                    {getStatusBadge(data?.status || '')}
                  </div>
                  <Row gutter={[16, 16]} className='mt-4'>
                    <Col span={12}>
                      <div className='flex items-center gap-2 text-gray-600'>
                        <PhoneOutlined rotate={90} />
                        <span>{data?.phoneNumber || 'Chưa cập nhật'}</span>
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
                        <span>Tham gia: {data?.joinAt ? formatDate(data.joinAt) : 'Chưa cập nhật'}</span>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>

              <Divider className='my-6' />

              {/* <Row gutter={[16, 16]}>
                <Col span={8}>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-blue-600'>1,247</div>
                    <div className='text-sm text-gray-500'>Tổng cuộc gọi</div>
                  </div>
                </Col>
                <Col span={8}>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-orange-600'>23</div>
                    <div className='text-sm text-gray-500'>Báo cáo spam</div>
                  </div>
                </Col>
                <Col span={8}>
                  <div className='text-center'>
                    <div className='text-2xl font-bold text-green-600'>156</div>
                    <div className='text-sm text-gray-500'>Spam đã chặn</div>
                  </div>
                </Col>
              </Row> */}
            </Card>

            {/* Tabs Section */}
            <Tabs
              defaultActiveKey='activity'
              size='small'
              className='mt-6'
              items={[
                // {
                //   key: 'activity',
                //   label: 'Hoạt động gần đây',
                //   children: (
                //     <Card>
                //       <div className='space-y-4'>
                //         {[1, 2, 3].map((item) => (
                //           <div key={item} className='flex items-center gap-4 p-3 border rounded-lg'>
                //             <div className='p-2 rounded-full bg-gray-100'>{getActivityIcon('call')}</div>
                //             <div className='flex-1'>
                //               <div className='font-medium'>Thực hiện cuộc gọi đến +84987654321</div>
                //               <div className='text-sm text-gray-500'>2024-01-15 14:30:00</div>
                //             </div>
                //             <Tag color='success'>Thành công</Tag>
                //           </div>
                //         ))}
                //       </div>
                //     </Card>
                //   )
                // },
                {
                  key: 'otp',
                  label: 'Lịch sử OTP',
                  children: <OptTab phoneNumber={data?.phoneNumber || ''} />
                },
                {
                  key: 'reports',
                  label: 'Báo cáo',
                  children: <ReportTab phoneNumber={data?.phoneNumber || ''} />
                }
                // {
                //   key: 'calls',
                //   label: 'Lịch sử cuộc gọi',
                //   children: (
                //     <Card>
                //       <Table
                //         columns={[
                //           { title: 'Số điện thoại', dataIndex: 'number' },
                //           { title: 'Loại', dataIndex: 'type' },
                //           { title: 'Thời lượng', dataIndex: 'duration' },
                //           { title: 'Thời gian', dataIndex: 'time' },
                //           { title: 'Trạng thái', dataIndex: 'status' }
                //         ]}
                //         dataSource={[
                //           {
                //             key: '1',
                //             number: '+84987654321',
                //             type: 'Gọi đi',
                //             duration: '00:03:45',
                //             time: '2024-01-15 14:30:00',
                //             status: 'Hoàn thành'
                //           }
                //         ]}
                //       />
                //     </Card>
                //   )
                // },
                // {
                //   key: 'subscription',
                //   label: 'Gói dịch vụ',
                //   children: (
                //     <Card>
                //       <Row gutter={[24, 24]}>
                //         <Col span={12}>
                //           <div className='space-y-4'>
                //             <h4 className='font-medium'>Thông tin gói</h4>
                //             <div className='space-y-2'>
                //               <div className='flex justify-between'>
                //                 <span className='text-gray-500'>Gói hiện tại:</span>
                //                 {getPlanBadge('Premium')}
                //               </div>
                //               <div className='flex justify-between'>
                //                 <span className='text-gray-500'>Ngày bắt đầu:</span>
                //                 <span className='font-medium'>2024-01-10</span>
                //               </div>
                //               <div className='flex justify-between'>
                //                 <span className='text-gray-500'>Ngày hết hạn:</span>
                //                 <span className='font-medium'>2025-01-10</span>
                //               </div>
                //               <div className='flex justify-between'>
                //                 <span className='text-gray-500'>Tự động gia hạn:</span>
                //                 <Tag color='success'>Bật</Tag>
                //               </div>
                //             </div>
                //           </div>
                //         </Col>
                //         <Col span={12}>
                //           <div className='space-y-4'>
                //             <h4 className='font-medium'>Tính năng Premium</h4>
                //             <div className='space-y-2'>
                //               {[
                //                 'Chặn spam nâng cao',
                //                 'Nhận diện số lạ',
                //                 'Ghi âm cuộc gọi',
                //                 'Sao lưu danh bạ',
                //                 'Không quảng cáo'
                //               ].map((feature, index) => (
                //                 <div key={index} className='flex items-center gap-2'>
                //                   <div className='w-2 h-2 rounded-full bg-green-500'></div>
                //                   <span className='text-sm'>{feature}</span>
                //                 </div>
                //               ))}
                //             </div>
                //           </div>
                //         </Col>
                //       </Row>
                //     </Card>
                //   )
                // }
              ]}
            />
          </Col>

          {/* Actions Sidebar */}
          <Col span={8}>
            <Space direction='vertical' size={16} className='w-full'>
              <Card title='Hành động quản lý' className='flex flex-col gap-4'>
                <Space direction='vertical' size={8} className='w-full'>
                  <Popconfirm
                    title='Xác nhận xác thực tài khoản'
                    description='Bạn có chắc muốn xác thực tài khoản?'
                    placement='bottom'
                    onConfirm={handleVerifyAccount}
                  >
                    <Button
                      icon={isVerified ? <CloseSquareOutlined /> : <SafetyCertificateOutlined />}
                      block
                      danger={isVerified}
                      permissionKey={BUTTON_KEY.DEL}
                    >
                      {isVerified ? 'Hủy xác thực' : 'Xác thực tài khoản'}
                    </Button>
                  </Popconfirm>
                  <Popconfirm
                    title='Xác nhận làm mới giới hạn OTP'
                    description='Bạn có chắc muốn làm mới giới hạn OTP?'
                    placement='bottom'
                    onConfirm={handleUnBlockOTP}
                  >
                    <Button icon={<FlagOutlined />} type='primary' block permissionKey={BUTTON_KEY.DEL}>
                      Làm mới giới hạn OTP
                    </Button>
                  </Popconfirm>
                </Space>
              </Card>

              {/* <Card title='Thống kê nhanh'>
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
              </Card> */}
            </Space>
          </Col>
        </Row>
      </div>
    </Drawer>
  );
};

export default DialogView;
