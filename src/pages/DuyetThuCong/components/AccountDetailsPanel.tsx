import React from 'react';
import { EyeOutlined } from '@ant-design/icons';
import { Card, Typography } from 'antd';
import { AccountDetail } from '../types';
import AccountOverview from './AccountOverview';
import AnalyticsTab from './AnalyticsTab';
import AppealsTab from './AppealsTab';
import HistoryTab from './HistoryTab';
import ReportsTab from './ReportsTab';
import Tabs from '@/components/Atoms/Tabs';
import { QuanLySpamApi } from '@/service/API';

const { Title, Text } = Typography;

interface AccountDetailsPanelProps {
  selectedAccount?: AccountDetail;
  selectedAccountData: any;
  reason: string;
  onReasonChange: (value: string) => void;
  isLoading: boolean;
  onSaveModerateSpamLabel: (data: QuanLySpamApi.ModerateSpamLabelParams) => void;
  onManualCalculateScore: (phone: string) => void;
}

const AccountDetailsPanel: React.FC<AccountDetailsPanelProps> = ({
  selectedAccount,
  selectedAccountData,
  reason,
  onReasonChange,
  isLoading,
  onSaveModerateSpamLabel,
  onManualCalculateScore
}) => {
  if (!selectedAccount) {
    return (
      <Card>
        <div className='flex items-center justify-center h-96'>
          <div className='text-center'>
            <EyeOutlined className='text-6xl text-gray-300 mb-4' />
            <Title level={3} className='mb-2'>
              Chọn tài khoản để xem chi tiết
            </Title>
            <Text type='secondary'>Tìm kiếm và chọn một tài khoản từ danh sách bên trái</Text>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Tabs
      defaultActiveKey='overview'
      items={[
        {
          key: 'overview',
          label: 'Tổng quan',
          children: (
            <AccountOverview
              selectedAccount={selectedAccount}
              onSaveModerateSpamLabel={onSaveModerateSpamLabel}
              reason={reason}
              onReasonChange={onReasonChange}
              isLoading={isLoading}
              onManualCalculateScore={onManualCalculateScore}
            />
          )
        },
        {
          key: 'reports',
          label: 'Báo cáo',
          children: <ReportsTab selectedAccount={selectedAccount} />
        }
        // {
        //   key: 'appeals',
        //   label: 'Gỡ spam',
        //   children: <AppealsTab appeals={selectedAccountData.appeals} />
        // },
        // {
        //   key: 'analytics',
        //   label: 'Phân tích',
        //   children: <AnalyticsTab analytics={selectedAccountData.analytics} />
        // },
        // {
        //   key: 'history',
        //   label: 'Lịch sử',
        //   children: <HistoryTab adminHistory={selectedAccountData.adminHistory} />
        // }
      ]}
    />
  );
};

export default AccountDetailsPanel;
