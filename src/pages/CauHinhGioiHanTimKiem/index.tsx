import React, { useEffect, useState } from 'react';
import { CustomerServiceOutlined, PhoneOutlined, SafetyOutlined, SaveOutlined, UserOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Input, Typography, notification } from 'antd';
import { Container } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import { SearchLimitTypeEnums } from '@/constants/enums';
import { GioiHanTimKiemApi } from '@/service/API';

const { Text, Title } = Typography;

interface SearchLimit {
  data_type: string;
  max_per_day: number;
}

interface SearchType {
  key: SearchLimitTypeEnums;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  bgColor: string;
  color: string;
}

const index = () => {
  const [limits, setLimits] = useState<SearchLimit[]>([]);
  const [originalLimits, setOriginalLimits] = useState<SearchLimit[]>([]);
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const searchTypes: SearchType[] = [
    {
      key: SearchLimitTypeEnums.PHONE_NUMBERS,
      name: 'Tìm kiếm số điện thoại',
      description: 'Giới hạn tìm kiếm thông tin số điện thoại',
      icon: PhoneOutlined,
      bgColor: 'bg-blue-50',
      color: 'text-blue-600'
    },
    {
      key: SearchLimitTypeEnums.TAX,
      name: 'Tìm kiếm mã số thuế',
      description: 'Giới hạn tra cứu thông tin mã số thuế doanh nghiệp',
      icon: UserOutlined,
      bgColor: 'bg-green-50',
      color: 'text-green-600'
    },
    {
      key: SearchLimitTypeEnums.BANK_ACCOUNTS,
      name: 'Ngân hàng',
      description: 'Giới hạn tìm kiếm thông tin ngân hàng và chi nhánh',
      icon: SafetyOutlined,
      bgColor: 'bg-purple-50',
      color: 'text-purple-600'
    },
    {
      key: SearchLimitTypeEnums.HOTLINES,
      name: 'Đường dây nóng',
      description: 'Giới hạn tra cứu các đường dây nóng hỗ trợ',
      icon: CustomerServiceOutlined,
      bgColor: 'bg-orange-50',
      color: 'text-orange-600'
    }
  ];

  // Fetch all search limits on component mount
  useEffect(() => {
    fetchSearchLimits();
  }, []);

  const fetchSearchLimits = async () => {
    try {
      const response = await GioiHanTimKiemApi.getListGioiHanTimKiem();

      if (response.data) {
        // Filter and set limits
        const validLimits = response.data.filter((limit: SearchLimit) =>
          Object.values(SearchLimitTypeEnums).includes(limit.data_type as SearchLimitTypeEnums)
        );

        setLimits(validLimits);
        setOriginalLimits([...validLimits]); // Create a copy to avoid reference issues
      }
    } catch (error) {
      //
    }
  };

  // Helper function to check if a limit has changed
  const hasLimitChanged = (typeKey: SearchLimitTypeEnums, currentValue: number): boolean => {
    const original = originalLimits.find((o) => o.data_type === typeKey);
    return original ? original.max_per_day !== currentValue : false;
  };

  const updateLimit = (typeKey: SearchLimitTypeEnums, value: number) => {
    // Only update local state temporarily
    setLimits((prev) => prev.map((limit) => (limit.data_type === typeKey ? { ...limit, max_per_day: value } : limit)));
  };

  const handleSaveSingle = async (typeKey: SearchLimitTypeEnums, value: number) => {
    try {
      setLoading((prev) => ({ ...prev, [typeKey]: true }));

      const response = await GioiHanTimKiemApi.updateGioiHanTimKiem(typeKey, value);

      if (response) {
        notification.success({
          message: `Cập nhật giới hạn ${searchTypes.find((t) => t.key === typeKey)?.name.toLowerCase()} thành công`
        });

        // Create a new limit object with the updated value
        const updatedLimit: SearchLimit = {
          data_type: typeKey,
          max_per_day: value
        };

        // Update local state with the updated limit
        setLimits((prev) => {
          const newLimits = prev.map((limit) => (limit.data_type === typeKey ? updatedLimit : limit));
          return newLimits;
        });

        // Update original limits to reflect the saved state
        setOriginalLimits((prev) => {
          const newOriginalLimits = prev.map((limit) => (limit.data_type === typeKey ? updatedLimit : limit));
          return newOriginalLimits;
        });
      }
    } catch (error) {
      //
    } finally {
      setLoading((prev) => ({ ...prev, [typeKey]: false }));
    }
  };

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <DescriptionHeader
          title='Cấu hình giới hạn tìm kiếm'
          description='Thiết lập số lượng request tối đa mỗi user được phép thực hiện trong 1 ngày'
        />

        <Alert
          message='Các giới hạn này áp dụng cho mỗi user riêng lẻ. Khi user đạt giới hạn, họ sẽ không thể thực hiện thêm request cho đến ngày hôm sau.'
          type='info'
          showIcon
          className='mx-4 shadow-sm rounded-lg'
        />

        <div className='flex-1 overflow-auto p-4'>
          <div className='grid gap-6 grid-cols-2'>
            {searchTypes?.map((type) => {
              const limit = limits.find((l) => l.data_type === type.key);
              const isCardLoading = loading[type.key] || false;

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
                          onClick={() => handleSaveSingle(type.key, limit?.max_per_day || 0)}
                          loading={isCardLoading}
                          disabled={!hasLimitChanged(type.key, limit?.max_per_day || 0)}
                        >
                          Lưu thay đổi
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className='p-4 space-y-6'>
                    {/* Request Limit Input */}
                    <div className='space-y-3'>
                      <Text strong className='text-sm'>
                        Số request tối đa mỗi ngày
                      </Text>
                      <div className='relative'>
                        <Input
                          type='number'
                          value={limit?.max_per_day || 0}
                          onChange={(e) => updateLimit(type.key, Math.max(0, Number.parseInt(e.target.value) || 0))}
                          min='0'
                          max='10000'
                          className='pr-20'
                          placeholder='0'
                          disabled={isCardLoading}
                        />
                        <div className='absolute inset-y-0 right-0 flex items-center pr-3'>
                          <span className='text-sm text-gray-500'>requests</span>
                        </div>
                      </div>
                      <p className='text-xs text-gray-500'>
                        Mỗi user chỉ được thực hiện tối đa {limit?.max_per_day || 0} request {type.name.toLowerCase()}{' '}
                        mỗi ngày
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
                            onClick={() => updateLimit(type.key, preset)}
                            type={limit?.max_per_day === preset ? 'primary' : 'default'}
                            disabled={isCardLoading}
                          >
                            {preset}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default index;
