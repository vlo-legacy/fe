import React from 'react';
import { BarChartOutlined } from '@ant-design/icons';
import { Card, Col, Divider, Progress, Row, Space, Tag, Typography } from 'antd';
import { Table } from '@/components/Atoms';

const { Text } = Typography;

interface AnalyticsData {
  outgoingCalls: number;
  incomingCalls: number;
  avgCallDuration: string;
  callsByTimeSlot: { [key: string]: number };
  recentCalls: Array<{
    date: string;
    time: string;
    type: string;
    number: string;
    duration: string;
  }>;
}

interface AnalyticsTabProps {
  analytics: AnalyticsData;
}

const AnalyticsTab: React.FC<AnalyticsTabProps> = ({ analytics }) => {
  // Table columns for recent calls
  const recentCallsColumns = [
    {
      title: 'Ngày',
      dataIndex: 'date',
      key: 'date'
    },
    {
      title: 'Giờ',
      dataIndex: 'time',
      key: 'time'
    },
    {
      title: 'Loại',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <Tag color={type === 'outgoing' ? 'blue' : 'green'}>{type === 'outgoing' ? 'Đi' : 'Đến'}</Tag>
      )
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'number',
      key: 'number'
    },
    {
      title: 'Thời lượng',
      dataIndex: 'duration',
      key: 'duration'
    }
  ];

  return (
    <Card
      title={
        <Space>
          <BarChartOutlined />
          Phân tích cuộc gọi
        </Space>
      }
    >
      <div className='space-y-6'>
        <Row gutter={16}>
          <Col span={8}>
            <div className='text-center'>
              <div className='text-2xl font-bold text-blue-600'>
                {analytics.outgoingCalls}
              </div>
              <div className='text-sm text-gray-500'>Cuộc gọi đi</div>
            </div>
          </Col>
          <Col span={8}>
            <div className='text-center'>
              <div className='text-2xl font-bold text-green-600'>
                {analytics.incomingCalls}
              </div>
              <div className='text-sm text-gray-500'>Cuộc gọi đến</div>
            </div>
          </Col>
          <Col span={8}>
            <div className='text-center'>
              <div className='text-2xl font-bold text-orange-600'>
                {analytics.avgCallDuration}
              </div>
              <div className='text-sm text-gray-500'>Thời gian TB</div>
            </div>
          </Col>
        </Row>

        <Divider />

        <div>
          <Text strong className='mb-4 block'>
            Phân bố cuộc gọi theo khung giờ
          </Text>
          <div className='space-y-3'>
            {Object.entries(analytics.callsByTimeSlot).map(([timeSlot, calls]) => (
              <div key={timeSlot} className='flex items-center gap-4'>
                <div className='w-24 text-sm'>{timeSlot}</div>
                <Progress percent={(calls / 50) * 100} className='flex-1' />
                <div className='w-8 text-sm'>{calls}</div>
              </div>
            ))}
          </div>
        </div>

        <Divider />

        <div>
          <Text strong className='mb-4 block'>
            Cuộc gọi gần đây
          </Text>
          <Table
            columns={recentCallsColumns}
            dataSource={analytics.recentCalls}
            pagination={false}
            size='small'
          />
        </div>
      </div>
    </Card>
  );
};

export default AnalyticsTab;
