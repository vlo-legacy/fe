import React from 'react';
import {
  BankOutlined,
  CalendarOutlined,
  EnvironmentOutlined,
  IdcardOutlined,
  MailOutlined,
  TeamOutlined,
  UserOutlined
} from '@ant-design/icons';
import { Space } from 'antd';
import { TaxBusinessResult, TaxPersonalResult } from '@/service/API/TraCuu/types';

interface TaxDetailFieldsProps {
  data: TaxPersonalResult | TaxBusinessResult;
  taxSubType: string;
}

const TaxDetailFields = ({ data, taxSubType }: TaxDetailFieldsProps) => {
  const baseFields = [
    {
      label: (
        <Space>
          <UserOutlined />
          Họ và tên
        </Space>
      ),
      children: data.fullName
    },
    {
      label: (
        <Space>
          <IdcardOutlined />
          Mã số thuế
        </Space>
      ),
      children: data.taxNumber
    },
    {
      label: (
        <Space>
          <EnvironmentOutlined />
          Địa chỉ
        </Space>
      ),
      children: data.address || 'Chưa cập nhật'
    },
    {
      label: (
        <Space>
          <MailOutlined />
          Email
        </Space>
      ),
      children: data.contactEmail || 'Chưa cập nhật'
    }
  ];

  if (taxSubType === 'personal') {
    const personalData = data as TaxPersonalResult;
    baseFields.push(
      {
        label: (
          <Space>
            <IdcardOutlined />
            Số CMND/CCCD
          </Space>
        ),
        children: personalData.identityNumber || 'Chưa cập nhật'
      },
      {
        label: (
          <Space>
            <CalendarOutlined />
            Ngày sinh
          </Space>
        ),
        children: personalData.birthDate || 'Chưa cập nhật'
      }
    );
  } else if (taxSubType === 'business') {
    const businessData = data as TaxBusinessResult;
    baseFields.push(
      {
        label: (
          <Space>
            <BankOutlined />
            Loại hình doanh nghiệp
          </Space>
        ),
        children: businessData.businessType || 'Chưa cập nhật'
      },
      {
        label: (
          <Space>
            <TeamOutlined />
            Người đại diện pháp luật
          </Space>
        ),
        children: businessData.legalRepresentative || 'Chưa cập nhật'
      },
      {
        label: (
          <Space>
            <CalendarOutlined />
            Ngày thành lập
          </Space>
        ),
        children: businessData.establishmentDate || 'Chưa cập nhật'
      }
    );
  }

  return baseFields;
};

export default TaxDetailFields;
