import React from 'react';
import { Form, message } from 'antd';
import './index.less';
import { Button, Input, InputPassword } from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';
import { LOCAL_STORAGE } from '@/constants/common';
import { Login } from '@/service/API';

const ForgotPassword: React.FC = () => {
  const [form] = Form.useForm();
  localStorage.setItem(LOCAL_STORAGE.ACCESS_TOKEN, 'forgot');

  const handleSubmit = async (values: any) => {
    values.baseUrl = window.location.origin + '/resetPassword';
    try {
      const res = await Login.forgotPassword(values);
    } catch (error: any) {
      message.error(`${error.response?.data?.error}`);
    }
  };

  const handleBack = () => {
    window.location.href = '/logout';
  };

  return (
    <div className='form-login h-[100vh] w-full flex items-center justify-center'>
      <div className='form-wapper'>
        <label className='title'> Khôi phục mật khẩu</label>
        <Form form={form} onFinish={handleSubmit}>
          <Form.Item className='h-[40px]'>
            <Input
              className='w-full border-[#2b5654] color-[#2b5654]'
              placeholder='Nhập email đã được đăng ký'
              label=''
              name='email'
              size='large'
              required
            />
          </Form.Item>
          <Button className='w-full rounded-md mb-6' size='large' type='primary' htmlType='submit'>
            Gửi yêu cầu đặt lại mật khẩu
          </Button>
        </Form>
        <Button className='btn-back w-full rounded-md mb-6' size='large' onClick={handleBack}>
          Quay lại đăng nhập
        </Button>
      </div>
    </div>
  );
};

export default ForgotPassword;
