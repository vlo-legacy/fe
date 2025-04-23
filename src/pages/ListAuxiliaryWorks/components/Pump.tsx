import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';
import { ruleMaxLength } from '@/utilities/form/rules/common';

export const Pump: React.FC = () => {
  const [PumpType] = useDanhMuc([DanhMucEnums.Pump]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại máy bơm'
            placeholder='Chọn loại máy bơm'
            name='pumpTypeId'
            options={PumpType}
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
            label='Công suất(kW/HP)'
            name='power'
            placeholder='Nhập công suất'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Công suất', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Lưu lượng bơm(m3/h)'
            name='flowRate'
            placeholder='Nhập lưu lượng bơm'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Lưu lượng bơm', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Áp suất(Pa)'
            name='pressure'
            placeholder='Nhập áp suất'
            rules={[ruleDecimalNumber, { validator: validateBigger('Áp suất', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Điện áp hoạt động(v)'
            name='operatingVoltage'
            placeholder='Nhập điện áp hoạt động'
            rules={[ruleDecimalNumber, { validator: validateBigger('Điện áp hoạt động', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Nguồn điện sử dụng'
            name='powerSource'
            placeholder='Nhập Nguồn điện sử dụng'
            rules={[ruleMaxLength(100)]}
          />
        </Col>
      </Row>
    </div>
  );
};
