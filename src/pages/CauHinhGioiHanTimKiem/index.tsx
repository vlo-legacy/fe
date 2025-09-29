import { useEffect, useState } from 'react';
import { CustomerServiceOutlined, PhoneOutlined, SafetyOutlined, UserOutlined } from '@ant-design/icons';
import { notification } from 'antd';
import LimitCard from './components/LimitCard';
import { SearchType } from './type';
import { Container } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import { SearchLimitTypeEnums } from '@/constants/enums';
import { usePermissionCheck } from '@/hooks';
import { GioiHanTimKiemApi } from '@/service/API';

interface SearchLimit {
  data_type: string;
  max_per_day: number;
}

const index = () => {
  const [limits, setLimits] = useState<SearchLimit[]>([]);
  const [originalLimits, setOriginalLimits] = useState<SearchLimit[]>([]);
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const { EDIT } = usePermissionCheck();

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
      description: 'Giới hạn tra cứu thông tin mã số thuế',
      icon: UserOutlined,
      bgColor: 'bg-green-50',
      color: 'text-green-600'
    },
    {
      key: SearchLimitTypeEnums.BANK_ACCOUNTS,
      name: 'Ngân hàng',
      description: 'Giới hạn tìm kiếm thông tin ngân hàng',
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
    },
    {
      key: SearchLimitTypeEnums.PHONE_NUMBERS_AUTO,
      name: 'Tìm kiếm thông tin cuộc gọi',
      description: 'Giới hạn tìm kiếm thông tin cuộc gọi',
      icon: PhoneOutlined,
      bgColor: 'bg-blue-50',
      color: 'text-blue-600'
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
      <div className='h-full flex flex-col'>
        <DescriptionHeader
          title='Cấu hình giới hạn tìm kiếm'
          description='Thiết lập số lượng request tối đa mỗi user được phép thực hiện trong 1 ngày'
        />

        <div className='flex-1 overflow-auto p-4'>
          <div className='grid gap-6 grid-cols-3'>
            {searchTypes?.map((type) => {
              return (
                <LimitCard
                  key={type.key}
                  hasLimitChanged={hasLimitChanged}
                  onUpdateLimit={updateLimit}
                  onSave={handleSaveSingle}
                  limits={limits}
                  loading={loading}
                  type={type}
                  notPermission={!EDIT}
                />
              );
            })}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default index;
