import React, { useEffect } from 'react';
import { Col, Form, Row } from 'antd';
import { Input, Modal, Textarea } from '@/components/Atoms';

interface AddNewProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  typeAction: string;
  loading: boolean;
}

export const AddNew: React.FC<AddNewProps> = ({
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
  const onFinish = (values: any) => {
    if (typeAction == 'edit') {
      const saveData = { ...values, id: setValueForm.id, parentCode: setValueForm.parentCode };
      handleSubmit(saveData);
    } else {
      if (setValueForm.parentId) {
        values = { ...values, code: `${values.parentCode}.${values.code}`, parentId: setValueForm.parentId };
      }
      handleSubmit(values);
    }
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
      <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values)}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={10}>
            <Col span={9}>
              <Input label='Mã cấp trên' name='parentCode' placeholder='' disabled={true}></Input>
            </Col>
            <Col span={15}>
              <Input
                label='Mã'
                name='code'
                rules={[
                  { required: true, message: 'Mã địa phận bắt buộc' },
                  {
                    max: 100,
                    message: 'Mã địa phận không vượt quá 100 ký tự'
                  }
                ]}
                placeholder='Nhập mã'
                required
              ></Input>
            </Col>
          </Row>
          <Row gutter={10}>
            <Col span={24}>
              <Input
                label='Tên'
                name='name'
                rules={[
                  { required: true, message: 'Tên địa phận bắt buộc' },
                  {
                    max: 100,
                    message: 'Tên địa phận không vượt quá 100 ký tự'
                  }
                ]}
                placeholder='Nhập tên'
                required
              ></Input>
            </Col>
          </Row>
          <Row gutter={10}>
            <Col span={24}>
              <Textarea
                label='Mô tả'
                name='description'
                rows={4}
                placeholder='Nhập mô tả'
                rules={[
                  {
                    max: 1000,
                    message: 'Mô tả không vượt quá 1000 ký tự'
                  }
                ]}
              ></Textarea>
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
