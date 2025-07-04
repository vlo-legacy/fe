import React from 'react';
import { SafetyOutlined } from '@ant-design/icons';
import { Badge, Col, List, Progress, Row, Space, Typography } from 'antd';
import { Empty } from 'antd';
import { PendingReview } from '../../types';

const { Title, Text } = Typography;

interface AnalysisTabProps {
  selectedItem: PendingReview;
}

const AnalysisTab: React.FC<AnalysisTabProps> = ({ selectedItem }) => {
  return (
    <Row gutter={24} className='!m-0'>
      <Col xs={24} md={12}>
        <Title level={5}>Số tương tự</Title>
        {selectedItem.similarNumbers.length > 0 ? (
          <List
            dataSource={selectedItem.similarNumbers}
            renderItem={(similar) => (
              <List.Item>
                <div className='flex items-center justify-between w-full p-3 border rounded hover:bg-gray-50 transition-colors'>
                  <Text strong>{similar.number}</Text>
                  <div className='flex items-center gap-2'>
                    <Progress percent={similar.similarity} size='small' className='w-20' />
                    <Text strong>{similar.similarity}%</Text>
                  </div>
                </div>
              </List.Item>
            )}
          />
        ) : (
          <Empty
            image={<SafetyOutlined className='text-4xl text-gray-300' />}
            description='Không tìm thấy số tương tự'
          />
        )}
      </Col>

      <Col xs={24} md={12}>
        <Title level={5}>Phân tích rủi ro</Title>
        <Space direction='vertical' className='w-full'>
          <div className='flex items-center justify-between p-3 border rounded'>
            <Text strong>Mức độ nguy hiểm:</Text>
            <Badge status='error' text='Cao' />
          </div>
          <div className='flex items-center justify-between p-3 border rounded'>
            <Text strong>Khả năng lây lan:</Text>
            <Badge status='warning' text='Trung bình' />
          </div>
          <div className='flex items-center justify-between p-3 border rounded'>
            <Text strong>Tác động người dùng:</Text>
            <Badge status='error' text='Nghiêm trọng' />
          </div>
          <div className='flex items-center justify-between p-3 border rounded'>
            <Text strong>Độ tin cậy báo cáo:</Text>
            <Badge status='success' text='Cao' />
          </div>
        </Space>
      </Col>
    </Row>
  );
};

export default AnalysisTab;
