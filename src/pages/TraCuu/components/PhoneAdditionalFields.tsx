import { WarningOutlined } from '@ant-design/icons';
import { Form, Select, Space, Tag } from 'antd';
import { getClassificationColor, getClassificationText, getPhoneTypeText } from '../helper';
import { PHONE_TYPE_OPTIONS } from '@/constants/common';
import { LookupResult } from '@/service/API/TraCuu/types';

interface PhoneAdditionalFieldsProps {
  data: LookupResult;
  isEditing: boolean;
}

const PhoneAdditionalFields = ({ data, isEditing }: PhoneAdditionalFieldsProps) => {
  const additionalFields = [
    {
      label: <Space>Loại số</Space>,
      children: isEditing ? (
        <Form.Item
          name='phoneType'
          rules={[{ required: true, message: 'Vui lòng chọn loại số!' }]}
          className='w-16'
          required
        >
          <Select
            placeholder='Chọn loại số'
            options={PHONE_TYPE_OPTIONS}
            showSearch
            style={{ width: '160px' }}
            filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
          />
        </Form.Item>
      ) : (
        getPhoneTypeText(data.phone_type)
      )
    },
    {
      label: (
        <Space>
          <WarningOutlined />
          Cảnh báo Spam
        </Space>
      ),
      children: (
        <Tag color={getClassificationColor(data.classification)}>{getClassificationText(data.classification)}</Tag>
      )
    }
  ];

  return additionalFields;
};

export default PhoneAdditionalFields;
