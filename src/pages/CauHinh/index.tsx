import React, { useState } from 'react';
import { BellOutlined } from '@ant-design/icons';
import { Segmented } from 'antd';
import { Container } from '@/components/Atoms';
import CauHinhTemplate from '@/pages/CauHinhTemplate';

const CauHinh: React.FC = () => {
  const tabs = [
    {
      key: 'thong-bao',
      label: (
        <>
          <BellOutlined /> Mẫu thông báo
        </>
      ),
      children: <CauHinhTemplate />
    },
    {
      key: 'bao-mat',
      label: <>Bảo mật</>,
      children: <div>Bảo mật config (coming soon)</div>
    }
  ];

  const [activeKey, setActiveKey] = useState('thong-bao');

  return (
    <Container>
      <div className='flex flex-col h-full'>
        <div>
          <Segmented
            options={tabs.map((tab) => ({ label: tab.label, value: tab.key }))}
            value={activeKey}
            onChange={setActiveKey}
            className='m-3'
          />
        </div>

        <div className='flex-1 overflow-auto'>{tabs.find((tab) => tab.key === activeKey)?.children}</div>
      </div>
    </Container>
  );
};

export default CauHinh;
