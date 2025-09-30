import React, { useEffect, useState } from 'react';
import { SaveOutlined, SyncOutlined, UserOutlined } from '@ant-design/icons';
import { Card, Col, Form, Row, Space, Typography } from 'antd';
import { getBlockLevel, isHighRisk } from '../helper';
import { useLabelsManagement } from '../hooks';
import { AccountDetail } from '../types';
import { Button, Input, Textarea } from '@/components/Atoms';
import { BUTTON_KEY } from '@/config';
import { usePermissionCheck } from '@/hooks';
import { QuanLySpamApi } from '@/service/API';

const { Text } = Typography;

interface AccountOverviewProps {
  selectedAccount: AccountDetail;
  reason: string;
  onReasonChange: (value: string) => void;
  onSaveModerateSpamLabel: (data: QuanLySpamApi.ModerateSpamLabelParams) => void;
  isLoading: boolean;
  onManualCalculateScore: (phone: string) => void;
}

const AccountOverview: React.FC<AccountOverviewProps> = ({
  selectedAccount,
  reason,
  onReasonChange,
  onSaveModerateSpamLabel,
  isLoading,
  onManualCalculateScore
}) => {
  // Initialize with one default selected label
  const { selectedLabels, availableLabels, setLabels } = useLabelsManagement(selectedAccount?.label);
  const [isChanged, setIsChanged] = useState(false);
  const [form] = Form.useForm();
  const { EDIT } = usePermissionCheck();

  const handleLabelClick = (label: { value: string; label: string }) => {
    setLabels(label.value);
    setIsChanged(true);
  };

  useEffect(() => {
    form.setFieldsValue({
      blockLevel: getBlockLevel(selectedAccount.label),
      name: selectedAccount.full_name,
      phone: selectedAccount.phone,
      userId: selectedAccount.user_id,
      reason: selectedAccount.note
    });
    setIsChanged(false);
  }, [selectedAccount]);

  const onRefresh = () => {
    form.resetFields();
    setIsChanged(false);
    setLabels(selectedAccount?.label);
  };

  const onSave = () => {
    const values = form.getFieldsValue();

    onSaveModerateSpamLabel({
      phone: selectedAccount.phone,
      label: selectedLabels?.value,
      note: values.reason
    } as QuanLySpamApi.ModerateSpamLabelParams);
  };

  useEffect(() => {
    form.setFieldsValue({
      blockLevel: getBlockLevel(selectedLabels?.value)
    });
  }, [selectedLabels?.value]);

  return (
    <Card
      title={
        <Space>
          <UserOutlined />
          Thông tin tài khoản
          <Button
            type='default'
            size='small'
            icon={<SyncOutlined />}
            onClick={() => onManualCalculateScore(selectedAccount.phone)}
            permissionKey={BUTTON_KEY.EDIT}
          >
            Tính toán thủ công
          </Button>
        </Space>
      }
      extra={
        isChanged && (
          <Button icon={<SyncOutlined />} onClick={onRefresh} type='primary' permissionKey={BUTTON_KEY.EDIT} />
        )
      }
    >
      <Form
        form={form}
        className='space-y-6'
        initialValues={{
          blockLevel: isHighRisk(selectedAccount.score) ? 'advanced' : '',
          name: selectedAccount.full_name,
          phone: selectedAccount.phone,
          userId: selectedAccount.user_id,
          reason: selectedAccount.note
        }}
        onValuesChange={() => setIsChanged(true)}
      >
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <div className='space-y-2'>
              <Input label='User ID' name='userId' disabled />
            </div>
          </Col>
          <Col span={12}>
            <div className='space-y-2'>
              <Input label='Số điện thoại' name='phone' disabled />
            </div>
          </Col>
          <Col span={12}>
            <div className='space-y-2'>
              <Input label='Tên' name='name' disabled />
            </div>
          </Col>
          <Col span={12}>
            <div className='space-y-2'>
              <Input label='Mức độ chặn' name='blockLevel' disabled />
            </div>
          </Col>
        </Row>

        <div className='space-y-4'>
          <Text strong className='text-base'>
            Nhãn dán cảnh báo ({selectedLabels ? selectedLabels.label : 'Chưa chọn'})
          </Text>

          {/* Selected Labels Display */}
          <div className='space-y-3'>
            {/* Label Selection Interface */}
            <div className='border rounded-lg p-4 bg-gray-50'>
              <div className='text-sm font-medium mb-3'>Chọn một nhãn dán:</div>
              <div className='grid gap-3 md:grid-cols-2 lg:grid-cols-4'>
                {availableLabels.map((label) => {
                  const isSelected = selectedLabels?.value === label.value;
                  return (
                    <button
                      key={label.value}
                      onClick={() => handleLabelClick(label)}
                      className={`p-3 rounded-lg border transition-all text-sm font-medium ${
                        isSelected
                          ? 'border-red-300 bg-red-50 text-red-700'
                          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className='flex items-center justify-between'>
                        <span>{label.label}</span>
                        {isSelected && (
                          <div className='w-5 h-5 bg-red-400 rounded-full flex items-center justify-center'>
                            <span className='text-white text-xs'>✓</span>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className='text-xs text-gray-500'>
              Chỉ có thể chọn một nhãn dán cho tài khoản này. Nhãn dán sẽ hiển thị cho người dùng khi họ tra cứu số này.
            </div>
          </div>

          <div className='space-y-2'>
            <Textarea
              label='Lý do chặn'
              name='reason'
              value={reason}
              onChange={onReasonChange}
              rows={3}
              placeholder='Nhập lý do chi tiết...'
            />
          </div>

          <Button
            type='primary'
            onClick={() => (EDIT ? onSave() : null)}
            loading={isLoading}
            icon={<SaveOutlined />}
            className='w-full'
            disabled={!selectedLabels || !EDIT}
            permissionKey={BUTTON_KEY.EDIT}
          >
            {isLoading ? 'Đang lưu...' : 'Lưu thay đổi'}
          </Button>
        </div>
      </Form>
    </Card>
  );
};

export default AccountOverview;
