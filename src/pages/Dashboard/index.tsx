import { useEffect, useState } from 'react';
import { PhoneOutlined, SafetyOutlined, UserOutlined, WarningOutlined } from '@ant-design/icons';
import StatCard from './components/StatCard';
import { DEFAULT_SPAM_REPORT_TYPE } from './config';
import { getSpamReportTypeLabel } from './helper';
import './index.less';
import { Container } from '@/components/Atoms';
import { DashboardApi } from '@/service/API';
import { SpamStats, UserStats } from '@/service/API/dashboard';

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [userStats, setUserStats] = useState<UserStats>();
  const [spamStats, setSpamStats] = useState<SpamStats>();

  const dashboardData = [
    {
      title: 'Cuộc gọi',
      icon: <PhoneOutlined className='text-blue-500' rotate={90} />,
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
    }
  ];

  const fetchUserStats = async () => {
    try {
      setIsLoading(true);
      const response = await DashboardApi.getUserStats();

      if (response.data) {
        setUserStats(response.data);
      }
    } catch (error) {
      //
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUserStats();
    fetchSpamStats();
  }, []);

  const fetchSpamStats = async () => {
    try {
      setIsLoading(true);
      const response = await DashboardApi.getSpamStats();

      if (response.data) {
        setSpamStats(response.data.content);
      }
    } catch (error) {
      //
    } finally {
      setIsLoading(false);
    }
  };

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
              secondaryStatus={card.secondaryStatus as any}
              breakdown={card.breakdown}
              description={card.description}
            />
          ))}

          <StatCard
            isLoading={isLoading}
            title={'Báo cáo spam'}
            icon={<WarningOutlined className='text-red-500' />}
            mainValue={spamStats?.total ?? 0}
            breakdown={
              spamStats?.by_type?.map((item) => ({
                label: getSpamReportTypeLabel(item.report_type),
                value: item.count
              })) ?? DEFAULT_SPAM_REPORT_TYPE
            }
          />

          <StatCard
            isLoading={isLoading}
            title={'Tổng số tài khoản'}
            icon={<UserOutlined className='text-purple-500' />}
            mainValue={userStats?.totalUsers ?? 0}
            breakdown={[
              { label: 'Đăng ký thành công/Hoạt động', value: userStats?.activeUsers ?? 0 },
              { label: 'Đang đợi xác thực', value: userStats?.inactiveUsers ?? 0 }
            ]}
          />
        </div>
      </div>
    </Container>
  );
};

export default Dashboard;
