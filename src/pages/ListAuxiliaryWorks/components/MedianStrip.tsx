import React from 'react';
import { Col, Row } from 'antd';
import { UsageStatusType } from '../config';
import { Input, Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateBigger } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';
import { ruleMaxLength } from '@/utilities/form/rules/common';

export const MedianStrip: React.FC = () => {
  const [MedianStripType] = useDanhMuc([DanhMucEnums.MedianStrip]);
  const [FenceType] = useDanhMuc([DanhMucEnums.Fence]);
  const [CurbType] = useDanhMuc([DanhMucEnums.Curb]);

  return (
    <div className='flex flex-col gap-2 '>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại lan can phòng hộ'
            placeholder='Chọn loại lan can phòng hộ'
            name='medianStripTypeId'
            options={MedianStripType}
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
            label='Hiện trạng sử dụng'
            placeholder='Chọn hiện trạng sử dụng'
            name='usageStatus'
            options={UsageStatusType}
            allowClear={true}
            showSearch={true}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều dài(m)'
            name='length'
            placeholder='Nhập chiều dài (m)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input
            label='Chiều rộng(m)'
            name='width'
            placeholder='Nhập chiều rộng (m)'
            required
            rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại rào chắn'
            placeholder='Chọn loại rào chắn'
            name='fenceTypeId'
            options={FenceType}
            allowClear={true}
            showSearch={true}
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Chủng loại bó vỉa'
            placeholder='Chọn chủng loại bó vỉa'
            name='curbTypeId'
            options={CurbType}
            allowClear={true}
            showSearch={true}
            fieldNames={{
              value: 'id',
              label: 'name'
            }}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Input
            label='Kích thước bó vỉa'
            name='curbSize'
            placeholder='Nhập Kích thước bó vỉa'
            rules={[ruleMaxLength(100)]}
          />
        </Col>
      </Row>
    </div>
  );
};
