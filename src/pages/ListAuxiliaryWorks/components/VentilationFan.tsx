import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const VentilationFan: React.FC = () => {
  const [VentilationFanType] = useDanhMuc([DanhMucEnums.VentilationFan]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Loại quạt'
            placeholder='Chọn loại quạt'
            name='fanTypeId'
            options={VentilationFanType}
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
            label='Công suất(kW)'
            name='power'
            placeholder='Nhập công suất'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Công suất', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Vận tốc gió(m/s)'
            name='windSpeed'
            placeholder='Nhập Vận tốc gió'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Vận tốc gió', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Lưu lượng gió(m3/h)'
            name='airFlow'
            placeholder='Nhập Lưu lượng gió'
            rules={[ruleDecimalNumber, { validator: validateBigger('Lưu lượng gió', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Điện áp hoạt động(v)'
            name='operatingVoltage'
            placeholder='Nhập điện áp hoạt động'
            rules={[ruleDecimalNumber, { validator: validateBigger('Điện áp hoạt động', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
