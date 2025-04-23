import React, { useEffect, useState } from 'react';
import { UploadOutlined } from '@ant-design/icons';
import { Button, Col, ColorPicker, Form, Image, Radio, Row, Space, Typography, Upload, message } from 'antd';
import { configFormView, typeArrow } from '../config';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';
import { ShapeSign, TypeSign } from '@/constants/common';
import { RoadMarkingsOptionType } from '@/constants/common';
import { categoryHttp } from '@/service';
import { ruleMaxLength } from '@/utilities/form/rules/common';

interface AddNewProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  typeAction: string;
}

export const AddNew: React.FC<AddNewProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction
}) => {
  const [formCreate] = Form.useForm();
  const [arrayField, setArrayField] = useState<any[]>(configFormView.LONGITUDINAL_SINGLE_LINE);
  const [valueRadio, setValueRadio] = useState(false);
  const [activeType, setActiveType] = useState<string>('LONGITUDINAL_SINGLE_LINE');
  const [color, setColor] = useState<string>('#000000');
  const [isCalculate, setIsCalculate] = useState<boolean>(false);
  const [isCalculate2, setIsCalculate2] = useState<boolean>(false);

  const onFinish = (values: any, isContinue: boolean) => {
    const saveData = {
      ...values,
      color: color,
      markingType: activeType,
      isDoubleLine: valueRadio
    };
    if (typeAction == 'edit') {
      saveData.id = setValueForm.id;
    }
    handleSubmit(saveData);
  };

  const onChange = (e: any) => {
    setValueRadio(e.target.value);
  };

  const handleColorChange = (value: any) => {
    const metaColor = value.metaColor;
    const hexColor = rgbToHex(metaColor.r, metaColor.g, metaColor.b);
    setColor(hexColor);
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1).toUpperCase();
  };

  const handleChangeType = (value: any) => {
    if (value == 'LONGITUDINAL_SINGLE_LINE') {
      setValueRadio(false);
    }
    if (value == 'LONGITUDINAL_DOUBLE_LINE') {
      setValueRadio(true);
    }
    if (value == 'DIAMOND_MARKING') {
      formCreate.setFieldsValue({
        frameSize: '1 x 2.5'
      });
    }
    setActiveType(value);
    setArrayField(configFormView[value]);
  };

  const onChangeMuiTenChiHuong = (value: any) => {
    const record = typeArrow.find((e: { value: any }) => e.value == value);
    formCreate.setFieldsValue({
      frameSize: record.size
    });
  };

  const onChangeCalculation = (value: any) => {
    setIsCalculate(value.target.checked);
  };

  const onChangeCalculation2 = (value: any) => {
    setIsCalculate2(value.target.checked);
  };

  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue(setValueForm);
      setColor(setValueForm.color);
      setValueRadio(setValueForm.isDoubleLine);
      setActiveType(setValueForm.markingType);
      setArrayField(configFormView[setValueForm.markingType]);
      setIsCalculate(setValueForm.segmentCalculation);
      setIsCalculate2(setValueForm.secondSegmentCalculation);
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='30%' cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values, false)}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={10} className='gap-3'>
            <Col span={24}>
              <Select
                required
                width='100%'
                label='Phân loại'
                placeholder='Chọn phân loại'
                name='markingType'
                options={RoadMarkingsOptionType}
                onChange={handleChangeType}
                defaultValue={activeType}
                allowClear={false}
              />
            </Col>
            <Col span={24}>
              <Input required label='Tên' name='name' placeholder='Nhập tên' rules={[ruleMaxLength(100)]} />
            </Col>
            {arrayField.find((e: any) => e === 'radio') && (
              <Col span={24}>
                <Radio.Group onChange={onChange} value={valueRadio}>
                  <Radio value={false}>Vạch đơn</Radio>
                  <Radio value={true}>Vạch đôi</Radio>
                </Radio.Group>
              </Col>
            )}
            {arrayField.find((e: any) => e === 'lineWidth2') && 'Vạch sơn trái'}
            {arrayField.find((e: any) => e === 'lineWidth') && (
              <Col span={24}>
                <Input required label='Chiều rộng (m)' name='width' placeholder='Nhập chiều rộng (m)' />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'length') && (
              <Col span={24}>
                <Input required label='Chiều dài (m)' name='length' placeholder='Nhập chiều dài (m)' />
              </Col>
            )}

            {arrayField.find((e: any) => e === 'lineWidth2') && (
              <Col span={24}>
                <Input
                  required
                  label='Chiều rộng 1 đoạn (m)'
                  name='segmentWidth'
                  placeholder='Nhập chiều rộng 1 đoạn (m)'
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'isCalculate') && (
              <Col span={24}>
                <Checkbox name='segmentCalculation' label='Tính số đoạn' onChange={onChangeCalculation} />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'lineLength') && isCalculate && (
              <Col span={24}>
                <Input
                  required
                  label='Chiều dài 1 đoạn (m)'
                  name='segmentLength'
                  placeholder='Nhập chiều dài 1 đoạn (m)'
                  rules={[
                    {
                      pattern: /^[+]?\d+(\.\d+)?$/,
                      message: 'Chỉ được nhập số và có thể là số thập phân!'
                    }
                  ]}
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'distance') && isCalculate && (
              <Col span={24}>
                <Input
                  required
                  label='Khoảng cách giữa 2 đoạn (m)'
                  name='segmentGap'
                  placeholder='Nhập khoảng cách giữa 2 đoạn (m)'
                  rules={[
                    {
                      pattern: /^[+]?\d+(\.\d+)?$/,
                      message: 'Chỉ được nhập số và có thể là số thập phân!'
                    }
                  ]}
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'lineWidth2') && 'Vạch sơn phải'}
            {arrayField.find((e: any) => e === 'lineWidth2') && (
              <Col span={24}>
                <Input
                  required
                  label='Chiều rộng (m)'
                  name='secondWidth'
                  placeholder='Nhập chiều rộng (m)'
                  rules={[
                    {
                      pattern: /^[+]?\d+(\.\d+)?$/,
                      message: 'Chỉ được nhập số và có thể là số thập phân!'
                    }
                  ]}
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'isCalculate2') && (
              <Col span={24}>
                <Checkbox name='secondSegmentCalculation' label='Tính số đoạn' onChange={onChangeCalculation2} />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'distance2') && isCalculate2 && (
              <Col span={24}>
                <Input
                  required
                  label='Khoảng cách giữa 2 vạch sơn trái - phải (m)'
                  name='distanceBetweenLines'
                  placeholder='Nhập khoảng cách giữa 2 vạch sơn trái - phải (m)'
                  rules={[
                    {
                      pattern: /^[+]?\d+(\.\d+)?$/,
                      message: 'Chỉ được nhập số và có thể là số thập phân!'
                    }
                  ]}
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'directionalType') && (
              <Col span={24}>
                <Select
                  required
                  width='100%'
                  label='Loại vạch mũi tên chỉ hướng'
                  placeholder='Chọn loại vạch mũi tên chỉ hướng'
                  name='arrowType'
                  options={typeArrow}
                  onChange={onChangeMuiTenChiHuong}
                  allowClear={false}
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'frameSize') && (
              <Col span={24}>
                <Input
                  required
                  disabled
                  label='Kích thước khung sơn (m)'
                  name='frameSize'
                  placeholder='Nhập kích thước khung sơn (m)'
                />
              </Col>
            )}
            <Col span={24}>
              <div className='flex items-center gap-3'>
                <Typography.Title level={5} style={{ marginBottom: 0, marginTop: 0 }}>
                  Chọn màu
                </Typography.Title>
                <ColorPicker defaultValue='#000000' onChange={handleColorChange} value={color} />
              </div>
            </Col>
            <Col span={24}>
              <Textarea label='Mô tả' name='description' rows={4} placeholder='Nhập mô tả'></Textarea>
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
