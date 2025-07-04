'use client';

import React, { useState } from 'react';
import { Col, Row, Typography, message } from 'antd';
import NeedMoreInfoModal from './components/NeedMoreInfoModal';
import ReviewDetails from './components/ReviewDetails';
import ReviewQueue from './components/ReviewQueue';
import { pendingReviews, spamCategories } from './data';
import { PendingReview } from './types';
import { Container } from '@/components/Atoms';

const { Title, Text } = Typography;

const SpamReviewPage: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<PendingReview>(pendingReviews[0]);
  const [reviewNote, setReviewNote] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNeedMoreInfoModal, setShowNeedMoreInfoModal] = useState(false);
  const [requestedInfoItems, setRequestedInfoItems] = useState<string[]>([]);
  const [customInfoRequest, setCustomInfoRequest] = useState('');
  const [messageApi, contextHolder] = message.useMessage();

  const handleApprove = (id: number) => {
    console.log('Approved:', id, 'Note:', reviewNote);
    messageApi.success('Đã chấp nhận và chặn số điện thoại');
    setReviewNote('');
  };

  const handleReject = (id: number) => {
    console.log('Rejected:', id, 'Note:', reviewNote);
    messageApi.warning('Đã từ chối báo cáo');
    setReviewNote('');
  };

  const handleNeedMoreInfo = () => {
    setShowNeedMoreInfoModal(true);
  };

  const submitNeedMoreInfo = () => {
    const allRequests = [...requestedInfoItems, customInfoRequest].filter(Boolean);
    console.log('Need more info:', selectedItem.id, 'Requests:', allRequests);
    setShowNeedMoreInfoModal(false);
    setRequestedInfoItems([]);
    setCustomInfoRequest('');
    messageApi.info('Đã gửi yêu cầu thêm thông tin');
  };

  const filteredReviews = pendingReviews.filter((item) => {
    const matchesSearch =
      item.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || item.priority === filterPriority;
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    return matchesSearch && matchesPriority && matchesCategory;
  });

  return (
    <Container>
      <div className='h-full flex flex-col p-6 pt-0 space-y-6'>
        {contextHolder}

        {/* Header */}
        <div className='flex items-center gap-4'>
          <div>
            <Title level={2} className='!mb-1'>
              Duyệt Spam Thủ Công
            </Title>
            <Text type='secondary'>Xem xét và duyệt các báo cáo spam cần xác nhận thủ công</Text>
          </div>
        </div>

        <Row gutter={24} className='flex flex-1 overflow-auto'>
          {/* Review Queue */}
          <ReviewQueue
            filteredReviews={filteredReviews}
            selectedItem={selectedItem}
            searchTerm={searchTerm}
            filterPriority={filterPriority}
            filterCategory={filterCategory}
            spamCategories={spamCategories}
            onSearchChange={setSearchTerm}
            onPriorityChange={setFilterPriority}
            onCategoryChange={setFilterCategory}
            onItemSelect={setSelectedItem}
          />

          {/* Review Details */}
          <Col xs={24} lg={16} className='h-full overflow-auto'>
            <ReviewDetails
              selectedItem={selectedItem}
              reviewNote={reviewNote}
              onReviewNoteChange={setReviewNote}
              onApprove={handleApprove}
              onReject={handleReject}
              onNeedMoreInfo={handleNeedMoreInfo}
            />
          </Col>
        </Row>

        {/* Need More Info Modal */}
        <NeedMoreInfoModal
          open={showNeedMoreInfoModal}
          selectedItem={selectedItem}
          requestedInfoItems={requestedInfoItems}
          customInfoRequest={customInfoRequest}
          onCancel={() => setShowNeedMoreInfoModal(false)}
          onOk={submitNeedMoreInfo}
          onRequestedInfoChange={setRequestedInfoItems}
          onCustomInfoChange={setCustomInfoRequest}
        />
      </div>
    </Container>
  );
};

export default SpamReviewPage;
