import { OTPBody } from './type';

export const getOtpType = (type: string) => {
  switch (type) {
    case 'login_code_valid':
      return 'Mã OTP đăng nhập';
    case 'registration_code_valid':
      return 'Mã OTP đăng ký';
    default:
      return type;
  }
};

export const bodyParser = (body: string) => {
  let data = {}
  try {
      data = JSON.parse(body) as OTPBody;
  } catch (error) {
      console.error('Error parsing JSON:', error);
  }
  return data;
};
