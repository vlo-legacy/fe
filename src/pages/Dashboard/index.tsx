import { UserOutlined } from '@ant-design/icons';
import StatCard from './components/StatCard';
import './index.less';
import { Container } from '@/components/Atoms';

const Dashboard = () => {
  const dashboardData = [
    {
      title: 'Tài khoản',
      icon: <UserOutlined />,
      mainValue: 60,
      status: {
        label: 'Hoạt động',
        type: 'neutral'
      },
      breakdown: [
        { label: 'Đăng ký thành công/Hoạt động', value: 12 },
        { label: 'Đang đợi xác thực', value: 30 }
      ]
    },
    {
      title: 'Doctors',
      type: 'doctors',
      mainValue: 46,
      status: {
        label: 'Available',
        type: 'neutral'
      },
      secondaryStatus: {
        label: 'Leave',
        value: 4,
        type: 'neutral'
      },
      description: 'Shows the current number of available doctors.'
    },
    {
      title: 'Patients',
      type: 'patients',
      mainValue: 212,
      status: {
        label: '12%',
        value: '',
        type: 'success'
      },
      description: 'Displays live updates of patient numbers.'
    },
    {
      title: 'Appointment',
      type: 'appointments',
      mainValue: 50,
      status: {
        label: '11%',
        value: '',
        type: 'danger'
      },
      description: 'Ensures accurate and current total patient appointment at all times.'
    }
  ];

  return (
    <Container>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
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
    </Container>
  );
};

export default Dashboard;
