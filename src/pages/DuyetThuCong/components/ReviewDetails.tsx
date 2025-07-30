import React from 'react';
import { DislikeOutlined, FlagOutlined, LikeOutlined, PhoneOutlined } from '@ant-design/icons';
import { Badge, Button, Card, Space, Typography } from 'antd';
import { PendingReview } from '../types';
import ReviewTabs from './ReviewTabs';

const { Text } = Typography;

interface ReviewDetailsProps {
  selectedItem: PendingReview;
  reviewNote: string;
  onReviewNoteChange: (value: string) => void;
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
  onNeedMoreInfo: () => void;
}

const ReviewDetails: React.FC<ReviewDetailsProps> = ({
  selectedItem,
  reviewNote,
  onReviewNoteChange,
  onApprove,
  onReject,
  onNeedMoreInfo
}) => {
  return (
    <Card
      title={
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <PhoneOutlined rotate={90} />
            Chi tiết duyệt: {selectedItem.number}
            {selectedItem.needMoreInfo && <Badge status='warning' text='Đang chờ thêm thông tin' />}
          </div>
          <Space>
            <Button
              type='primary'
              icon={<LikeOutlined />}
              onClick={() => onApprove(selectedItem.id)}
              className='bg-green-600 hover:bg-green-700'
            >
              Chấp nhận
            </Button>
            <Button
              icon={<DislikeOutlined />}
              onClick={() => onReject(selectedItem.id)}
              className='text-red-600 border-red-200 hover:bg-red-50'
            >
              Từ chối
            </Button>
            <Button
              icon={<FlagOutlined />}
              onClick={onNeedMoreInfo}
              className='text-orange-600 border-orange-200 hover:bg-orange-50'
            >
              Cần thêm TT
            </Button>
          </Space>
        </div>
      }
      className='h-full flex flex-col'
      styles={{ body: { flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'auto' } }}
    >
      <div className='mb-4'>
        <Text type='secondary'>
          Gửi bởi {selectedItem.submittedBy} • {new Date(selectedItem.submittedAt).toLocaleString('vi-VN')}
        </Text>
      </div>

      <div className='flex-1 overflow-auto'>
        <ReviewTabs
          selectedItem={selectedItem}
          reviewNote={reviewNote}
          onReviewNoteChange={onReviewNoteChange}
          onApprove={onApprove}
          onReject={onReject}
          onNeedMoreInfo={onNeedMoreInfo}
        />
      </div>
    </Card>
  );
};

export default ReviewDetails;
