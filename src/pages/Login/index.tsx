import React from 'react';
import { Form, message } from 'antd';
import './index.less';
import { Button, Input, InputPassword } from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';
import { LOCAL_STORAGE } from '@/constants/common';
import { Login } from '@/service/API';

interface LoginFormData {
  username: string;
  password: string;
  rememberMe: boolean;
}

export const initValues: LoginFormData = {
  username: '',
  password: '',
  rememberMe: false
};

const LoginForm: React.FC = () => {
  const [form] = Form.useForm();
  localStorage.clear();

  const handleSubmit = (data: LoginFormData) => {
    const params = {
      username: data.username,
      password: data.password,
      rememberMe: data.rememberMe || false
    };
    handleLogin(params);
  };

  const handleLogin = async (params: any) => {
    try {
      const res = await Login.Login(params);
      if (res.status) {
        const data = res.data;
        localStorage.setItem(LOCAL_STORAGE.ACCESS_TOKEN, `Bearer ${data.access_token}`);
        localStorage.setItem(LOCAL_STORAGE.EXPIRES_IN, data.expires_in);
        localStorage.setItem(LOCAL_STORAGE.REFRESH_EXPIRES_IN, data.refresh_expires_in);
        localStorage.setItem(LOCAL_STORAGE.REFRESH_TOKEN, data.refresh_token);
        message.success('Đăng nhập thành công!', 1);
        setTimeout(() => {
          window.location.href = window.location.origin;
        }, 1000);
      } else {
        message.error(res.error);
      }
    } catch (error) {
      message.error('Đăng nhập thất bại, vui lòng thử lại sau');
    }
  };

  const handleForgotPassword = () => {
    window.location.href = '/forgotpw';
  };

  return (
    <div className='form-login h-[100vh] w-full items-center justify-center'>
      <label className='title-header'>
        Hệ thống quản lý
        <br /> kết cấu hạ tầng giao thông
      </label>
      <div className='form-wapper'>
        <label className='title'> ĐĂNG NHẬP</label>
        <Form form={form} onFinish={handleSubmit}>
          <Form.Item className='h-[56px]'>
            <label className='font-semibold leading-none text-[#2b5654]'>
              Tài khoản<span className='text-red-500'>*</span>
            </label>
            <Input
              prefix={<img src='/svg/user.svg' alt='User' width={20} height={20} />}
              className='w-full border-[#2b5654] color-[#2b5654]'
              placeholder='Nhập tên tài khoản'
              label=''
              name='username'
              size='large'
              rules={[
                {
                  required: true,
                  message: 'Tài khoản bắt buộc!'
                }
              ]}
            />
          </Form.Item>
          <Form.Item className='h-[80px]'>
            <label className='font-semibold leading-none text-[#2b5654]'>
              Mật khẩu<span className='text-red-500'>*</span>
            </label>
            <InputPassword
              prefix={<img src='/svg/key.svg' alt='User' width={20} height={20} />}
              className='w-full mb-4 border-[#2b5654] color-[#2b5654]'
              type='password'
              name='password'
              label=''
              size='large'
              rules={[
                {
                  required: true,
                  message: 'Mật khẩu bắt buộc!'
                }
              ]}
            />
          </Form.Item>
          <Button className='w-full rounded-md mb-4' size='large' type='primary' htmlType='submit'>
            Đăng nhập
          </Button>
          <Form.Item className='h-[20px]'>
            <div className='flex items-center justify-between'>
              <Checkbox
                style={{ color: '#2b5654' }}
                name='rememberMe'
                className='checkbox'
                label=' Ghi nhớ đăng nhập'
              />
              <Button style={{ color: '#2b5654' }} type='link' className='btn-forgot' onClick={handleForgotPassword}>
                Quên mật khẩu?
              </Button>
            </div>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default LoginForm;
