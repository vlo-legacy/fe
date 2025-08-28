import React from 'react';
import { EyeOutlined, FlagOutlined } from '@ant-design/icons';
import { Button, Space, Tag } from 'antd';
import { getClassificationColor, getClassificationText, getPhoneTypeText } from '../helper';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { LookupResult, TaxBusinessResult, TaxPersonalResult } from '@/service/API/TraCuu/types';
import { getColumnIndex } from '@/utilities/table';

interface SearchResultProps {
  results: LookupResult[];
  taxResults?: (TaxPersonalResult | TaxBusinessResult)[];
  onViewDetails: (result: LookupResult | TaxPersonalResult | TaxBusinessResult) => void;
  onReport: (result: LookupResult | TaxPersonalResult | TaxBusinessResult) => void;
  loading?: boolean;
  total: number;
  currentPage: number;
  pageSize: number;
  searchType: string; // 'phone', 'tax', 'hotline'
  taxSubType: string; // 'personal', 'business'
}

const SearchResult: React.FC<SearchResultProps> = ({
  results,
  taxResults = [],
  onViewDetails,
  onReport,
  loading = false,
  total,
  currentPage,
  pageSize,
  searchType,
  taxSubType
}) => {
<<<<<<< HEAD
  const getStatusText = (user_id?: string) => {
    return user_id ? 'Đã xác thực' : 'Chưa xác thực';
  };

  const getStatusColor = (user_id?: string) => {
    return user_id ? 'green' : 'orange';
=======
  const getStatusText = (classification: string) => {
    switch (classification) {
      case '1':
        return 'Bình thường';
      case '2':
        return 'Cảnh báo';
      case '3':
        return 'Quảng cáo';
      case '4':
        return 'Spam';
      case '5':
        return 'Lừa đảo';
      default:
        return 'Không xác định';
    }
  };

  const getStatusColor = (classification: string) => {
    switch (classification) {
      case '1':
        return 'green';
      case '2':
        return 'orange';
      case '3':
        return 'blue';
      case '4':
        return 'red';
      case '5':
        return 'purple';
      default:
        return 'default';
    }
>>>>>>> 408ef3d98eb88adad032aabfc50d517bba9c528d
  };

  const getTaxStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Hoạt động';
      case 'inactive':
        return 'Không hoạt động';
      default:
        return status || 'Chưa xác định';
    }
  };

  const getTaxStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'green';
      case 'inactive':
        return 'red';
      default:
        return 'default';
    }
  };

<<<<<<< HEAD
=======
  const getPhoneTypeText = (phoneType: string) => {
    switch (phoneType) {
      case '0':
        return 'Cá nhân';
      case '1':
        return 'Doanh nghiệp';
      case '2':
        return 'Không xác định';
      case '3':
        return 'Hotline';
      default:
        return 'Không xác định';
    }
  };

