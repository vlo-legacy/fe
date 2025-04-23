import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';
import { ruleMaxLength } from '@/utilities/form/rules/common';

export const SteelFrame: React.FC = () => {
  const [SteelFrameType] = useDanhMuc([DanhMucEnums.SteelFrame]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại khung thép'
            placeholder='Chọn loại khung thép'
            name='steelFrameTypeId'
            options={SteelFrameType}
            allowClear={true}
            showSearch={true}
            required
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Tên khung'
            name='frameName'
            placeholder='Nhập Tên khung'
            required
            rules={[ruleMaxLength(100)]}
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
            label='Chiều rộng(m)'
            name='width'
            placeholder='Nhập chiều rộng'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều dày(m)'
            name='thickness'
            placeholder='Nhập chiều dày'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dày', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Vật liệu thép'
            name='steelMaterial'
            placeholder='Nhập vật liệu thép'
            required
            rules={[ruleMaxLength(100)]}
          />
        </Col>
      </Row>
    </div>
  );
};
