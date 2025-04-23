import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { useDanhMuc } from '@/hooks';
import { ruleMaxLength } from '@/utilities/form/rules/common';

export const Manhole: React.FC = () => {
  const [Manhole] = useDanhMuc([DanhMucEnums.Manhole]);

  return (
    <div className='flex flex-col gap-2 '>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại hố ga'
            placeholder='Chọn loại hố ga'
            name='manholeTypeId'
            options={Manhole}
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
          <Input label='Kích thước' name='size' placeholder='Nhập kích thước' required rules={[ruleMaxLength(100)]} />
        </Col>
      </Row>
    </div>
  );
};
