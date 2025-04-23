import React from 'react';
import { Col, Row } from 'antd';
import { Input } from '@/components/Atoms';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';

export const ReflectiveStud: React.FC = () => {
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều dài (m)'
            name='length'
            placeholder='Nhập chiều dài'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
