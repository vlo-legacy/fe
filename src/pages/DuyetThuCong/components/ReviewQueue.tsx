import React from 'react';
import { SafetyOutlined, SearchOutlined } from '@ant-design/icons';
import { Badge, Card, Input, List, Select, Tag, Typography } from 'antd';
import { Col, Row, Space } from 'antd';
import { PendingReview, SpamCategory } from '../types';
import { getCategoryInfo, getConfidenceDotColor, getPriorityStatus, getPriorityText } from '../utils';

const { Text } = Typography;
const { Option } = Select;

interface ReviewQueueProps {
  filteredReviews: PendingReview[];
  selectedItem: PendingReview;
  searchTerm: string;
  filterPriority: string;
  filterCategory: string;
  spamCategories: SpamCategory[];
  onSearchChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onItemSelect: (item: PendingReview) => void;
}

const ReviewQueue: React.FC<ReviewQueueProps> = ({
  filteredReviews,
  selectedItem,
  searchTerm,
  filterPriority,
  filterCategory,
  spamCategories,
  onSearchChange,
  onPriorityChange,
  onCategoryChange,
  onItemSelect
}) => {
  return (
    <Col xs={24} lg={8} className='h-full overflow-auto'>
      <Card
        title={
          <div className='flex items-center gap-2'>
            <SafetyOutlined />
            Hàng đợi duyệt ({filteredReviews.length})
          </div>
        }
        styles={{ body: { flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' } }}
        className='h-full flex flex-col'
      >
        <Space direction='vertical' className='w-full' size='middle'>
          <Input
            placeholder='Tìm số hoặc mô tả...'
            prefix={<SearchOutlined />}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Row gutter={8}>
            <Col span={12}>
              <Select value={filterPriority} onChange={onPriorityChange} placeholder='Độ ưu tiên' className='w-full'>
                <Option value='all'>Tất cả</Option>
                <Option value='high'>Cao</Option>
                <Option value='medium'>Trung bình</Option>
                <Option value='low'>Thấp</Option>
              </Select>
            </Col>
            <Col span={12}>
              <Select value={filterCategory} onChange={onCategoryChange} placeholder='Danh mục' className='w-full'>
                <Option value='all'>Tất cả</Option>
                {spamCategories.map((category) => (
                  <Option key={category.value} value={category.value}>
                    {category.label}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
        </Space>

        <div className='mt-4 flex-1 overflow-auto'>
          <List
            dataSource={filteredReviews}
            renderItem={(item) => (
              <List.Item
                className={`cursor-pointer hover:bg-gray-50 rounded ${selectedItem.id === item.id ? 'shadow-sm' : ''} my-2 mr-2`}
                style={{
                  border: selectedItem.id === item.id ? '1px solid #eaeaea' : 'none'
                }}
                onClick={() => onItemSelect(item)}
              >
                <div className='w-full m-3'>
                  <div className='flex items-start justify-between mb-2'>
                    <Text strong>{item.number}</Text>
                    <div className='flex gap-1'>
                      <Badge status={getPriorityStatus(item.priority) as any} text={getPriorityText(item.priority)} />
                      {item.needMoreInfo && <Badge status='warning' text='Cần TT' />}
                    </div>
                  </div>
                  <div className='flex items-center gap-2 mb-2'>
                    <Tag color={getCategoryInfo(item.category, spamCategories).color}>
                      {getCategoryInfo(item.category, spamCategories).label}
                    </Tag>
                    <Tag>{item.reports} báo cáo</Tag>
                  </div>
                  <Text type='secondary' className='text-sm line-clamp-2 block mb-2'>
                    {item.description}
                  </Text>
                  <div className='flex items-center justify-between text-xs text-gray-500'>
                    <span>{new Date(item.submittedAt).toLocaleString('vi-VN')}</span>
                    <div className='flex items-center gap-1'>
                      <div className={`w-2 h-2 rounded-full ${getConfidenceDotColor(item.confidence)}`} />
                      <span>{item.confidence}%</span>
                    </div>
                  </div>
                </div>
              </List.Item>
            )}
          />
        </div>
      </Card>
    </Col>
  );
};

export default ReviewQueue;
