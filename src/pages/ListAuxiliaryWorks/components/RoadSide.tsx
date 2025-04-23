import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const RoadSide: React.FC = () => {
  const [categoryRoadSide] = useDanhMuc([DanhMucEnums.RoadSide]);
  return (
    <div className='flex flex-col gap-2 '>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại lề đường '
            placeholder='Chọn loại lề đường '
            name='subTypeId'
            options={categoryRoadSide}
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
            label='Chiều dài'
            name='length'
            placeholder='Nhập chiều dài (m)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều rộng'
            name='width'
            placeholder='Nhập chiều rộng (m)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
