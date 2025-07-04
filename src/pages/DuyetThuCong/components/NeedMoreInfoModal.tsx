import React from 'react';
import { MessageOutlined } from '@ant-design/icons';
import { Checkbox, Input, Modal, Space, Typography } from 'antd';
import { commonInfoRequests } from '../data';
import { PendingReview } from '../types';

const { Text } = Typography;
const { TextArea } = Input;

interface NeedMoreInfoModalProps {
  open: boolean;
  selectedItem: PendingReview;
  requestedInfoItems: string[];
  customInfoRequest: string;
  onCancel: () => void;
  onOk: () => void;
  onRequestedInfoChange: (values: string[]) => void;
  onCustomInfoChange: (value: string) => void;
}

const NeedMoreInfoModal: React.FC<NeedMoreInfoModalProps> = ({
  open,
  requestedInfoItems,
  customInfoRequest,
  onCancel,
  onOk,
  onRequestedInfoChange,
  onCustomInfoChange
}) => {
  return (
    <Modal
      title='Yêu cầu thêm thông tin'
      open={open}
      onCancel={onCancel}
      onOk={onOk}
      okText='Gửi yêu cầu'
      cancelText='Hủy'
      width={600}
      okButtonProps={{
        disabled: requestedInfoItems.length === 0 && !customInfoRequest.trim(),
        icon: <MessageOutlined />
      }}
    >
      <Space direction='vertical' className='w-full' size='large'>
        <div>
          <Text strong className='block mb-3'>
            Thông tin cần thiết:
          </Text>
          <Checkbox.Group
            value={requestedInfoItems}
            onChange={(checkedValues) => onRequestedInfoChange(checkedValues as string[])}
          >
            <Space direction='vertical' className='w-full'>
              {commonInfoRequests.map((request, index) => (
                <Checkbox key={index} value={request}>
                  {request}
                </Checkbox>
              ))}
            </Space>
          </Checkbox.Group>
        </div>
        <div>
          <Text strong className='block mb-2'>
            Yêu cầu khác:
          </Text>
          <TextArea
            value={customInfoRequest}
            onChange={(e) => onCustomInfoChange(e.target.value)}
            placeholder='Mô tả thông tin cụ thể khác cần thiết...'
            rows={3}
          />
        </div>
      </Space>
    </Modal>
  );
};

export default NeedMoreInfoModal;
