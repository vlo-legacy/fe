import React, { useEffect, useState } from 'react';
import { Form, MenuProps, ModalProps, Row, message } from 'antd';
import { Col } from 'antd/lib';
import { TITTLE } from '../../config';
import { ModalAdd } from './components/ModalAdd';
import { Button, Container, DatePicker, Drawer, FlexTable, Input, Modal, TableAction } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BUTTON_KEY } from '@/config';
import { validateDecimal } from '@/constants/validateCommon';
import { GeometricElmsApi } from '@/service/API';
import { actionCode, isUpdate } from '@/utilities/actions';
import { PAGE_SIZE } from '@/utilities/pagination';

interface MyProps extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  propOrgCategory?: any;
  propAreaCategory?: any;
  roadDistanceId?: any;
}

export const Split: React.FC<MyProps> = ({ open, onCancel, title, disabled, roadDistanceId, handleSubmit }) => {
  const [formCreate] = Form.useForm();

  const clearValue = () => {
    onCancel();
    formCreate.resetFields();
  };

  const onFinish = async (values: any, isContinue: boolean) => {
    try {
      await formCreate.validateFields();
      // const route = categoryRoadRoute.find((x) => x.id === values.roadRoute);
      // const saveData = {
      //   ...values,
      //   id: setValueForm.id || null,
      //   routeId: values.roadRoute,
      //   routeName: route?.name || '',
      //   range: Number(values.range || 0),
      //   longs: Number(values.longs || 0),
      //   startDate: values.startDate ? values.startDate.format('DD/MM/YYYY') : null,
      //   areaId: areaSelect,
      //   organizationId: orgSelect
      // };
      // handleSubmit(saveData, isContinue);
    } catch (error) {
      console.error('Validation failed', error);
    }
  };

  useEffect(() => {
    if (!open) {
      clearValue();
    }
  }, [open]);

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='25%' cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form layout='vertical' onFinish={(values) => onFinish(values, false)} form={formCreate} disabled={disabled}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Khoảng cách so với KM0 của vị trí tách(m)'
                name='range'
                placeholder='Nhập khoảng cách so với KM0 của vị trí tách(m)'
                type='number'
                required
                min={0}
                rules={[
                  { required: true, message: 'bắt buộc' },
                  { validator: (_, value) => validateDecimal(Number(value), 'Khoảng cách so với KM0 ', 0) }
                ]}
                // onInput={handleInputChange}
              ></Input>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Tên điểm tách'
                name='range'
                placeholder='Nhập tên điểm tách'
              ></Input>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={24} className='px-2'>
              <DatePicker label='Ngày áp dụng' name='applyDate' picker='date'></DatePicker>
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
