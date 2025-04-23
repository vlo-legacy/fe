import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const Luminescent: React.FC = () => {
  const [LuminescentType] = useDanhMuc([DanhMucEnums.Luminescent]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Loại phát quang'
            placeholder='Chọn loại phát quang'
            name='clearingTypeId'
            options={LuminescentType}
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
            label='Diện tích(m2)'
            name='area'
            placeholder='Nhập diện tích'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Diện tích', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
