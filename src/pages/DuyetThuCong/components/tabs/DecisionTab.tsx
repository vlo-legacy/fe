import React from 'react';
import { CheckCircleOutlined, CloseCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { Button, Input, Space, Typography } from 'antd';
import { PendingReview } from '../../types';

const { Title, Text } = Typography;
const { TextArea } = Input;

interface DecisionTabProps {
  selectedItem: PendingReview;
  reviewNote: string;
  onReviewNoteChange: (value: string) => void;
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
  onNeedMoreInfo: () => void;
}

const DecisionTab: React.FC<DecisionTabProps> = ({
  selectedItem,
  reviewNote,
  onReviewNoteChange,
  onApprove,
  onReject,
  onNeedMoreInfo
}) => {
  return (
    <div>
      <Title level={5}>Quyết định duyệt</Title>
      <Space direction='vertical' className='w-full' size='large'>
        <div>
          <Text strong className='block mb-2'>
            Ghi chú duyệt <Text type='secondary'>(tùy chọn)</Text>
          </Text>
          <TextArea
            value={reviewNote}
            onChange={(e) => onReviewNoteChange(e.target.value)}
            placeholder='Nhập ghi chú về quyết định duyệt, lý do chấp nhận/từ chối...'
            rows={4}
          />
        </div>

        <div className='flex gap-3'>
          <Button
            type='primary'
            icon={<CheckCircleOutlined />}
            onClick={() => onApprove(selectedItem.id)}
            className='flex-1 bg-green-600 hover:bg-green-700'
          >
            Chấp nhận & Chặn
          </Button>
          <Button
            icon={<CloseCircleOutlined />}
            onClick={() => onReject(selectedItem.id)}
            className='flex-1 text-red-600 border-red-200 hover:bg-red-50'
          >
            Từ chối
          </Button>
          <Button
            icon={<ExclamationCircleOutlined />}
            onClick={onNeedMoreInfo}
            className='flex-1 text-orange-600 border-orange-200 hover:bg-orange-50'
          >
            Cần thêm thông tin
          </Button>
        </div>
      </Space>
    </div>
  );
};

export default DecisionTab;
