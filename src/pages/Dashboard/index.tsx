import { PhoneOutlined, SafetyOutlined, UserOutlined, WarningOutlined } from '@ant-design/icons';
import StatCard from './components/StatCard';
import './index.less';
import { Container } from '@/components/Atoms';

const Dashboard = () => {
  const dashboardData = [
    {
      title: 'Cuộc gọi',
      icon: <PhoneOutlined className='text-blue-500' />,
      mainValue: 2546,
      secondaryStatus: {
        label: 'Tăng 12%',
        type: 'success'
      },
      breakdown: [
        { label: 'Cuộc gọi đến', value: 1202 },
        { label: 'Cuộc gọi đi', value: 1344 }
      ]
    },
    {
      title: 'Spam đã chặn',
      icon: <SafetyOutlined className='text-green-500' />,
      mainValue: 45,
      secondaryStatus: {
        label: 'Tăng 8%',
        type: 'success'
      },
      description: 'Số lượng spam và lừa đảo đã chặn'
    },

    {
      title: 'Tổng số tài khoản',
      icon: <UserOutlined className='text-purple-500' />,
      mainValue: 42,
      breakdown: [
        { label: 'Đăng ký thành công/Hoạt động', value: 12 },
        { label: 'Đang đợi xác thực', value: 30 }
      ]
    },
    {
      title: 'Báo cáo spam',
      mainValue: 150,
      icon: <WarningOutlined className='text-red-500' />,
      status: {
        label: '11%',
        value: '',
        type: 'danger'
      },
      breakdown: [
        { label: 'Báo cáo spam', value: 12 },
        { label: 'Báo cáo lừa đảo', value: 30 },
        { label: 'Quảng cáo', value: 108 }
      ]
    }
  ];

  return (
    <Container>
      <div className='flex flex-col gap-4'>
        <div className='p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {dashboardData.map((card, index) => (
            <StatCard
              key={index}
              title={card.title}
              icon={card.icon}
              mainValue={card.mainValue}
              status={card.status}
              secondaryStatus={card.secondaryStatus}
              breakdown={card.breakdown}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </Container>
  );
};

export default Dashboard;
