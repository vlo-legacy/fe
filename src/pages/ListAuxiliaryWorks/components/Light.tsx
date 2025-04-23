import React from 'react';
import { Col, Row } from 'antd';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';

export const Light: React.FC = () => {
  const [LightType] = useDanhMuc([DanhMucEnums.Light]);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại đèn'
            placeholder='Chọn loại đèn'
            name='lightTypeId'
            options={LightType}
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
            label='Công suất(W)'
            name='power'
            placeholder='Nhập công suất'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Công suất', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Điện áp hoạt động(V)'
            name='operatingVoltage'
            placeholder='Nhập Điện áp hoạt động'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Điện áp hoạt động', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Nhiệt độ màu(K)'
            name='colorTemperature'
            placeholder='Nhập Nhiệt độ màu'
            rules={[ruleDecimalNumber, { validator: validateBigger('Nhiệt độ màu', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Độ rọi(lx)'
            name='illuminance'
            placeholder='Nhập độ rọi'
            rules={[ruleDecimalNumber, { validator: validateBigger('Độ rọi', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Hiệu suất phát sáng(lm/W)'
            name='luminousEfficacy'
            placeholder='Nhập Hiệu suất phát sáng'
            rules={[ruleDecimalNumber, { validator: validateBigger('Hiệu suất phát sáng', 0) }]}
          />
        </Col>
      </Row>
    </div>
  );
};
