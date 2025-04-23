import React from 'react';
import { Col, Row } from 'antd';
import { BearingPosition } from '../config';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';
import { ruleMaxLength } from '@/utilities/form/rules/common';

export const Girder: React.FC = () => {
  const [GirderType] = useDanhMuc([DanhMucEnums.Curb]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Loại dầm cầu'
            placeholder='Chọn loại dầm cầu'
            name='beamTypeId'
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
            label='Chiều cao(m)'
            name='height'
            placeholder='Nhập chiều cao'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều cao', 0) }]}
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
          <Select
            label='Vị trí chịu lực'
            placeholder='Chọn vị trí chịu lực'
            name='loadBearingPosition'
            options={BearingPosition}
            allowClear={true}
            showSearch={true}
            required
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Khoảng cách giữa các dầm(m)'
            name='beamSpacing'
            placeholder='Nhập khoảng cách giữa các dầm'
            rules={[ruleDecimalNumber, { validator: validateBigger('Khoảng cách giữa các dầm', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Vị trí lắp đặt dầm'
            placeholder='Chọn vị trí lắp đặt dầm'
            name='installationPosition'
            required
            rules={[ruleMaxLength(100)]}
          />
        </Col>
      </Row>
    </div>
  );
};
