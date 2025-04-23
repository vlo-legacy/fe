import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';
import { ruleMaxLength } from '@/utilities/form/rules/common';

export const TurningLane: React.FC = () => {
  const [RoadStructure] = useDanhMuc([DanhMucEnums.RoadStructure]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Input label='Tên lối rẽ' name='name' placeholder='Nhập tên lối rẽ' required rules={[ruleMaxLength(100)]} />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều rộng(m)'
            name='width'
            placeholder='Nhập chiều rộng'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Góc nghiêng(độ)'
            name='angle'
            placeholder='Nhập góc nghiêng'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Kết cấu mặt đường'
            placeholder='Chọn kết cấu mặt đường'
            name='roadStructureId'
            options={RoadStructure}
            allowClear={true}
            showSearch={true}
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Tổ chức giao thông'
            name='trafficOrganization'
            placeholder='Nhập Tổ chức giao thông'
            rules={[ruleMaxLength(1000)]}
          />
        </Col>
      </Row>
    </div>
  );
};
