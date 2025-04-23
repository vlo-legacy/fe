import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';
import { toKebabCase } from '@/utilities/common';

export const SideSlope: React.FC = (props: any) => {
  const [subTypeOptions, structureOptions] = useDanhMuc([
    `${props?.type || toKebabCase('SideSlope')}-type`,
    `${props?.type || toKebabCase('SideSlope')}-structure`
  ]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại taluy'
            placeholder='Chọn loại taluy'
            name='subTypeId'
            options={subTypeOptions}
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
          <Select
            label='Kết cấu taluy'
            placeholder='Chọn kết cấu taluy'
            name='structureId'
            options={structureOptions}
            allowClear={true}
            showSearch={true}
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
            label='Chiều dài (m)'
            name='length'
            placeholder='Nhập chiều dài'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input label='Chiều rộng (m)' name='width' placeholder='Nhập chiều rộng' />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input label='Chiều cao/sâu' name='height' placeholder='Nhập chiều cao/sâu' />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input label='Góc nghiêng' name='angle' placeholder='Nhập góc nghiêng' />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input label='Tỷ lệ độ dốc' name='gradient' placeholder='Nhập tỷ lệ độ dốc' />
        </Col>
      </Row>
    </div>
  );
};
