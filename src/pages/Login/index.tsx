import React from 'react';
import { LockOutlined, LoginOutlined, PhoneOutlined, UserOutlined } from '@ant-design/icons';
import { Card, Form, message } from 'antd';
import { Link } from 'react-router-dom';
import { Button, Input } from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';
import { LOCAL_STORAGE } from '@/constants/common';
import { Login } from '@/service/API';
import { setAuthenticator } from '@/utilities/localStorage';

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

  const fakeLogin = () => {
    setAuthenticator('1234567890');
    window.location.reload();
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-emerald-50 via-white to-slate-50 flex items-center justify-center p-4'>
      <div className='w-full max-w-lg'>
        {/* Login Card - Enhanced */}
        <Card className='border-0 shadow-xl bg-white/80 backdrop-blur-sm'>
          <div className='text-center pb-6'>
            <div className='text-xl font-bold text-slate-800 flex items-center justify-center gap-2'>
              <div className='w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center'>
                <LockOutlined className='w-4 h-4 text-emerald-600' />
              </div>
              Đăng Nhập Hệ Thống
            </div>
            <div className='text-slate-600'>Vui lòng nhập thông tin để truy cập bảng điều khiển</div>
          </div>

          <div className='space-y-6'>
            <div className='space-y-2'>
              <label htmlFor='username' className='text-sm font-medium text-slate-700 flex items-center gap-2'>
                <UserOutlined className='w-4 h-4 text-emerald-600' />
                Tên đăng nhập
              </label>
              <Input
                type='text'
                name='username'
                label=''
                placeholder='Nhập tên đăng nhập của bạn'
                className='custom-input h-12 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 bg-slate-50 focus:bg-white transition-all duration-200 placeholder-opacity-70'
                required
              />
            </div>

            <div className='space-y-2'>
              <label htmlFor='password' className='text-sm font-medium text-slate-700 flex items-center gap-2'>
                <LockOutlined className='w-4 h-4 text-emerald-600' />
                Mật khẩu
              </label>
              <Input
                type='password'
                name='password'
                label=''
                placeholder='Nhập mật khẩu của bạn'
                className='custom-input h-12 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 bg-slate-50 focus:bg-white transition-all duration-200'
                required
              />
            </div>

            <div className='flex items-center justify-between'>
              <div className='flex items-center space-x-2'>
                <Checkbox
                  id='remember'
                  name='rememberMe'
                  label='Ghi nhớ đăng nhập'
                  className='border-slate-300 data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600'
                />
              </div>
              <Link
                to='/admin/forgot-password'
                className='text-sm text-emerald-600 hover:text-emerald-700 font-medium transition-colors'
              >
                Quên mật khẩu?
              </Link>
            </div>

            <Button
              type='primary'
              htmlType='submit'
              onClick={() => fakeLogin()}
              className='w-full h-12 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02]'
            >
              <LoginOutlined className='w-4 h-4 mr-2' />
              Đăng Nhập Ngay
            </Button>

            {/* Support Section */}
            <div className='text-center pt-2 border-t border-slate-200'>
              <p className='text-sm text-slate-600'>
                Cần hỗ trợ kỹ thuật?{' '}
                <Link
                  to='/admin/support'
                  className='text-emerald-600 hover:text-emerald-700 font-medium inline-flex items-center gap-1'
                >
                  <PhoneOutlined className='w-3 h-3' />
                  Liên hệ ngay
                </Link>
              </p>
            </div>
          </div>
        </Card>

        {/* Footer - Enhanced */}
        <div className='text-center mt-8 space-y-3'>
          <div className='flex items-center justify-center gap-2 text-sm text-slate-500'>
            <div className='w-2 h-2 bg-emerald-500 rounded-full animate-pulse'></div>
            <span>VLO Admin v2.1.0</span>
          </div>
          <div className='flex items-center justify-center gap-4 text-xs text-slate-600'>
            <Link to='/admin/terms' className='hover:text-emerald-600 transition-colors'>
              Điều khoản sử dụng
            </Link>
            <span className='text-slate-400'>•</span>
            <Link to='/admin/privacy' className='hover:text-emerald-600 transition-colors'>
              Chính sách bảo mật
            </Link>
            <span className='text-slate-400'>•</span>
            <Link to='/admin/security' className='hover:text-emerald-600 transition-colors'>
              Hướng dẫn bảo mật
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
