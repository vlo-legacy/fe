import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { useDanhMuc } from '@/hooks/useDanhMuc';
import { ruleMaxLength } from '@/utilities/form/rules/common';

export const KmColumn: React.FC = () => {
  const [KmColumn] = useDanhMuc([DanhMucEnums.KmColumn]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại cột KM '
            placeholder='Chọn loại cột KM'
            name='subTypeId'
            options={KmColumn}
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
            label='Nội dung ghi trên cột KM'
            name='content'
            placeholder='Nhập nội dung ghi trên cột KM'
            rules={[ruleMaxLength(1000)]}
          />
        </Col>
      </Row>
    </div>
  );
};
