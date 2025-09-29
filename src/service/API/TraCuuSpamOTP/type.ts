export interface SpamOTPInfo {
  phoneNumber: string;
  loginSpamTime: number;
  registrationSpamTime: number;
}

export interface RequestSpamOTPInfo {
  data: SpamOTPInfo;
  resultMetadata: any;
}
