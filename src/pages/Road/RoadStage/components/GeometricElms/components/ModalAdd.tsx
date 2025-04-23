import React, { useEffect } from 'react';
import { Form, ModalProps, Row } from 'antd';
import { Col } from 'antd/lib';
import { Input, Modal } from '@/components/Atoms';
import { validateDecimal } from '@/constants/validateCommon';
import { defaultDate } from '@/utilities/date';

interface ModalAdd extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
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
  const [formCreate] = Form.useForm();

  const clearValue = () => {
    onCancel();
    formCreate.resetFields();
  };

  const onFinish = async (values: any, isContinue: boolean) => {
    try {
      await formCreate.validateFields();
      const saveData = {
        ...values,
        distanceId: roadDistanceId,
        id: setValueForm?.id || null,
        range: values?.range ? Number(values.range || 0) : null,
        longs: values?.longs ? Number(values.longs || 0) : null,
        curveRadius: values?.curveRadius ? Number(values.curveRadius || 0) : null,
        crossSlope: values?.curveRadius ? Number(values.crossSlope || 0) : null,
        superelevation: values?.superelevation ? Number(values.superelevation || 0) : null,
        longitudinalSlope: values?.longitudinalSlope ? Number(values.superelevation || 0) : null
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

  useEffect(() => {
    if (!open) {
      clearValue();
    }
  }, [open]);

  useEffect(() => {
    if (setValueForm && setValueForm.id) {
      formCreate.setFieldsValue({
        ...setValueForm,
        roadRoute: setValueForm.routeId,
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
                label='Bán kính cong (R)'
                name='curveRadius'
                placeholder='Nhập bán kính cong (R)'
                type='number'
                rules={[{ validator: (_, value) => validateDecimal(Number(value), 'Bán kính cong (R)', 0) }]}
              ></Input>
            </Col>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Độ dốc ngang (IN)'
                name='crossSlope'
                placeholder='Nhập độ dốc ngang (IN)'
                type='number'
                rules={[{ validator: (_, value) => validateDecimal(Number(value), 'Độ dốc ngang (IN)', 0) }]}
              ></Input>
            </Col>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Độ dốc siêu cao (ISC)'
                name='superelevation'
                placeholder='Nhập độ dốc siêu cao (ISC)'
                type='number'
                rules={[{ validator: (_, value) => validateDecimal(Number(value), 'Độ dốc siêu cao (ISC)', 0) }]}
              ></Input>
            </Col>
            <Col sm={24} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Độ dốc dọc (ID)'
                name='longitudinalSlope'
                placeholder='Nhập độ dốc dọc (ID)'
                type='number'
                rules={[{ validator: (_, value) => validateDecimal(Number(value), 'Độ dốc dọc (ID)', 0) }]}
              ></Input>
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
