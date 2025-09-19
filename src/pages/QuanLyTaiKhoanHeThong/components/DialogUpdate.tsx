import React, { useEffect, useState } from 'react';
import { Col, Form, Row, message, notification } from 'antd';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { DialogUpdateProps } from '../type';
import { Input, Modal, Select } from '@/components/Atoms';
import { SYSTEM_ACCOUNT_STATE_OPTIONS, roleOptions } from '@/constants/common';
import { ActionEnums, UserStateEnums } from '@/constants/enums';
import { QuanLyTaiKhoanApi } from '@/service/API';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

const DialogUpdate: React.FC<DialogUpdateProps> = ({ open, close, data, onSuccess, action }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const payload = {
        schema_id: 'admin'
      } as QuanLyTaiKhoanApi.CreateAccountPayload;

      if (action === ActionEnums.Add) {
        payload.state = UserStateEnums.Active;
        payload.traits = {
          accountName: values.accountName,
          role: values.role
        };
        payload.credentials = {
          password: {
            config: {
              password: `${import.meta.env.VITE_DEFAULT_PWD || '123456'}`
            }
          }
        };
        handleAddAccount(payload);
      }

      if (action === ActionEnums.Edit) {
        if (!data?.id) return;
        payload.traits = {
          accountName: data.traits.accountName,
          role: values.role
        };
        payload.state = values.state;
        handleEditAccount(data.id, payload);
      }
    });
  };

  const handleClose = () => {
    form.resetFields();
    close();
  };

  useEffect(() => {
    if (data && open) {
      form.setFieldsValue({
        accountName: data.traits.accountName,
        role: data.traits.role,
        state: data.state
      });
    }
  }, [data, open]);

  async function handleAddAccount(values: QuanLyTaiKhoanApi.CreateAccountPayload) {
    try {
      setLoading(true);
      const res = await QuanLyTaiKhoanApi.createAccountSystem(values);
      if (res.id) {
        notification.success({ message: 'Thêm tài khoản thành công' });
        onSuccess(true);
      }
    } catch (error: any) {
      if (error.status === 409) {
        notification.error({ message: 'Tài khoản đã tồn tại' });
        return;
      }
      console.error(error);
      message.error(error?.data?.error?.message || 'Thêm tài khoản thất bại');
    } finally {
      setLoading(false);
    }
  }

  async function handleEditAccount(id: string, values: QuanLyTaiKhoanApi.CreateAccountPayload) {
    try {
      if (!id) return;

      setLoading(true);
      const res = await QuanLyTaiKhoanApi.updateAccountSystem(id, values);
      if (res.id) {
        notification.success({ message: 'Cập nhật tài khoản thành công' });
        onSuccess(true);
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal
      title={getTitleDialogByAction(action)}
      loading={loading}
      onCancel={() => handleClose()}
      footer={[...footerDialog(handleSubmit, handleClose, action)]}
      width='max(30%, 600px)'
      open={open}
    >
      <Form layout='vertical' form={form} disabled={action === ActionEnums.View}>
        <Row gutter={[16, 16]}>
          <Col xl={24} lg={24} md={24} sm={24} xs={24}>
            <Input
              label='Tên tài khoản'
              name='accountName'
              placeholder='Nhập tên tài khoản'
              disabled={action === ActionEnums.Edit}
              required
              rules={[ruleNoSpecialCharacter]}
            />
          </Col>
          <Col xl={24} lg={24} md={24} sm={24} xs={24}>
            <Select
              label='Quyền sử dụng'
              name='role'
              placeholder='Nhập quyền sử dụng'
              options={roleOptions}
              required
              rules={[ruleNoSpecialCharacter]}
            />
          </Col>
          {action !== ActionEnums.Add && (
            <Col xl={24} lg={24} md={24} sm={24} xs={24}>
              <Select label='Trạng thái' name='state' options={SYSTEM_ACCOUNT_STATE_OPTIONS} />
            </Col>
          )}
        </Row>
      </Form>
    </Modal>
  );
};

export default DialogUpdate;
