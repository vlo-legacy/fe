import React from 'react';
import { MessageOutlined } from '@ant-design/icons';
import { Badge, Button, Card, Space, Typography } from 'antd';

const { Text } = Typography;

interface Appeal {
  id: number;
  date: string;
  sender: string;
  reason: string;
  details: string;
  status: string;
}

interface AppealsTabProps {
  appeals: Appeal[];
}

const AppealsTab: React.FC<AppealsTabProps> = ({ appeals }) => {
  return (
    <Card
      title={
        <Space>
          <MessageOutlined />
          Kháng cáo gỡ spam
        </Space>
      }
    >
      <div className='space-y-4'>
        {appeals.map((appeal) => (
          <div key={appeal.id} className='border rounded-lg p-4'>
            <div className='flex items-center justify-between mb-3'>
              <div>
                <div className='font-medium'>{appeal.sender}</div>
                <div className='text-sm text-gray-500'>{appeal.date}</div>
              </div>
              <Badge color='orange' text={appeal.status} />
            </div>
            <div className='space-y-2'>
              <div>
                <Text strong>Lý do: </Text>
                <Text>{appeal.reason}</Text>
              </div>
              <div>
                <Text strong>Chi tiết: </Text>
                <Text>{appeal.details}</Text>
              </div>
            </div>
            <div className='flex gap-2 mt-4'>
              <Button size='small' type='default'>
                Chấp nhận
              </Button>
              <Button size='small' type='default'>
                Từ chối
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default AppealsTab;
