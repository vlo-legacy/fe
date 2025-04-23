import React from 'react';
import { Col, Row } from 'antd';
import { Input } from '@/components/Atoms';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';

export const AntiCollisionBarrier: React.FC = () => {
  return (
    <div className='flex flex-col gap-2 '>
      <Row gutter={[8, 8]}>
        <Col xxl={8} xl={8} sm={8}>
          <Input
            label='Chiều dài(mm)'
            name='length'
            placeholder='Nhập chiều dài (mm)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
        <Col xxl={8} xl={8} sm={8}>
          <Input
            label='Chiều rộng(mm)'
            name='width'
            placeholder='Nhập chiều rộng (mm)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
        <Col xxl={8} xl={8} sm={8}>
          <Input
            label='Chiều cao(mm)'
            name='height'
            placeholder='Nhập chiều cao (mm)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều cao', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
