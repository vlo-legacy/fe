import React, { useState } from 'react';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { Flex, Form, message } from 'antd';
import { REGEX_NUMBER_SPECIAL_CHAR, REGEX_PASSWORD, REGEX_UPPER_LOWER_CASE } from '../../../config/regexp';
import { ModalChangePasswordProps } from '../types';
import { InputPassword, Modal } from '@/components/Atoms';
import useAccountLogin from '@/hooks/useAccountLogin';
import { QuanLyTaiKhoanApi } from '@/service/API';
import { logout } from '@/utilities/auth';

const ModalChangePassword: React.FC<ModalChangePasswordProps> = (props) => {
  const { open, onClose, isFirst, title = 'Đổi mật khẩu' } = props;
  const { currentUser } = useAccountLogin();

  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [lengthValidate, setLengthValidate] = useState(false);
  const [upperLowerCaseValidate, setUpperLowerCaseValidate] = useState(false);
  const [numberSpecialCharValidate, setNumberSpecialCharValidate] = useState(false);

  function handleClose() {
    form.resetFields();
    onClose();
    isFirst && logout();
  }

  async function handleSubmit() {
    try {
      setLoading(true);

      if (!currentUser || !currentUser?.traits || !currentUser?.id) {
        message.error('Thay đổi mật khẩu thất bại!', 2);
        return;
      }

      const payload = {
        credentials: {
          password: {
            config: {
              password: form.getFieldsValue().newPassword
            }
          }
        },
        traits: {
          role: currentUser?.traits?.role,
          accountName: currentUser?.traits?.accountName
        },
        schema_id: 'admin'
      };

      const res = await QuanLyTaiKhoanApi.updateAccountSystem(currentUser?.id, payload);
      if (res.id) {
        message.success('Thay đổi mật khẩu thành công. Bạn cần đăng nhập lại bằng mật khẩu mới!', 2);
        setTimeout(logout, 2000);
      }
    } catch (error) {
      console.error(error);
      message.error('Thay đổi mật khẩu thất bại!', 2);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal
      title={title}
      width='430px'
      loading={loading}
      open={open}
      onOk={() => form.submit()}
      onCancel={handleClose}
      cancelText='Đóng'
    >
      <Form form={form} onFinish={handleSubmit}>
        <Flex gap={8} vertical>
          <InputPassword type='password' name='currentPassword' label='Mật khẩu hiện tại' required />
          <InputPassword
            type='password'
            name='newPassword'
            label='Mật khẩu mới'
            required
            rules={[
              {
                message: 'Mật khẩu không được chứa khoảng trắng!',
                pattern: /^\S+$/
              },
              {
                validator: (_, value) => {
                  if (value && [...value].some((char) => char.charCodeAt(0) > 127)) {
                    return Promise.reject(new Error('Mật khẩu không được chứa ký tự tiếng việt!'));
                  }
                  return Promise.resolve();
                }
              },
              {
                message: '',
                pattern: REGEX_PASSWORD
              }
            ]}
            onChange={(value) => {
              value.length >= 8 ? setLengthValidate(true) : setLengthValidate(false);
              REGEX_UPPER_LOWER_CASE.test(value) ? setUpperLowerCaseValidate(true) : setUpperLowerCaseValidate(false);
              REGEX_NUMBER_SPECIAL_CHAR.test(value)
                ? setNumberSpecialCharValidate(true)
                : setNumberSpecialCharValidate(false);
            }}
          />
          <div className='pl-4'>
            <div>
              {lengthValidate ? (
                <>
                  <CheckOutlined style={{ color: 'var(--gt-success-color)' }} /> Ít nhất 8 ký tự
                </>
              ) : (
                <>
                  <CloseOutlined style={{ color: 'var(--gt-error-color)' }} /> Ít nhất 8 ký tự
                </>
              )}
            </div>
            <div>
              {upperLowerCaseValidate ? (
                <>
                  <CheckOutlined style={{ color: 'var(--gt-success-color)' }} /> Bao gồm ký tự hoa và ký tự thường
                </>
              ) : (
                <>
                  <CloseOutlined style={{ color: 'var(--gt-error-color)' }} /> Bao gồm ký tự hoa và ký tự thường
                </>
              )}
            </div>
            <div>
              {numberSpecialCharValidate ? (
                <>
                  <CheckOutlined style={{ color: 'var(--gt-success-color)' }} /> Bao gồm ký tự số và ký tự đặc biệt
                </>
              ) : (
                <>
                  <CloseOutlined style={{ color: 'var(--gt-error-color)' }} /> Bao gồm ký tự số và ký tự đặc biệt
                </>
              )}
            </div>
          </div>
          <InputPassword
            type='password'
            name='confirmPassword'
            label='Xác nhận mật khẩu mới'
            required
            rules={[
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('newPassword') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Mật khẩu xác nhận không trùng mật khẩu mới!'));
                }
              })
            ]}
            dependencies={['newPassword']}
          />
        </Flex>
      </Form>
    </Modal>
  );
};

export default ModalChangePassword;
