import React, { useState } from 'react';
import {
  BankOutlined,
  BuildOutlined,
  CustomerServiceOutlined,
  PhoneOutlined,
  SearchOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Button, Empty, Input, Tabs } from 'antd';
import DetailDialog from './components/DetailDialog';
import SearchResult from './components/SearchResult';
import { useTraCuu } from './hooks/useTraCuu';
import { Container } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import { LookupResult, TaxBusinessResult, TaxPersonalResult } from '@/service/API/TraCuu';
import { SearchType, TaxSubType } from '@/service/API/TraCuu/types';

const TraCuuPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState<SearchType>(SearchType.PHONE);
  const [taxSubType, setTaxSubType] = useState<TaxSubType>(TaxSubType.PERSONAL);
  const [detailVisible, setDetailVisible] = useState(false);
  const [selectedData, setSelectedData] = useState<LookupResult | TaxPersonalResult | TaxBusinessResult | null>(null);

  const { results, taxResults, isLoading, total, currentPage, pageSize, search, clearResults } = useTraCuu();

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    const params = {
      query: searchQuery.trim(),
      type: searchType,
      taxSubType: searchType === SearchType.TAX ? taxSubType : undefined,
      page: 0,
      pageSize
    };

    await search(params);
  };

  const handleTabChange = (key: string) => {
    setSearchType(key as SearchType);
    // Reset data khi chuyển tab
    clearResults();
  };

  const handleViewDetails = (result: LookupResult | TaxPersonalResult | TaxBusinessResult) => {
    setSelectedData(result);
    setDetailVisible(true);
  };

  const handleReport = (_result: LookupResult | TaxPersonalResult | TaxBusinessResult) => {
    // TODO: Implement report
  };

  const handleCloseDetail = (preload?: boolean) => {
    setDetailVisible(false);
    setSelectedData(null);
    if (preload) {
      handleSearch();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        {/* Header */}
        <DescriptionHeader
          // title='Tra cứu thông tin'
          title=''
          description='Tra cứu số điện thoại, mã số thuế và hotline'
          style={{ marginBottom: 0 }}
        />

        {/* Search Card */}
        <div className='bg-white border border-gray-200 rounded-lg shadow-sm p-6 mb-4 mt-0 mx-6'>
          <div className='flex items-center gap-2 mb-1'>
            <SearchOutlined className='text-xl text-blue-500' />
            <h2 className='text-xl font-semibold text-gray-900'>Tìm kiếm</h2>
          </div>
          <p className='text-gray-600 mb-3'>Nhập số cần tra cứu để tìm kiếm thông tin chi tiết</p>

          <Tabs
            activeKey={searchType}
            onChange={handleTabChange}
            items={[
              {
                key: SearchType.PHONE,
                label: (
                  <span className='flex items-center gap-2'>
                    <PhoneOutlined rotate={90} />
                    Số điện thoại
                  </span>
                ),
                children: (
                  <div className='space-y-4'>
                    <div className='flex gap-3'>
                      <Input
                        placeholder='Nhập số điện thoại (VD: +84901234567)'
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyUp={handleKeyPress}
                        className='max-w-md'
                      />
                      <Button type='primary' icon={<SearchOutlined />} onClick={handleSearch} loading={isLoading}>
                        {isLoading ? 'Đang tìm...' : 'Tìm kiếm'}
                      </Button>
                    </div>
                  </div>
                )
              },
              {
                key: SearchType.TAX,
                label: (
                  <span className='flex items-center gap-2'>
                    <BankOutlined />
                    Mã số thuế
                  </span>
                ),
                children: (
                  <div className='space-y-4'>
                    <div className='flex gap-2'>
                      <Button
                        type={taxSubType === TaxSubType.PERSONAL ? 'primary' : 'default'}
                        icon={<UserOutlined />}
                        onClick={() => setTaxSubType(TaxSubType.PERSONAL)}
                      >
                        Cá nhân
                      </Button>
                      <Button
                        type={taxSubType === TaxSubType.BUSINESS ? 'primary' : 'default'}
                        icon={<BuildOutlined />}
                        onClick={() => setTaxSubType(TaxSubType.BUSINESS)}
                      >
                        Doanh nghiệp
                      </Button>
                    </div>
                    <div className='flex gap-3'>
                      <Input
                        placeholder={`Nhập mã số thuế ${taxSubType === TaxSubType.PERSONAL ? 'cá nhân' : 'doanh nghiệp'}`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyUp={handleKeyPress}
                        className='max-w-md'
                      />
                      <Button type='primary' icon={<SearchOutlined />} onClick={handleSearch} loading={isLoading}>
                        {isLoading ? 'Đang tìm...' : 'Tìm kiếm'}
                      </Button>
                    </div>
                  </div>
                )
              },
              {
                key: SearchType.HOTLINE,
                label: (
                  <span className='flex items-center gap-2'>
                    <CustomerServiceOutlined />
                    Hotline
                  </span>
                ),
                children: (
                  <div className='space-y-4'>
                    <div className='flex gap-3'>
                      <Input
                        placeholder='Nhập số hotline (VD: 1900123456)'
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyUp={handleKeyPress}
                        className='max-w-md'
                      />
                      <Button type='primary' icon={<SearchOutlined />} onClick={handleSearch} loading={isLoading}>
                        {isLoading ? 'Đang tìm...' : 'Tìm kiếm'}
                      </Button>
                    </div>
                  </div>
                )
              }
            ]}
          />
        </div>

        {/* Results */}
        {((results && results?.length > 0) || (taxResults && taxResults?.length > 0)) && searchType && (
          <>
            <h3 className='text-xl font-semibold text-gray-900 mb-2 px-6'>Kết quả tìm kiếm</h3>
            <SearchResult
              results={results || []}
              taxResults={taxResults || []}
              taxSubType={taxSubType}
              total={total}
              currentPage={currentPage}
              pageSize={pageSize}
              searchType={searchType}
              onViewDetails={handleViewDetails}
              onReport={handleReport}
              loading={isLoading}
            />
          </>
        )}

        {/* No results */}
        {((results && results?.length === 0) || (taxResults && taxResults?.length === 0)) && !isLoading && (
          <div className='p-12 text-center'>
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={
                <div>
                  <h4 className='text-lg font-medium text-gray-900 mb-2'>Không tìm thấy kết quả</h4>
                  <p className='text-gray-500'>Không có thông tin nào khớp với từ khóa &quot;{searchQuery}&quot;</p>
                </div>
              }
            />
          </div>
        )}

        {/* Detail Dialog */}
        <DetailDialog
          visible={detailVisible}
          onClose={handleCloseDetail}
          data={selectedData}
          searchType={searchType}
          taxSubType={taxSubType}
        />
      </div>
    </Container>
  );
};

export default TraCuuPage;
