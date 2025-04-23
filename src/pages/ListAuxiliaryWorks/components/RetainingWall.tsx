import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks/useDanhMuc';

export const RetainingWall: React.FC = () => {
  const [RetainingWall] = useDanhMuc([DanhMucEnums.RetainingWall]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại tường chắn'
            placeholder='Chọn loại tường chắn'
            name='subTypeId'
            options={RetainingWall}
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
            label='Chiều dài'
            name='length'
            placeholder='Nhập chiều dài'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều rộng'
            name='width'
            placeholder='Nhập chiều rộng'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều cao'
            name='height'
            placeholder='Nhập chiều cao'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều cao', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
