import { useMemo } from 'react';
import { SaveOutlined } from '@ant-design/icons';
import { Card, Input, Switch, Typography } from 'antd';
import { LimitCardProps } from '../type';
import { Button } from '@/components/Atoms';
import { BUTTON_KEY } from '@/config';

const { Text, Title } = Typography;

const LimitCard = ({
  type,
  onSave,
  limits,
  loading,
  hasLimitChanged,
  onUpdateLimit,
  notPermission = false
}: LimitCardProps) => {
  const limit = useMemo(() => {
    return limits.find((l) => l.data_type === type.key);
  }, [limits, type.key]);

  const isCardLoading = useMemo(() => {
    return loading[type.key] || false;
  }, [loading, type.key]);

  // Lưu trữ giá trị trước đó để khôi phục khi bật lại
  const previousValue = useMemo(() => {
    // Nếu có giá trị dương, sử dụng giá trị đó
    if (limit?.max_per_day && limit.max_per_day > 0) {
      return limit.max_per_day;
    }
    // Nếu giá trị là -1 (off), tìm giá trị từ limits gốc
    const originalLimit = limits.find((l) => l.data_type === type.key);
    if (originalLimit?.max_per_day && originalLimit.max_per_day > 0) {
      return originalLimit.max_per_day;
    }
    return 10; // Giá trị mặc định
  }, [limit?.max_per_day, limits, type.key]);

  return (
    <Card key={type.key} className='relative shadow-sm' styles={{ body: { padding: 0 } }}>
      <div className={`${type.bgColor} p-4`}>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='p-1 bg-white rounded-lg'>
              <type.icon className={`h-6 w-6 ${type.color} flex justify-center text-xl`} />
            </div>
            <div>
              <Title level={4} className='mb-1'>
                {type.name}
              </Title>
              <Text type='secondary' className='text-sm'>
                {type.description}
              </Text>
            </div>
          </div>
          <div className='items-end'>
            <Button
              type='primary'
              icon={<SaveOutlined />}
              onClick={() => onSave(type.key, limit?.max_per_day || 0)}
              loading={isCardLoading}
              disabled={notPermission || !hasLimitChanged(type.key, limit?.max_per_day || 0)}
              permissionKey={BUTTON_KEY.EDIT}
            >
              Lưu thay đổi
            </Button>
          </div>
        </div>
      </div>

      <div className='p-4 space-y-6'>
        {/* Enable/Disable Limit Toggle */}
        <div className='flex items-center justify-between'>
          <div>
            <Text strong className='text-sm'>
              Bật giới hạn
            </Text>
            <p className='text-xs text-gray-500 mt-1'>Áp dụng giới hạn cho loại tìm kiếm này</p>
          </div>
          <Switch
            checked={(limit?.max_per_day || 0) > 0}
            onChange={(checked) => {
              if (checked) {
                // Bật lại: sử dụng giá trị trước đó hoặc mặc định 10
                onUpdateLimit(type.key, previousValue);
              } else {
                // Tắt: set về -1
                onUpdateLimit(type.key, -1);
              }
            }}
            disabled={notPermission || isCardLoading}
          />
        </div>

        {(limit?.max_per_day || 0) > 0 && (
          <>
            {/* Request Limit Input */}
            <div className='space-y-3'>
              <Text strong className='text-sm'>
                Số request tối đa mỗi ngày
              </Text>
              <div className='relative'>
                <Input
                  type='number'
                  value={limit?.max_per_day || 0}
                  onChange={(e) => onUpdateLimit(type.key, Math.max(0, Number.parseInt(e.target.value) || 0))}
                  min='0'
                  max='10000'
                  className='pr-20'
                  placeholder='0'
                  disabled={notPermission || isCardLoading || limit?.max_per_day === -1}
                />
                <div className='absolute inset-y-0 right-0 flex items-center pr-3'>
                  <span className='text-sm text-gray-500'>requests</span>
                </div>
              </div>
              <p className='text-xs text-gray-500'>
                Mỗi user chỉ được thực hiện tối đa {limit?.max_per_day || 0} request {type.name.toLowerCase()} mỗi ngày
              </p>
            </div>

            {/* Quick Preset Buttons */}
            <div className='space-y-2'>
              <Text strong className='text-sm'>
                Thiết lập nhanh
              </Text>
              <div className='flex gap-2 flex-wrap'>
                {[10, 20, 50, 100, 500, 1000].map((preset) => (
                  <Button
                    key={preset}
                    size='small'
                    onClick={() => onUpdateLimit(type.key, preset)}
                    type={limit?.max_per_day === preset ? 'primary' : 'default'}
                    disabled={notPermission || isCardLoading || limit?.max_per_day === -1}
                    permissionKey={BUTTON_KEY.EDIT}
                  >
                    {preset}
                  </Button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </Card>
  );
};

export default LimitCard;
