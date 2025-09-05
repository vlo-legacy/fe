import React from 'react';
import { Space, Tag } from 'antd';
import { TaxBusinessResult, TaxPersonalResult } from '@/service/API/TraCuu/types';

interface TaxAdditionalFieldsProps {
  data: TaxPersonalResult | TaxBusinessResult;
}

const TaxAdditionalFields = ({ data }: TaxAdditionalFieldsProps) => {
  const additionalFields = [
    {
      label: <Space>Trạng thái</Space>,
      children: <Tag color='green'>{data.status}</Tag>
    },
    {
      label: <Space>Chi cục thuế</Space>,
      children: data.taxOffice || 'Chưa cập nhật'
    }
  ];

  return additionalFields;
};

export default TaxAdditionalFields;
