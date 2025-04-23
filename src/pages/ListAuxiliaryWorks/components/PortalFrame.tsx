import React from 'react';
import { Col, Row } from 'antd';
import { Input } from '@/components/Atoms';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';

export const PortalFrame: React.FC = () => {
  return (
    <div className='flex flex-col gap-2 '>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều cao'
            name='height'
            placeholder='Nhập chiều cao (m)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều cao', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều dài'
            name='length'
            placeholder='Nhập chiều dài (m)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