>>>>>>> 408ef3d98eb88adad032aabfc50d517bba9c528d
  const getHotlineCategoryText = (category: string) => {
    return category || 'Không xác định';
  };

  // Cột chung cho tất cả loại
  const commonColumns = [
    {
      title: searchType === 'tax' ? 'Trạng thái' : 'Phân loại',
      key: 'status',
      width: 120,
      align: 'center' as const,
      render: (record: any) => {
        if (searchType === 'tax') {
          const taxRecord = record as TaxPersonalResult | TaxBusinessResult;
          return <Tag color={getTaxStatusColor(taxRecord.status)}>{getTaxStatusText(taxRecord.status)}</Tag>;
        } else {
          const phoneRecord = record as LookupResult;
          return <Tag color={getStatusColor(phoneRecord.user_id)}>{getStatusText(phoneRecord.user_id)}</Tag>;
        }
      }
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 150,
      align: 'center' as const,
      fixed: 'right' as const,
      render: (record: any) => (
        <Space size='small'>
          <Button type='default' size='small' icon={<EyeOutlined />} onClick={() => onViewDetails(record)}>
            Chi tiết
          </Button>
          <Button type='default' size='small' icon={<FlagOutlined />} onClick={() => onReport(record)}>
            Báo cáo
          </Button>
        </Space>
      )
    }
  ];

  // Cột cho số điện thoại
  const phoneColumns = [
    {
      title: 'Số điện thoại',
      dataIndex: 'number',
      key: 'number',
      align: 'center' as const,
      width: 150,
      render: (number: string) => <div className='text-sm font-mono text-gray-800'>{number}</div>
    },
    {
      title: 'Tên chủ sở hữu',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (name: string, record: LookupResult) => (
        <div className="flex items-center gap-2">
          <span className='font-medium text-gray-900'>{name}</span>
          {record.user_id && <Tag color="blue" className="font-medium text-xs">VLO</Tag>}
        </div>
      )
    },
    {
      title: 'Phân loại số',
      key: 'phoneType',
      width: 100,
      render: (record: LookupResult) => (
        <span className='text-sm text-gray-600'>{getPhoneTypeText(record.phone_type)}</span>
      )
    },
    {
      title: 'Cảnh báo',
      key: 'classification',
      align: 'center',
      width: 120,
      render: (record: LookupResult) => (
        <Tag color={getClassificationColor(record.classification)}>{getClassificationText(record.classification)}</Tag>
      )
    }
  ];

  // Cột cho mã số thuế
  const taxColumns = [
    {
      title: 'Mã số thuế',
      dataIndex: 'taxNumber',
      key: 'taxNumber',
      align: 'center' as const,
      width: 120,
      render: (number: string) => <div className='text-sm font-mono text-gray-800'>{number}</div>
    },
    {
      title: 'Tên chủ sở hữu',
      dataIndex: 'fullName',
      key: 'fullName',
      width: 180,
      render: (name: string, record: any) => (
        <div className="flex items-center gap-2">
          <span className='font-medium text-gray-900'>{name}</span>
          {/* Tax records don't have user_id, so no VLO chip needed */}
        </div>
      )
    },
    {
      title: 'Email',
      dataIndex: 'contactEmail',
      key: 'contactEmail',
      width: 180,
      render: (email: string) => <span className='text-sm text-gray-600'>{email || '-'}</span>
    },
    {
      title: 'Loại thuế',
      key: 'taxType',
      width: 100,
      render: () => (
        <span className='text-sm text-gray-600'>{taxSubType === 'personal' ? 'Cá nhân' : 'Doanh nghiệp'}</span>
      )
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: 'address',
      width: 250,
      render: (address: string) => <span className='text-sm text-gray-600'>{address || '-'}</span>
    }
  ];

  // Cột cho hotline
  const hotlineColumns = [
    {
      title: 'Số hotline',
      dataIndex: 'number',
      key: 'number',
      align: 'center' as const,
      width: 150,
      render: (number: string) => <div className='text-sm font-mono text-gray-800'>{number}</div>
    },
    {
      title: 'Tên tổ chức',
      dataIndex: 'name',
      key: 'name',
      width: 200,
      render: (name: string, record: LookupResult) => (
        <div className="flex items-center gap-2">
          <span className='font-medium text-gray-900'>{name}</span>
          {record.user_id && <Tag color="blue" className="font-medium text-xs">VLO</Tag>}
        </div>
      )
    },
    {
      title: 'Danh mục',
      dataIndex: 'category',
      key: 'category',
      width: 150,
      render: (category: string) => <span className='text-sm text-gray-600'>{getHotlineCategoryText(category)}</span>
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      width: 300,
      render: (description: string) => <span className='text-sm text-gray-600'>{description || '-'}</span>
    }
  ];

  // Chọn cột dựa trên loại search
  const getColumnsByType = () => {
    switch (searchType) {
      case 'phone':
        return [...phoneColumns, ...commonColumns];
      case 'tax':
        return [...taxColumns, ...commonColumns];
      case 'hotline':
        return [...hotlineColumns, ...commonColumns];
      default:
        return [...phoneColumns, ...commonColumns];
    }
  };

  const columns = getColumnsByType();

  // Chọn data source dựa trên loại search
  const dataSource = searchType === 'tax' ? taxResults : results;
  const rowKey = searchType === 'tax' ? 'taxNumber' : 'number';

  return (
    <div className='h-full overflow-auto px-6'>
      <TableDynamicHeight
        columns={[getColumnIndex({ page: currentPage, size: pageSize }), ...columns] as any}
        dataSource={dataSource}
        rowKey={rowKey}
        loading={loading}
        pagination={{
          total,
          pageSize,
          current: currentPage
        }}
      />
    </div>
  );
};

export default SearchResult;
