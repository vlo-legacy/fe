import React from 'react';
import { Col, Row } from 'antd';
import { CantileverArm } from '../config';
import { Input, Select } from '@/components/Atoms';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';

export const ExtensionPole: React.FC = () => {
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều dài(m)'
            name='length'
            placeholder='Nhập chiều dài'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều cao(m)'
            name='height'
            placeholder='Nhập chiều cao'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều cao', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Chiều cần vươn'
            placeholder='Chọn chiều cần vươn'
            name='extensionDirection'
            options={CantileverArm}
            allowClear={true}
            showSearch={true}
            required
          />
        </Col>
      </Row>
    </div>
  );
};
