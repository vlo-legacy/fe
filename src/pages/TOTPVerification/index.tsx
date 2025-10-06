import React, { useEffect, useState } from 'react';
import { ArrowLeftOutlined, SafetyOutlined } from '@ant-design/icons';
import { Card, Form, message, Input as AntInput } from 'antd';
import { AxiosError } from 'axios';
import { useNavigate } from 'react-router-dom';
import { Login } from '@/service/API';
import { setAuthenticator, clearAccessToken } from '@/utilities/localStorage';
import { getSessionStoreFlow, setSessionFlow } from '@/utilities/sessionStorage';

const TOTPVerification: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [totpValue, setTotpValue] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Init AAL2 session flow when component loads
    initAAL2SessionFlow();
  }, []);

  const initAAL2SessionFlow = async () => {
    try {
      const res = await Login.getSessionFlowAAL2();
      if (res.id && res.expires_at) {
        setSessionFlow(res);
      }
    } catch (error) {
      console.error('Error initializing AAL2 session flow:', error);
      message.error('Không thể khởi tạo phiên xác thực TOTP');
    }
  };

  const handleSubmit = async () => {
    // Manual validation
    if (!totpValue || totpValue.length !== 6) {
      message.error('Vui lòng nhập mã TOTP hợp lệ (6 chữ số)');
      return;
    }

    if (!/^\d{6}$/.test(totpValue)) {
      message.error('Mã TOTP chỉ chứa số');
      return;
    }

    try {
      setLoading(true);
      
      const sessionFlow = getSessionStoreFlow();
      if (!sessionFlow?.id) {
        message.error('Phiên làm việc không hợp lệ');
        return;
      }

      const totpRequest = {
        totp_code: totpValue,
        method: 'totp',
      };

      const res = await Login.submitTOTPVerification(sessionFlow.id, totpRequest);
      
      if (res.session_token) {
        setAuthenticator(res.session_token);
        message.success('Xác thực TOTP thành công!');
        window.location.href = "/trang-chu";
      } else {
        message.error('Mã TOTP không chính xác');
      }
    } catch (error) {
      console.error('TOTP Error:', error);
      if (error instanceof AxiosError) {
        const errorMessage = error.response?.data?.ui?.messages?.[0]?.text || 'Mã TOTP không chính xác';
        message.error(errorMessage);
      } else {
        message.error('Xác thực TOTP thất bại');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = async () => {
    try {
      // Re-init normal session flow (without AAL2)
      const res = await Login.getSessionFlow();
      if (res.id && res.expires_at) {
        setSessionFlow(res);
        clearAccessToken();
      }
      navigate('/login');
    } catch (error) {
      console.error('Error reinitializing session flow:', error);
      navigate('/login');
    }
  };

  const handleInputChange = (e: any) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setTotpValue(value);
    form.setFieldValue('totpCode', value);
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Normal button clicked!');
    handleSubmit();
  };

  return (
    <div className='min-h-screen bg-gradient-to-br from-emerald-50 via-white to-slate-50 flex items-center justify-center'>
      <div className='w-full max-w-lg'>
        {/* TOTP Verification Card */}
        <Card className='border-0 shadow-xl bg-white/80 backdrop-blur-sm'>
          {/* Header */}
          <div className='text-center pb-6'>
            <div className='text-xl font-bold text-slate-800 flex items-center justify-center mb-4'>
              <div className='w-20 h-10 flex items-center justify-center'>
                <div
                  className='w-full bg-cover bg-center'
                  style={{
                    backgroundImage: 'url(/img/logo_wtext.png)',
                    aspectRatio: '8/3'
                  }}
                />
              </div>
            </div>
            <div className='text-slate-800 text-2xl font-medium'>Xác thực hai yếu tố</div>
            <div className='text-slate-500 text-sm mt-2'>
              Vui lòng nhập mã 6 chữ số từ ứng dụng Authenticator
            </div>
          </div>

          {/* Form without strict validation that blocks submit */}
          <div className='space-y-6'>
            <div className='space-y-2'>
              <label className='text-sm font-medium text-slate-700 flex items-center gap-2'>
                <SafetyOutlined className='text-emerald-600' />
                Mã xác thực TOTP
              </label>
              
              {/* Use Ant Design Input directly */}
              <AntInput
                value={totpValue}
                placeholder='Nhập mã 6 chữ số'
                maxLength={6}
                size='large'
                className='text-center text-lg tracking-widest'
                onChange={handleInputChange}
                onPressEnter={handleSubmit}
                style={{ textAlign: 'center' }}
              />
            </div>

            {/* Instructions */}
            <div className='bg-blue-50 rounded-lg p-4 border border-blue-200'>
              <div className='text-sm text-blue-800'>
                <div className='font-medium mb-2'>Hướng dẫn:</div>
                <ul className='space-y-1 text-xs'>
                  <li>• Mở ứng dụng Google Authenticator hoặc Microsoft Authenticator</li>
                  <li>• Tìm mã 6 chữ số tương ứng với tài khoản VLO</li>
                  <li>• Nhập mã vào ô bên trên (mã thay đổi sau mỗi 30 giây)</li>
                </ul>
              </div>
            </div>

            {/* Use normal HTML button instead of custom Button component */}
            <button
              type='button'
              disabled={loading}
              onClick={handleButtonClick}
              onMouseDown={(e) => console.log('Mouse down')}
              onMouseUp={(e) => console.log('Mouse up')}
              className={`
                w-full h-12 
                bg-gradient-to-r from-emerald-600 to-emerald-700 
                hover:from-emerald-700 hover:to-emerald-800 
                disabled:from-gray-400 disabled:to-gray-500
                disabled:cursor-not-allowed
                text-white font-medium 
                shadow-lg hover:shadow-xl 
                transition-all duration-200 
                rounded-md
                flex items-center justify-center
                cursor-pointer
                border-none
                outline-none
                focus:ring-2 focus:ring-emerald-500 focus:ring-opacity-50
              `}
              style={{
                pointerEvents: 'auto',
                userSelect: 'none'
              }}
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Đang xác thực...
                </>
              ) : (
                <>
                  <SafetyOutlined className='mr-2' />
                  Xác thực và đăng nhập
                </>
              )}
            </button>

            {/* Back to Login */}
            <div className='text-center pt-4 border-t border-slate-200'>
              <button
                type='button'
                onClick={handleBackToLogin}
                className='text-sm text-slate-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-2'
              >
                <ArrowLeftOutlined className='w-3 h-3' />
                Quay lại đăng nhập bằng mật khẩu
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TOTPVerification;