'use client';

import React, { useEffect, useState } from 'react';
import { notification } from 'antd';
import { AccountDetailsPanel, SearchPanel } from './components';
import { useAccountSettings } from './hooks';
import { AccountDetail } from './types';
import { Container } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import { DEFAULT_PAGE_PARAMS } from '@/constants/common';
import { QuanLySpamApi } from '@/service/API';
import { PhoneReportResponse } from '@/service/API/QuanLySpam';

// Mock data for selected account details
const selectedAccountData = {
  id: 1,
  userId: 'USR001',
  phone: '+84901234567',
  name: 'Nguyễn Văn A',
  blockLevel: 'advanced',
  labels: ['Spam', 'Lừa đảo'],
  reason: 'Nhiều báo cáo lừa đảo từ người dùng',
  reports: [
    {
      id: 1,
      date: '2024-01-15 14:30',
      reporter: 'Lê Văn C',
      reporterPhone: '+84912345678',
      comment: 'Gọi giả mạo ngân hàng, yêu cầu thông tin tài khoản',
      labels: ['Lừa đảo'],
      avatar: '/placeholder.svg?height=32&width=32'
    },
    {
      id: 2,
      date: '2024-01-14 16:20',
      reporter: 'Phạm Thị D',
      reporterPhone: '+84923456789',
      comment: 'Spam cuộc gọi liên tục trong ngày',
      labels: ['Spam'],
      avatar: '/placeholder.svg?height=32&width=32'
    }
  ],
  appeals: [
    {
      id: 1,
      date: '2024-01-16 10:00',
      sender: 'Nguyễn Văn A',
      reason: 'Nhầm lẫn',
      details: 'Tôi không phải là người lừa đảo, có thể do nhầm lẫn số điện thoại',
      status: 'Đang xem xét'
    }
  ],
  analytics: {
    outgoingCalls: 234,
    incomingCalls: 156,
    avgCallDuration: '2:45',
    callsByTimeSlot: {
      '8:00-17:00': 45,
      '17:00-21:00': 32,
      '21:00-00:00': 18,
      '00:00-03:00': 5,
      '03:00-08:00': 2
    },
    recentCalls: [
      { date: '2024-01-15', time: '14:30', type: 'outgoing', number: '+84912345678', duration: '3:20' },
      { date: '2024-01-15', time: '11:15', type: 'incoming', number: '+84987654321', duration: '1:45' }
    ]
  },
  adminHistory: [
    {
      id: 1,
      date: '2024-01-15 15:00',
      admin: 'Admin 1',
      action: 'Thay đổi mức chặn thành Nâng cao',
      details: 'Từ Cơ bản lên Nâng cao do nhiều báo cáo'
    },
    {
      id: 2,
      date: '2024-01-14 10:30',
      admin: 'Admin 2',
      action: 'Thêm nhãn Lừa đảo',
      details: 'Dựa trên báo cáo từ người dùng'
    }
  ]
};

const BlockListManagementPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<AccountDetail>();
  const [isLoading, setIsLoading] = useState(false);
  const [phoneReports, setPhoneReports] = useState<PhoneReportResponse[]>([]);

  const { reason, updateReason } = useAccountSettings();

  const handleSelectedReport = async (account: PhoneReportResponse) => {
    const spamLabel = await fetchCurrentSpamLabel(account.phone);
    const detailAccount = {
      ...account,
      label: spamLabel?.label,
      note: spamLabel?.note,
      moderatorId: spamLabel?.moderatorId
    } as AccountDetail;

    setSelectedAccount(detailAccount);
  };

  const handleSearchPhoneReport = (phone: string) => {
    fetchPhoneReports(phone);
  };

  const handleSaveModerateSpamLabel = (data: QuanLySpamApi.ModerateSpamLabelParams) => {
    postModerateSpamLabel(data);
    fetchCurrentSpamLabel(data.phone);
  };

  const handleManualCalculateScore = (phone: string) => {
    putManualCalculateScore(phone);
    fetchPhoneReports();
    fetchCurrentSpamLabel(phone);
  };

  const fetchPhoneReports = async (phone?: string) => {
    try {
      setIsLoading(true);
      const res = await QuanLySpamApi.getPhoneReports({
        page: 0,
        size: DEFAULT_PAGE_PARAMS.size,
        phone: phone
      });
      if (res.data) {
        setPhoneReports(res.data.content);
      }
    } catch (error) {
      //
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCurrentSpamLabel = async (phone: string) => {
    try {
      setIsLoading(true);
      const res = await QuanLySpamApi.getCurrentSpamLabel(phone);
      if (res.data) {
        return res.data.content;
      }
    } catch (error) {
      //
    } finally {
      setIsLoading(false);
    }
  };

  const postModerateSpamLabel = async (data: QuanLySpamApi.ModerateSpamLabelParams) => {
    try {
      setIsLoading(true);
      await QuanLySpamApi.updateSpamLabel(data);
      notification.success({
        message: 'Đã lưu thay đổi thành công'
      });
    } catch (error) {
      //
    } finally {
      setIsLoading(false);
    }
  };

  const putManualCalculateScore = async (phone: string) => {
    try {
      setIsLoading(true);
      await QuanLySpamApi.manualCalculateScore(phone);
    } catch (error) {
      //
    } finally {
      setIsLoading(false);
      notification.success({
        message: 'Đã tính toán thủ công thành công'
      });
    }
  };

  useEffect(() => {
    fetchPhoneReports();
  }, []);

  return (
    <Container>
      <div className='h-full flex flex-col p-3 pt-0 space-y-6'>
        {/* Header */}
        <DescriptionHeader
          title='Quản lý danh sách chặn'
          description='Quản lý và điều chỉnh thông tin người dùng bị chặn'
        />

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-auto'>
          {/* Search and List */}
          <div className='lg:col-span-1 h-full overflow-auto'>
            <SearchPanel
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onSearchSubmit={() => handleSearchPhoneReport(searchTerm)}
              phoneReports={phoneReports}
              selectedAccount={selectedAccount}
              onAccountSelect={handleSelectedReport}
            />
          </div>

          {/* Account Details */}
          <div className='lg:col-span-2 h-full overflow-auto'>
            <AccountDetailsPanel
              selectedAccount={selectedAccount}
              selectedAccountData={selectedAccountData}
              reason={reason}
              onReasonChange={updateReason}
              onSaveModerateSpamLabel={handleSaveModerateSpamLabel}
              isLoading={isLoading}
              onManualCalculateScore={handleManualCalculateScore}
            />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default BlockListManagementPage;
