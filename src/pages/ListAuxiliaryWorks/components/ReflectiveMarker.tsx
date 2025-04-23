import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { ReflectiveMarkerActiveField } from '../config';
import { Input, Select } from '@/components/Atoms';
import { StaticConfigEnums } from '@/constants/enums';
import { useStaticConfig } from '@/hooks/useStaticConfig';

export const ReflectiveMarker: React.FC = () => {
  const form = Form.useFormInstance();
  const attachedObject = Form.useWatch('attachedObject', form);
  const shape = Form.useWatch('shape', form);

  const [activeField, setActiveField] = useState<any>({});
  const [Color] = useStaticConfig([StaticConfigEnums.Color]);
  const [Shape] = useStaticConfig([StaticConfigEnums.Shape]);
  const [AttachedObject] = useStaticConfig([StaticConfigEnums.AttachedObject]);

  const renderOption = (type: string) => {
    const check = activeField?.[type];
    if (!check || !ReflectiveMarkerActiveField[check]) return null;
    const arr = ReflectiveMarkerActiveField[check];
    if (!arr) return;
    const colWitdh = arr.length > 0 ? 24 / arr.length : 24;
    return arr.map((input: any, index: number) => (
      <Col key={index} xxl={colWitdh} xl={colWitdh} sm={colWitdh}>
        <Input label={input.label} placeholder={input.placeholder} name={input.name} required />
      </Col>
    ));
  };
  const handleChangeType = (type: string, value: any) => {
    setActiveField({ ...activeField, [type]: value });
  };

  useEffect(() => {
    setActiveField({ OBJECT: attachedObject, SHAPE: shape });
  }, [attachedObject, shape]);

  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Màu sắc'
            placeholder='Chọn màu sắc'
            name='color'
            options={Color}
            allowClear={true}
            showSearch={true}
            required
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Đối tượng gắn kèm'
            placeholder='Chọn đối tượng gắn kèm'
            name='attachedObject'
            options={AttachedObject}
            allowClear={true}
            showSearch={true}
            required
            onChange={(value) => handleChangeType('OBJECT', value)}
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>{renderOption('OBJECT')}</Row>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Hình dạng'
            placeholder='Chọn hình dạng'
            name='shape'
            options={Shape}
            allowClear={true}
            showSearch={true}
            onChange={(value) => handleChangeType('SHAPE', value)}
            required
          />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>{renderOption('SHAPE')}</Row>
    </div>
  );
};
