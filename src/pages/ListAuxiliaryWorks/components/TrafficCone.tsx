import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const TrafficCone: React.FC = () => {
  const [categoryTrafficCone] = useDanhMuc([DanhMucEnums.TrafficCone]);
  return (
    <div className='flex flex-col gap-2 '>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại cọc tiêu'
            placeholder='Chọn loại cọc tiêu'
            name='subTypeId'
            options={categoryTrafficCone}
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
            label='Số lượng cọc tiêu'
            name='quantity'
            placeholder='Nhập số lượng cọc tiêu'
            required
            rules={[{ validator: validateBigger('Số lượng cọc tiêu', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Số lượng mặt phản quang'
            name='reflectiveEyesNumber'
            placeholder='Nhập số lượng mặt phản quang'
            rules={[{ validator: validateBigger('Số lượng cọc tiêu', 0) }]}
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
