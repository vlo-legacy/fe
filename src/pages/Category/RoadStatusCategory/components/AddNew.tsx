import React, { useEffect, useState } from 'react';
import { Col, Form, Row, Space, Tree, TreeDataNode } from 'antd';
import { Button, Input, Modal, Textarea } from '@/components/Atoms';

interface AddNewProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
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

  const onFinish = (values: any, isContinue: boolean) => {
    if (typeAction == 'edit') {
      const saveData = { ...values, id: setValueForm.id };
      handleSubmit(saveData, isContinue);
    } else {
      if (setValueForm.parentId) {
        values = { ...values, code: `${values.parentCode}.${values.code}`, parentId: setValueForm.parentId };
      }
      handleSubmit(values, isContinue);
    }
    formCreate.resetFields();
  };

  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue(setValueForm);
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);

  useEffect(() => {
    if (!open) {
      formCreate.resetFields();
    }
  }, [open]);

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='30%' cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values, false)}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={10}>
            <Col span={24}>
              <Input
                label='Tên'
                name='name'
                rules={[{ required: true, message: 'Tên tình trạng đường bắt buộc' }]}
                placeholder='Nhập tên'
                required
              ></Input>
            </Col>
          </Row>
          <Row gutter={10}>
            <Col span={24}>
              <Textarea label='Mô tả' name='description' rows={4} placeholder='Nhập mô tả'></Textarea>
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
