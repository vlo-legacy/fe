import React from 'react';
import { Col, Row } from 'antd';
import { ColumnCharacteristics } from '../config';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const SignPost: React.FC = () => {
  const [SignPost] = useDanhMuc([DanhMucEnums.SignPost]);

  return (
    <div className='flex flex-col gap-2 '>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Loại cột biển báo'
            placeholder='Chọn loại cột biển báo'
            name='signPostTypeId'
            options={SignPost}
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
          <Select
            label='Đặc điểm cột'
            placeholder='Chọn Đặc điểm cột'
            name='postColumnFeature'
            options={ColumnCharacteristics}
            allowClear={true}
            showSearch={true}
            required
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
