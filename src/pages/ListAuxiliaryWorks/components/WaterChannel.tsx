import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const WaterChannel: React.FC = () => {
  const [WaterChannel] = useDanhMuc([DanhMucEnums.WaterChannel]);
  const [StructureChannel] = useDanhMuc([DanhMucEnums.StructureChannel]);

  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại rãnh nước'
            placeholder='Chọn loại rãnh nước'
            name='channelTypeId'
            options={WaterChannel}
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
            label='Kết cấu rãnh nước'
            placeholder='Chọn Kết cấu rãnh nước'
            name='channelStructureId'
            options={StructureChannel}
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
            label='Chiều dài'
            name='length'
            placeholder='Nhập chiều dài'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều rộng'
            name='width'
            placeholder='Nhập chiều rộng'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
