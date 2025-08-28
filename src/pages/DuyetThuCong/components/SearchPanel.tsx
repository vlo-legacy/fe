import React from 'react';
import { EyeOutlined, SearchOutlined } from '@ant-design/icons';
import { Avatar, Badge, Card, Space, Tag } from 'antd';
import { getScoreBgColor, getScoreColor, getSpamLabelColor, isHighRisk } from '../helper';
import { AccountDetail } from '../types';
import { Input } from '@/components/Atoms';
import { PhoneReportResponse } from '@/service/API/QuanLySpam';

interface SearchPanelProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  phoneReports: PhoneReportResponse[];
  selectedAccount?: AccountDetail;
  onAccountSelect: (account: PhoneReportResponse) => void;
}

const SearchPanel: React.FC<SearchPanelProps> = ({
  searchTerm,
  onSearchChange,
  onSearchSubmit,
  phoneReports,
  selectedAccount,
  onAccountSelect
}) => {
  const classifyScore = (score: number, spamLabel?: string) => {
    if (spamLabel) {
      return <Badge color={getSpamLabelColor(spamLabel)} text={spamLabel} />;
    }

    if (score < 0.4) {
      return <Badge color='green' text='NORMAL' />;
    } else if (score < 0.6) {
      return <Badge color='yellow' text='WARNING' />;
    } else {
      return <Badge color='red' text='SPAM' />;
    }
  };

  return (
    <Card
      title={
        <Space>
          <SearchOutlined />
          Tìm kiếm tài khoản
        </Space>
      }
      className='h-full flex flex-col [&_.ant-card-body]:flex-1 [&_.ant-card-body]:overflow-auto
   [&_.ant-card-body]:p-0 [&_.ant-card-body]:flex [&_.ant-card-body]:flex-col [&_.ant-card-body]:gap-4'
    >
      <div className='px-4'>
        <Input
          label='Tìm kiếm'
          name='search'
          placeholder='Số điện thoại hoặc User ID...'
          value={searchTerm}
          onChange={onSearchChange}
          onPressEnter={onSearchSubmit}
          prefix={<SearchOutlined />}
        />
      </div>

      <div className='space-y-3 overflow-auto flex-1 px-3 pb-3'>
        {phoneReports.length === 0 ? (
          <div className='flex flex-col items-center justify-center py-12 text-gray-400'>
            <SearchOutlined className='text-4xl mb-3' />
            <p className='text-sm'>Không tìm thấy báo cáo nào</p>
            <p className='text-xs'>Hãy thử tìm kiếm với từ khóa khác</p>
          </div>
        ) : (
          phoneReports.map((account) => (
            <div
              key={account.phone}
              className={`group relative p-4 border rounded-xl cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md ${
                selectedAccount?.phone === account.phone
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-300 shadow-md'
                  : 'bg-white hover:bg-gray-50 border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onAccountSelect(account)}
            >
              {/* Status indicator */}
              <div
                className={`absolute top-3 right-3 w-3 h-3 rounded-full ${getScoreBgColor(account.score, account.spam_label)}`}
              />

              <div className='flex items-start gap-3'>
                <div className='relative'>
                  <Avatar
                    size={40}
                    className='border-2 border-gray-100 shadow-sm'
                    style={{
                      backgroundColor: getScoreColor(account.score)
                    }}
                  >
                    {account.full_name ? account.full_name?.charAt(0).toUpperCase() : 'U'}
                  </Avatar>
                  {account.report_count > 5 && (
                    <Badge
                      count={account.report_count}
                      size='small'
                      className='absolute -top-2 -right-2'
                      style={{ backgroundColor: '#ef4444' }}
                    />
                  )}
                </div>

                <div className='flex-1 min-w-0'>
                  <div className='flex items-center gap-2 mb-1'>
                    <div className='font-semibold text-gray-900 truncate'>
                      {account.full_name ? account.full_name : 'Unknown User'}
                    </div>
                    {isHighRisk(account.score) && (
                      <Tag color='red' className='text-xs px-2 py-0.5'>
                        SPAM
                      </Tag>
                    )}
                  </div>

                  <div className='flex items-center gap-2 mb-2'>
                    <span className='text-sm font-medium text-gray-600'>{account.phone}</span>
                    <div className='flex items-center gap-1'>{classifyScore(account.score, account.spam_label)}</div>
                  </div>

                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2'>
                      <span className='text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full'>
                        {account.report_count} báo cáo
                      </span>
                      {isHighRisk(account.score) && (
                        <span className='text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full font-medium'>
                          Cần xem xét
                        </span>
                      )}
                    </div>

                    <div className='opacity-0 group-hover:opacity-100 transition-opacity'>
                      <EyeOutlined className='text-blue-500 text-lg' />
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress bar for score visualization */}
              <div className='mt-3'>
                <div className='flex items-center justify-between text-xs text-gray-500 mb-1'>
                  <span>Mức độ rủi ro</span>
                  <span>{Math.round(account.score * 100)}%</span>
                </div>
                <div className='w-full bg-gray-200 rounded-full h-2'>
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getScoreBgColor(account.score)}`}
                    style={{ width: `${account.score * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};

export default SearchPanel;
