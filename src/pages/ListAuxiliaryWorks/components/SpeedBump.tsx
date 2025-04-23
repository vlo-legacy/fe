import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const SpeedBump: React.FC = (props: any) => {
  const [options] = useDanhMuc([`${props?.type || 'speed-bump'}-type`]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại gồ giảm tốc'
            placeholder='Chọn loại gồ giảm tốc'
            name='subTypeId'
            options={options}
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
            label='Chiều dài (m)'
            name='length'
            placeholder='Nhập chiều dài'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều rộng (m)'
            name='width'
            placeholder='Nhập chiều rộng'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều cao lớn nhất tính từ mặt đường (m)'
            name='maxHeight'
            placeholder='Nhập chiều cao lớn nhất tính từ mặt đường (m)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều cao lớn nhất tính từ mặt đường', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
