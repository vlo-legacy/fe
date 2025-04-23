import React, { useEffect, useState } from 'react';
import { Form, ModalProps, Row } from 'antd';
import { Collapse } from 'antd';
import { Col } from 'antd/lib';
import { stubString } from 'lodash';
import { optionLaneRoadType } from '../config';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { MAX_LENGTH } from '@/config';
import { validateDecimal, validateMinMax } from '@/constants/validateCommon';
import { defaultDate, formatToLocalDate } from '@/utilities/date';

interface ModalAdd extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  roadDistanceId: any;
}

export const ModalAdd: React.FC<ModalAdd> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  roadDistanceId
}) => {
  //============== State base =================

  const [formCreate] = Form.useForm();

  // ============ Function base ==========
  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  const clearValue = () => {
    onCancel();
    formCreate.resetFields();
  };

  const onFinish = async (values: any, isContinue: boolean) => {
    const swapDate = values?.startDate ? formatToLocalDate(values?.startDate) : null;
    try {
      await formCreate.validateFields();
      const saveData = {
        ...values,
        distanceId: roadDistanceId,
        id: setValueForm.id || null,
        laneNumber: Number(values.laneNumber || 0),
        laneDivision: Number(values.laneDivision || 0),
        startDate: swapDate
      };
      handleSubmit(saveData, isContinue);
    } catch (error) {
      console.error('Validation failed', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (value.includes('.') && value.length > 12) {
      value = value.slice(0, 12);
      e.target.value = value;
    }
  };

  // ============ useEffect Hook ==========
  useEffect(() => {
    if (!open) {
      clearValue();
    }
  }, [open]);

  useEffect(() => {
    if (setValueForm && setValueForm.id) {
      formCreate.setFieldsValue({
        ...setValueForm,
        laneDivision: String(setValueForm.laneDivision),
        startDate: defaultDate(setValueForm?.startDate)
      });
    }
  }, [setValueForm]);

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='30%' cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form layout='vertical' onFinish={(values) => onFinish(values, false)} form={formCreate} disabled={disabled}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col sm={24} className='px-2'>
              <DatePicker
                label='Ngày bắt đầu sử dụng'
                name='startDate'
              // format='YYYY-MM-DD'
              ></DatePicker>
            </Col>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Điểm đầu'
                name='startPoint'
                placeholder='Nhập điểm đầu'
                rules={[{ max: 100, message: 'Không vượt quá 100 ký tự' }]}
              ></Input>
            </Col>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Điểm cuối'
                name='endPoint'
                placeholder='Nhập điểm cuối'
                rules={[{ max: 100, message: 'Không vượt quá 100 ký tự' }]}
              ></Input>
            </Col>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Khoảng cách so với KM0 (m)'
                name='range'
                placeholder='Nhập khoảng cách so với KM0 (m)'
                type='number'
                required
                min={0}
                rules={[
                  { required: true, message: 'bắt buộc' },
                  { validator: (_, value) => validateDecimal(Number(value), 'Khoảng cách so với KM0 ', 0) }
                ]}
                onInput={handleInputChange}
              ></Input>
            </Col>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Chiều dài (m)'
                name='longs'
                placeholder='Nhập chiều dài (m)'
                type='number'
                required
                min={1}
                rules={[
                  { required: true, message: 'bắt buộc' },
                  { validator: (_, value) => validateDecimal(Number(value), 'Chiều dài', 1) }
                ]}
                onInput={handleInputChange}
              ></Input>
            </Col>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Số làn đường'
                name='laneNumber'
                placeholder='Nhập số làn đường'
                type='number'
                min={0}
              ></Input>
            </Col>
            <Col sm={24} className='px-2'>
              <Select
                label='Phân làn đường'
                placeholder='Chọn phân làn đường'
                name='laneDivision'
                allowClear={true}
                showSearch={true}
                options={optionLaneRoadType}
                required
                keySearch='name'
              ></Select>
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
