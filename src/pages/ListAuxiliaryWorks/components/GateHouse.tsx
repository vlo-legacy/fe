import React from 'react';
import { Col, Row } from 'antd';
import { GateHouseType } from '../config';
import { Select } from '@/components/Atoms';

export const GateHouse: React.FC = () => {
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Loại nhà gác'
            placeholder='Chọn loại nhà gác'
            name='guardHouseType'
            options={GateHouseType}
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
    </div>
  );
};
