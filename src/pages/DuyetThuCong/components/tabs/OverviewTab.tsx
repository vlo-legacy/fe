import React from 'react';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Col, Descriptions, List, Progress, Row, Space, Typography } from 'antd';
import { spamCategories } from '../../data';
import { PendingReview } from '../../types';
import { getCategoryInfo, getConfidenceColor, getPriorityStatus, getPriorityText } from '../../utils';

const { Title, Text } = Typography;

interface OverviewTabProps {
  selectedItem: PendingReview;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ selectedItem }) => {
  return (
    <Row gutter={24} className='!m-0'>
      <Col xs={24} md={12}>
        <Space direction='vertical' className='w-full' size='large'>
          <div>
            <Title level={5}>Thông tin cơ bản</Title>
            <Descriptions column={1} size='small'>
              <Descriptions.Item label='Số điện thoại'>{selectedItem.number}</Descriptions.Item>
              <Descriptions.Item label='Danh mục'>
                <span style={{ color: getCategoryInfo(selectedItem.category, spamCategories).color }}>
                  {getCategoryInfo(selectedItem.category, spamCategories).label}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label='Độ ưu tiên'>
                <span
                  style={{
                    color:
                      getPriorityStatus(selectedItem.priority) === 'error'
                        ? '#ff4d4f'
                        : getPriorityStatus(selectedItem.priority) === 'warning'
                          ? '#faad14'
                          : '#52c41a'
                  }}
                >
                  {getPriorityText(selectedItem.priority)}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label='Số báo cáo'>{selectedItem.reports}</Descriptions.Item>
            </Descriptions>
          </div>

          <div>
            <Title level={5}>Mô tả chi tiết</Title>
            <div className='bg-gray-50 p-4 rounded-lg'>
              <Text>{selectedItem.description}</Text>
            </div>
          </div>

          {selectedItem.needMoreInfo && selectedItem.requestedInfo && (
            <div>
              <Title level={5} className='text-orange-600'>
                Thông tin đã yêu cầu
              </Title>
              <List
                dataSource={selectedItem.requestedInfo}
                renderItem={(info) => (
                  <List.Item>
                    <div className='flex items-start gap-2'>
                      <ExclamationCircleOutlined className='text-orange-500 mt-1' />
                      <Text type='secondary'>{info}</Text>
                    </div>
                  </List.Item>
                )}
              />
            </div>
          )}
        </Space>
      </Col>

      <Col xs={24} md={12}>
        <Space direction='vertical' className='w-full' size='large'>
          <div>
            <Title level={5}>Độ tin cậy AI</Title>
            <div className='space-y-3'>
              <div className='flex justify-between items-center'>
                <Text>Spam Score:</Text>
                <Text strong className={getConfidenceColor(selectedItem.confidence)}>
                  {selectedItem.confidence}%
                </Text>
              </div>
              <Progress percent={selectedItem.confidence} showInfo={false} />
              <Text type='secondary' className='text-xs'>
                Dựa trên {selectedItem.reports} báo cáo và pattern analysis
              </Text>
            </div>
          </div>

          <div>
            <Title level={5}>Pattern cuộc gọi</Title>
            <Descriptions column={1} size='small'>
              <Descriptions.Item label='Tần suất'>{selectedItem.callPattern.frequency}</Descriptions.Item>
              <Descriptions.Item label='Thời lượng TB'>{selectedItem.callPattern.duration}</Descriptions.Item>
              <Descriptions.Item label='Khung giờ'>{selectedItem.callPattern.timeRange}</Descriptions.Item>
            </Descriptions>
          </div>
        </Space>
      </Col>
    </Row>
  );
};

export default OverviewTab;
