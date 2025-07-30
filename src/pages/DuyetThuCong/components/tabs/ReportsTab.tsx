import React from 'react';
import { CalendarOutlined, PhoneOutlined, UserOutlined } from '@ant-design/icons';
import { Avatar, Card, List, Tag, Typography } from 'antd';
import { PendingReview } from '../../types';

const { Title, Text } = Typography;

interface ReportsTabProps {
  selectedItem: PendingReview;
}

const ReportsTab: React.FC<ReportsTabProps> = ({ selectedItem }) => {
  return (
    <div className='flex flex-col h-full'>
      <Title level={5} className='my-2'>
        Báo cáo từ người dùng ({selectedItem.reportedBy.length})
      </Title>
      <List
        className='flex-1 overflow-auto'
        dataSource={selectedItem.reportedBy}
        renderItem={(report) => (
          <List.Item>
            <Card className='w-full hover:bg-gray-50 transition-colors'>
              <div className='flex items-start gap-4'>
                <Avatar size={40} icon={<UserOutlined />} />
                <div className='flex-1'>
                  <div className='flex items-center justify-between mb-1'>
                    <Text strong>{report.name}</Text>
                    <div className='flex items-center gap-1 text-gray-500'>
                      <CalendarOutlined />
                      <Text type='secondary'>{report.time}</Text>
                    </div>
                  </div>
                  <div className='flex items-center gap-2 text-gray-500 mb-2'>
                    <PhoneOutlined rotate={90} />
                    <Text type='secondary'>{report.phone}</Text>
                  </div>
                  <Tag color='red'>{report.reason}</Tag>
                </div>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default ReportsTab;
