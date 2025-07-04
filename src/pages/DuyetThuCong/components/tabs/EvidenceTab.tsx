import React from 'react';
import { AudioOutlined, EyeOutlined, FileTextOutlined, PictureOutlined } from '@ant-design/icons';
import { Button, Card, Image, List, Tag, Typography } from 'antd';
import { PendingReview } from '../../types';

const { Title, Text } = Typography;

interface EvidenceTabProps {
  selectedItem: PendingReview;
}

const EvidenceTab: React.FC<EvidenceTabProps> = ({ selectedItem }) => {
  const getEvidenceTypeIcon = (type: string) => {
    switch (type) {
      case 'audio':
        return <AudioOutlined className='text-blue-600' />;
      case 'transcript':
        return <FileTextOutlined className='text-green-600' />;
      case 'screenshot':
        return <PictureOutlined className='text-purple-600' />;
      default:
        return <FileTextOutlined />;
    }
  };

  const getEvidenceTypeLabel = (type: string) => {
    switch (type) {
      case 'audio':
        return 'Ghi âm';
      case 'transcript':
        return 'Phiên âm';
      case 'screenshot':
        return 'Ảnh chụp';
      default:
        return type;
    }
  };

  return (
    <div>
      <Title level={5}>Bằng chứng thu thập được</Title>
      <List
        dataSource={selectedItem.evidence}
        renderItem={(item) => (
          <List.Item>
            <Card className='w-full hover:bg-gray-50 transition-colors'>
              <div className='flex items-center justify-between mb-3'>
                <div className='flex items-center gap-2'>
                  {getEvidenceTypeIcon(item.type)}
                  <Text strong className='capitalize'>
                    {getEvidenceTypeLabel(item.type)}
                  </Text>
                  {item.duration && <Tag>{item.duration}</Tag>}
                </div>
                <Button size='small' icon={<EyeOutlined />}>
                  Xem chi tiết
                </Button>
              </div>
              {item.content && (
                <div className='bg-blue-50 p-3 rounded border-l-4 border-l-blue-200 mb-3'>
                  <Text type='secondary'>&ldquo;{item.content}&rdquo;</Text>
                </div>
              )}
              {item.url && item.type === 'screenshot' && (
                <Image
                  src={item.url || '/placeholder.svg'}
                  alt='Evidence screenshot'
                  className='rounded border max-w-full h-40 object-cover'
                />
              )}
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default EvidenceTab;
