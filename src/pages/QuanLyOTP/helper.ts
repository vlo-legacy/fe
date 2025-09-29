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

export const bodyParser = (body: string): OTPBody => {
  let data = {} as OTPBody;
  try {
    data = JSON.parse(body);
  } catch (error) {
    console.error('Error parsing JSON:', error);
  }
  return data;
};
