import { PhoneOutlined, UserOutlined } from '@ant-design/icons';
import { Form, Input, Space } from 'antd';
import { LookupResult } from '@/service/API/TraCuu/types';

interface PhoneDetailFieldsProps {
  data: LookupResult;
  isEditing: boolean;
}

const PhoneDetailFields = ({ data, isEditing }: PhoneDetailFieldsProps) => {
  const basicFields = [
    {
      label: (
        <Space>
          <UserOutlined />
          Tên
        </Space>
      ),
      children:
        isEditing && data.user_id ? (
          <Form.Item name='name' rules={[{ required: true, message: 'Vui lòng nhập tên!' }]} required>
            <Input placeholder='Nhập tên' />
          </Form.Item>
        ) : (
          data.name
        )
    },
    {
      label: (
        <Space>
          <PhoneOutlined />
          Số điện thoại
        </Space>
      ),
      children: data.number
    }
  ];

  return basicFields;
};

export default PhoneDetailFields;
