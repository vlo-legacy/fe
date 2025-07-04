import React from 'react';
import { Tabs } from 'antd';
import { PendingReview } from '../types';
import AnalysisTab from './tabs/AnalysisTab';
import DecisionTab from './tabs/DecisionTab';
import EvidenceTab from './tabs/EvidenceTab';
import OverviewTab from './tabs/OverviewTab';
import ReportsTab from './tabs/ReportsTab';

const { TabPane } = Tabs;

interface ReviewTabsProps {
  selectedItem: PendingReview;
  reviewNote: string;
  onReviewNoteChange: (value: string) => void;
  onApprove: (id: number) => void;
  onReject: (id: number) => void;
  onNeedMoreInfo: () => void;
}

const ReviewTabs: React.FC<ReviewTabsProps> = ({
  selectedItem,
  reviewNote,
  onReviewNoteChange,
  onApprove,
  onReject,
  onNeedMoreInfo
}) => {
  return (
    <Tabs
      defaultActiveKey='overview'
      size='large'
      className='h-full flex flex-col [&_.ant-tabs-content-holder]:flex-1
      [&_.ant-tabs-content-holder]:overflow-auto [&_.ant-tabs-content]:h-full
      [&_.ant-tabs-content]:flex [&_.ant-tabs-content]:flex-col'
    >
      <TabPane tab='Tổng quan' key='overview' className='flex-1 overflow-auto'>
        <OverviewTab selectedItem={selectedItem} />
      </TabPane>
      <TabPane tab='Bằng chứng' key='evidence' className='flex-1 overflow-auto'>
        <EvidenceTab selectedItem={selectedItem} />
      </TabPane>
      <TabPane tab='Báo cáo' key='reports' className='flex-1 overflow-auto'>
        <ReportsTab selectedItem={selectedItem} />
      </TabPane>
      <TabPane tab='Phân tích' key='analysis' className='flex-1 overflow-auto'>
        <AnalysisTab selectedItem={selectedItem} />
      </TabPane>
      <TabPane tab='Quyết định' key='decision' className='flex-1 overflow-auto'>
        <DecisionTab
          selectedItem={selectedItem}
          reviewNote={reviewNote}
          onReviewNoteChange={onReviewNoteChange}
          onApprove={onApprove}
          onReject={onReject}
          onNeedMoreInfo={onNeedMoreInfo}
        />
      </TabPane>
    </Tabs>
  );
};

export default ReviewTabs;
