import React from 'react';
import { Col, Row } from 'antd';
import { Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { useDanhMuc } from '@/hooks';

export const TrafficIsland: React.FC = () => {
  const [TrafficIsland] = useDanhMuc([DanhMucEnums.TrafficIsland]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Loại đảo giao thông'
            placeholder='Chọn loại đảo giao thông'
            name='trafficIslandTypeId'
            options={TrafficIsland}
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
