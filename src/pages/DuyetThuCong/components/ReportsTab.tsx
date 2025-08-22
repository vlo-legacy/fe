import React, { useEffect, useState } from 'react';
import { FileTextOutlined } from '@ant-design/icons';
import { Avatar, Card, Space, Tag } from 'antd';
import { AccountDetail } from '../types';
import { QuanLySpamApi } from '@/service/API';
import { formatDateTime } from '@/utilities/date';

interface ReportsTabProps {
  selectedAccount?: AccountDetail;
}

const ReportsTab: React.FC<ReportsTabProps> = ({ selectedAccount }) => {
  const [reports, setReports] = useState<QuanLySpamApi.PhoneReportByPhoneResponse[]>([]);

  const getLabelColor = (label: string) => {
    const colorMap: { [key: string]: string } = {
      Spam: 'red',
      'Lừa đảo': 'volcano',
      'Quảng cáo': 'orange',
      'Gọi tự động': 'blue',
      'Bán hàng': 'green',
      'Cá nhân': 'purple',
      'Doanh nghiệp': 'cyan'
    };
    return colorMap[label] || 'default';
  };

  const fetchReportsByPhone = async (phone: string) => {
    try {
      const res = await QuanLySpamApi.getReportsByPhone({
        phone,
        page: 0,
        size: 999
      });

      if (res.data) {
        setReports(res.data.content);
      }
    } catch (error) {
      //
    }
  };

  useEffect(() => {
    if (selectedAccount) {
      fetchReportsByPhone(selectedAccount.phone);
    }
  }, [selectedAccount]);

  return (
    <Card
      title={
        <Space>
          <FileTextOutlined />
          Báo cáo từ người dùng
        </Space>
      }
    >
      <div className='space-y-4'>
        {reports.map((report) => (
          <div key={report.id} className='border rounded-lg p-4'>
            <div className='flex items-start gap-4'>
              <Avatar size={40}>{report.reporter_name ? report.reporter_name.charAt(0) : 'N'}</Avatar>
              <div className='flex-1'>
                <div className='flex items-center justify-between mb-2'>
                  <div>
                    <div className='font-medium'>{report.reporter_name ? report.reporter_name : 'Người dùng'}</div>
                    <div className='text-sm text-gray-500'>{report.phone}</div>
                  </div>
                  <div className='text-sm text-gray-500'>{formatDateTime(report.created_at)}</div>
                </div>
                <div className='mb-2'>
                  <Tag color={getLabelColor(report.report_type)} className='mr-1'>
                    {report.report_type}
                  </Tag>
                </div>
                <div className='text-sm'>{report.description}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ReportsTab;
