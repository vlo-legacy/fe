import React, { useEffect } from 'react';
import { Col, Form, Row } from 'antd';
import { Input, Modal, Textarea } from '@/components/Atoms';
import { isUpdate } from '@/utilities/actions';

interface DetailProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  typeAction: string;
  loading: boolean;
}

export const Detail: React.FC<DetailProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
  loading
}) => {
  const [formCreate] = Form.useForm();

  const onFinish = (values: any, isContinue: boolean) => {
    if (isUpdate(typeAction)) {
      const saveData = { ...values, id: setValueForm.id };
      handleSubmit(saveData, isContinue);
    } else {
      if (setValueForm.parentId) {
        values = { ...values, code: `${values.parentCode}.${values.code}` };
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
    <Modal
      title={title}
      loading={loading}
      open={open}
      onCancel={onCancel}
      width='30%'
      cancelText='Hủy'
      onOk={() => formCreate.submit()}
    >
      <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values, false)}>
        <div className='flex flex-col gap-2 p-2'>
          {/* <Row gutter={10}>
            <Col span={24}>
              <Input
                label='Mã'
                name='code'
                rules={[{ required: true, message: 'Mã danh mục bắt buộc' }]}
                placeholder='Nhập mã'
                required
              ></Input>
            </Col>
          </Row> */}
          <Row gutter={10}>
            <Col span={24}>
              <Input
                label='Tên'
                name='name'
                rules={[{ required: true, message: 'Tên danh mục bắt buộc' }]}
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
