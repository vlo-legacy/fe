import React, { useState } from 'react';
import { CheckOutlined, CloseOutlined } from '@ant-design/icons';
import { Flex, Form, message } from 'antd';
import './index.less';
import { Button, Input, InputPassword } from '@/components/Atoms';
import { REGEX_NUMBER_SPECIAL_CHAR, REGEX_PASSWORD, REGEX_UPPER_LOWER_CASE } from '@/config';
import { LOCAL_STORAGE } from '@/constants/common';
import { Login, UserApi } from '@/service/API';
import { logout } from '@/utilities/auth';

const ResetPassword: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [lengthValidate, setLengthValidate] = useState(false);
  const [upperLowerCaseValidate, setUpperLowerCaseValidate] = useState(false);
  const [numberSpecialCharValidate, setNumberSpecialCharValidate] = useState(false);
  localStorage.setItem(LOCAL_STORAGE.ACCESS_TOKEN, 'reset');

  async function handleSubmit(values: any) {
    values.token = window.location.search.split('=')[1];
    try {
      setLoading(true);
      const res = await Login.changePassword(values);
      if (res.status) {
        message.success(res.data, 2);
        setTimeout(logout, 2000);
      } else {
        message.error('Thay đổi mật khẩu thất bại!', 2);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className='form-login h-[100vh] w-full flex items-center justify-center'>
      <div className='form-wapper'>
        <label className='title'> Đổi mật khẩu</label>
        <Form form={form} onFinish={handleSubmit}>
          <Flex gap={8} vertical>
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
            <Button className='w-full rounded-md mb-6' size='large' type='primary' htmlType='submit'>
              Đổi mật khẩu
            </Button>
          </Flex>
        </Form>
      </div>
    </div>
  );
};

export default ResetPassword;
