import React from 'react';
import { HistoryOutlined } from '@ant-design/icons';
import { Card, Space } from 'antd';

interface AdminHistory {
  id: number;
  date: string;
  admin: string;
  action: string;
  details: string;
}

interface HistoryTabProps {
  adminHistory: AdminHistory[];
}

const HistoryTab: React.FC<HistoryTabProps> = ({ adminHistory }) => {
  return (
    <Card
      title={
        <Space>
          <HistoryOutlined />
          Lịch sử quản trị
        </Space>
      }
    >
      <div className='space-y-4'>
        {adminHistory.map((history) => (
          <div key={history.id} className='flex items-start gap-4 p-4 border rounded-lg'>
            <div className='w-4 h-4 rounded-full bg-blue-500 mt-1'></div>
            <div className='flex-1'>
              <div className='flex items-center justify-between mb-2'>
                <div className='font-medium'>{history.action}</div>
                <div className='text-sm text-gray-500'>{history.date}</div>
              </div>
              <div className='text-sm text-gray-500 mb-1'>Thực hiện bởi: {history.admin}</div>
              <div className='text-sm'>{history.details}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default HistoryTab;
