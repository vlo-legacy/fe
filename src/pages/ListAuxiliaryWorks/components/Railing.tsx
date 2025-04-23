import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const Railing: React.FC = () => {
  const [RailingType] = useDanhMuc([DanhMucEnums.Railing]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại lan can'
            placeholder='Chọn loại lan can'
            name='handrailTypeId'
            options={RailingType}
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
            label='Chiều dài(m)'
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
            label='Chiều cao(m)'
            name='height'
            placeholder='Nhập chiều cao'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều cao', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Khoảng hở tịnh giữa các cấu kiện(mm)'
            name='gap'
            placeholder='Nhập khoảng hở'
            rules={[ruleDecimalNumber, { validator: validateBigger('Khoảng hở', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
