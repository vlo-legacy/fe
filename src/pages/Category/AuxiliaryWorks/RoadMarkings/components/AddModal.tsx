import React, { useEffect, useState } from 'react';
import { Col, ColorPicker, Form, Radio, Row, Typography } from 'antd';
import { configFormView } from '../config';
import { FormAddModal } from '../types';
import { Button, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';
import { RoadMarkingsOptionType } from '@/constants/common';

interface AddModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  onSave: (values: FormAddModal) => void;
  setValueForm?: any;
  children?: React.ReactNode;
}

export const AddModal: React.FC<AddModalProps> = ({ open, onCancel, title, onSave, setValueForm }) => {
  const [formCreate] = Form.useForm();
  const [activeType, setActiveType] = useState<string>('LONGITUDINAL_SINGLE_LINE');
  const [arrayField, setArrayField] = useState<any[]>(configFormView.LONGITUDINAL_SINGLE_LINE);
  const [valueRadio, setValueRadio] = useState(1);

  const onChange = (e: any) => {
    setValueRadio(e.target.value);
  };
  const onFinish = (values: FormAddModal) => {
    onSave(values);
    formCreate.resetFields();
  };
  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue(setValueForm);
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);
  const handleChangeType = (value: any) => {
    setActiveType(value);
    setArrayField(configFormView[value]);
  };

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='30%' cancelText='Hủy' footer={null}>
      <Form form={formCreate} onFinish={(values) => onFinish(values)}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={10} className='gap-3'>
            <Col span={24}>
              <Select
                width='100%'
                label='Phân loại'
                placeholder='Chọn phân loại'
                name='type'
                options={RoadMarkingsOptionType}
                onChange={handleChangeType}
                defaultValue={activeType}
              />
            </Col>
            <Col span={24}>
              <Input
                required
                label='Tên'
                name='name'
                placeholder='Nhập tên'
                rules={[
                  {
                    max: 100,
                    message: 'Tối đa 100 ký tự'
                  }
                ]}
              />
            </Col>
            {arrayField.find((e: any) => e === 'radio') && (
              <Col span={24}>
                <Radio.Group onChange={onChange} value={valueRadio}>
                  <Radio value={1}>Vạch đơn</Radio>
                  <Radio value={2}>Vạch đôi</Radio>
                </Radio.Group>
              </Col>
            )}
            {arrayField.find((e: any) => e === 'lineWidth2') && 'Vạch sơn trái'}
            {arrayField.find((e: any) => e === 'lineWidth') && (
              <Col span={24}>
                <Input required label='Chiều rộng (m)' name='lineWidth' placeholder='Nhập chiều rộng (m)' />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'length') && (
              <Col span={24}>
                <Input required label='Chiều dài (m)' name='length' placeholder='Nhập chiều dài (m)' />
              </Col>
            )}


            {arrayField.find((e: any) => e === 'width') && (
              <Col span={24}>
                <Input
                  required
                  label='Chiều rộng 1 đoạn (m)'
                  name='lineWidth2'
                  placeholder='Nhập chiều rộng 1 đoạn (m)'
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'isCalculate') && (
              <Col span={24}>
                <Checkbox name='isCalculate' label='Tính số đoạn'></Checkbox>
              </Col>
            )}
            {arrayField.find((e: any) => e === 'lineLength') && (
              <Col span={24}>
                <Input
                  required
                  label='Chiều dài 1 đoạn (m)'
                  name='lineLength'
                  placeholder='Nhập chiều dài 1 đoạn (m)'
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'distance') && (
              <Col span={24}>
                <Input
                  required
                  label='Khoảng cách giữa 2 đoạn (m)'
                  name='distance'
                  placeholder='Nhập khoảng cách giữa 2 đoạn (m)'
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'lineWidth2') && 'Vạch sơn phải'}
            {arrayField.find((e: any) => e === 'lineWidth2') && (
              <Col span={24}>
                <Input required label='Chiều rộng (m)' name='lineWidth2' placeholder='Nhập chiều rộng (m)' />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'lineLength2') && (
              <Col span={24}>
                <Input
                  required
                  label='Chiều dài 1 đoạn (m)'
                  name='lineLength2'
                  placeholder='Nhập chiều dài 1 đoạn (m)'
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'isCalculate2') && (
              <Col span={24}>
                <Checkbox name='isCalculate2' label='Tính số đoạn'></Checkbox>
              </Col>
            )}
            {arrayField.find((e: any) => e === 'distance2') && (
              <Col span={24}>
                <Input
                  required
                  label='Khoảng cách giữa 2 đoạn (m)'
                  name='distance2'
                  placeholder='Nhập khoảng cách giữa 2 đoạn (m)'
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'directionalType') && (
              <Col span={24}>
                <Select
                  width='100%'
                  label='Loại vạch mũi tên chỉ hướng'
                  placeholder='Chọn loại vạch mũi tên chỉ hướng'
                  name='directionalType'
                  options={RoadMarkingsOptionType}
                />
              </Col>
            )}
            {arrayField.find((e: any) => e === 'frameSize') && (
              <Col span={24}>
                <Input
                  required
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
                <ColorPicker defaultValue='#000000' />
              </div>
            </Col>
            <Col span={24}>
              <Textarea label='Mô tả' name='description' rows={4} placeholder='Nhập mô tả'></Textarea>
            </Col>
          </Row>
        </div>

        <Row className='gap-4 py-2 justify-center'>
          <Button type='primary' htmlType='submit' onClick={() => formCreate.submit()}>
            Lưu
          </Button>
          <Button danger type='primary' onClick={onCancel}>
            Hủy
          </Button>
        </Row>
      </Form>
    </Modal>
  );
};
