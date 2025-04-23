import React from 'react';
import { Col, Row } from 'antd';
import { BearingPosition } from '../config';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';
import { ruleMaxLength } from '@/utilities/form/rules/common';

export const BridgeDeck: React.FC = () => {
  const [GirderType] = useDanhMuc([DanhMucEnums.Curb]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Kết cấu bản mặt cầu'
            placeholder='Chọn kết cấu bản mặt cầu'
            name='structureTypeId'
            options={GirderType}
            allowClear={true}
            showSearch={true}
            required
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
      </Row>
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
            label='Chiều dày(m)'
            name='thickness'
            placeholder='Nhập chiều dày'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dày', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều rộng(m)'
            name='width'
            placeholder='Nhập chiều rộng'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Vị trí bản mặt cầu'
            placeholder='Chọn vị trí bản mặt cầu'
            name='positionBridgeDeck'
            required
            rules={[ruleMaxLength(100)]}
          />
        </Col>
      </Row>
    </div>
  );
};
