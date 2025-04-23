import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { useDanhMuc } from '@/hooks/useDanhMuc';
import { ruleMaxLength } from '@/utilities/form/rules/common';

export const RoadBoundaryMarker: React.FC = () => {
  const [RoadBoundaryMarker] = useDanhMuc([DanhMucEnums.RoadBoundaryMarker]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại cột mốc lộ giới '
            placeholder='Chọn loại cột mốc lộ giới'
            name='subTypeId'
            options={RoadBoundaryMarker}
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
            label='Nội dung ghi trên cột mốc'
            name='content'
            placeholder='Nhập nội dung ghi trên cột mốc'
            rules={[ruleMaxLength(1000)]}
          />
        </Col>
      </Row>
    </div>
  );
};
