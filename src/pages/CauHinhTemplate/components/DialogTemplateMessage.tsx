import React, { useEffect } from 'react';
import { Col, Form, Row } from 'antd';
import { DialogTemplateMessageProps } from '../type';
import { Input, Modal, Select, Textarea } from '@/components/Atoms';
import { ActionEnums } from '@/constants/enums';

const DialogTemplateMessage: React.FC<DialogTemplateMessageProps> = ({ action, onClose, onOk, visible, editData }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editData) {
      form.setFieldsValue(editData);
    }
  }, [editData]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const payload = {
        ...values,
        badge: 1
      };

      if (action === ActionEnums.Edit) {
        payload.id = editData?.id;
      }

      onOk(payload);
    });
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={action === ActionEnums.Edit ? 'Cập nhật mẫu thông báo' : 'Thêm mẫu thông báo'}
      open={visible}
      onOk={handleSubmit}
      onCancel={handleClose}
      okText='Lưu'
      cancelText='Huỷ'
      width='max(30%, 600px)'
    >
      <Form form={form} layout='vertical' initialValues={{ badge: 1, sound: 'default', type: 'view' }}>
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Select
              label='Loại thông báo'
              name='type'
              options={[
                { label: 'Thông báo xem thông tin cá nhân', value: 'view' },
                { label: 'Tìm kiếm thông tin cá nhân', value: 'search' }
              ]}
              allowClear={false}
              defaultValue='view'
              required
            />
          </Col>
          <Col span={12}>
            <Select
              label='Ngôn ngữ'
              name='language'
              required
              options={[
                { label: 'Tiếng Việt', value: 'VI' },
                { label: 'Tiếng Anh', value: 'EN' }
              ]}
            />
          </Col>
          <Col span={24}>
            <Input label='Tiêu đề' name='title' required placeholder='Nhập tiêu đề thông báo' />
          </Col>
          <Col span={24}>
            <Textarea label='Nội dung' name='message' rows={3} placeholder='Nhập nội dung thông báo' required />
          </Col>
          <Col span={12}>
            <Input label='Icon' name='icon' />
          </Col>
          <Col span={12}>
            <Select
              label='Âm thanh'
              name='sound'
              options={[
                { label: 'Mặc định', value: 'default' },
                { label: 'Thông báo', value: 'notification' }
              ]}
              defaultValue='default'
              allowClear={false}
            />
          </Col>
          <Col span={24}>
            <Input label='Click Action' name='clickAction' />
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default DialogTemplateMessage;
