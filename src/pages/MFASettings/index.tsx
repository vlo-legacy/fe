import React, { useState, useEffect } from 'react';
import { Card, Switch, Typography, Button, Space, Input, message, Image } from 'antd';
import { Container } from '@/components/Atoms';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import { KratosSettingApi } from '@/service/API';
import { getSessionInfoStore, setSessionInfoStore  } from '@/utilities/localStorage'

const { Title, Text } = Typography;

interface MFAFlow {
  flowId?: string;
  qrCodeUri?: string;
  secretKey?: string;
  isEnabled: boolean;
}

const MFASettings: React.FC = () => {
  const [mfaFlow, setMfaFlow] = useState<MFAFlow>({ isEnabled: false });
  const [totpCode, setTotpCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSetupFlow, setShowSetupFlow] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Check MFA status when component loads
  useEffect(() => {
    checkMFAStatus();
  }, []);

  const checkMFAStatus = async () => {
    try {
      setInitialLoading(true);
      const sessionInfo = getSessionInfoStore();
            
      if (!sessionInfo) {
        setMfaFlow({ isEnabled: false });
        setInitialLoading(false);
        return;
      }

      const hasAAL2Method = sessionInfo.authentication_methods?.some(
        (method: any) => method.aal === 'aal2' && method.method === 'totp'
      );

      const currentAAL = sessionInfo.authenticator_assurance_level;
      
      if (hasAAL2Method) {
        setMfaFlow({ isEnabled: true });
        setShowSetupFlow(false);
      } else {
        setMfaFlow({ isEnabled: false });
        setShowSetupFlow(false);
      }
      
    } catch (error) {
      // If there's an error, assume MFA is not enabled
      setMfaFlow({ isEnabled: false });
    } finally {
      setInitialLoading(false);
    }
  };

  const handleStartMFASetup = async () => {
    try {
      setLoading(true);
      const mfaFlowResponse = await KratosSettingApi.getSettingFlow();

      // Check if MFA is already enabled by looking for unlink node
      const hasUnlinkNode = mfaFlowResponse?.ui?.nodes?.some(
        (node: any) => 
          node.group === 'totp' && 
          node.attributes?.name === 'totp_unlink'
      );
      
      if (hasUnlinkNode) {
        // MFA is already enabled - user can only disable it
        setMfaFlow({ isEnabled: true });
        setShowSetupFlow(false);
        message.info('MFA TOTP đã được kích hoạt');
        setLoading(false);
        return;
      }
      
      // Extract QR code and secret key from Kratos response
      if (mfaFlowResponse?.ui?.nodes) {
        let qrCodeUri = '';
        let secretKey = '';
        
        // Find QR code from nodes
        const qrNode = mfaFlowResponse.ui.nodes.find(
          (node: any) => 
            node.group === 'totp' && 
            node.type === 'img' && 
            node.attributes?.id === 'totp_qr'
        );
        
        // Find secret key from nodes  
        const secretNode = mfaFlowResponse.ui.nodes.find(
          (node: any) => 
            node.group === 'totp' && 
            node.type === 'text' && 
            node.attributes?.id === 'totp_secret_key'
        );

        if (qrNode?.attributes?.src) {
          qrCodeUri = qrNode.attributes.src;
        }
        
        if (secretNode?.attributes?.text?.context?.secret) {
          secretKey = secretNode.attributes.text.context.secret;
        } else if (secretNode?.attributes?.text?.text) {
          // Fallback if secret is in text field
          secretKey = secretNode.attributes.text.text;
        }
        
        if (qrCodeUri && secretKey) {
          setMfaFlow({
            qrCodeUri,
            secretKey,
            isEnabled: false,
            flowId: mfaFlowResponse.id
          });
          setShowSetupFlow(true);
        } else {
          message.error('Không thể lấy thông tin thiết lập MFA từ server');
        }
      } else {
        message.error('Response không hợp lệ từ server');
      }
      
      setLoading(false);
      
    } catch (error) {
      message.error('Không thể khởi tạo thiết lập MFA');
      setLoading(false);
    }
  };

  // Enable MFA with TOTP verification
  const handleEnableMFA = async () => {
    if (!totpCode || totpCode.length !== 6) {
      message.error('Vui lòng nhập mã TOTP hợp lệ (6 chữ số)');
      return;
    }

    try {
      setLoading(true);
      
      const response = await KratosSettingApi.submitSettingFlow(
        mfaFlow.flowId ? mfaFlow.flowId : '', 
        totpCode,
        'totp'
      );
      
      const hasSuccessMessage = response?.ui?.messages?.some(
        (msg: any) => msg.type === 'success'
      );
      
      const hasUnlinkNode = response?.ui?.nodes?.some(
        (node: any) => 
          node.group === 'totp' && 
          node.attributes?.name === 'totp_unlink'
      );
      
      if (hasSuccessMessage && hasUnlinkNode) {
        // Optimistically update session info in localStorage
        const currentSessionInfo = getSessionInfoStore();
        if (currentSessionInfo) {
          const updatedSessionInfo = {
            ...currentSessionInfo,
            authentication_methods: [
              ...(currentSessionInfo.authentication_methods || []),
              {
                aal: 'aal2',
                method: 'totp',
                completed_at: new Date().toISOString()
              }
            ]
          };
          
          setSessionInfoStore(updatedSessionInfo);
        }

        setMfaFlow(prev => ({ ...prev, isEnabled: true }));
        setShowSetupFlow(false);
        setTotpCode('');
        message.success('Đã bật xác thực hai yếu tố thành công!');
      } else {
        message.error('Mã TOTP không chính xác. Vui lòng thử lại.');
      }
      
      setLoading(false);
      
    } catch (error) {
      message.error('Mã TOTP không chính xác. Vui lòng thử lại.');
      setLoading(false);
    }
  };

  const handleDisableMFA = async () => {
    try {
      setLoading(true);
      const settingsFlow = await KratosSettingApi.getSettingFlow();
      
      // Call API to disable MFA using unlink
      const response = await KratosSettingApi.submitSettingFlow(
        settingsFlow.id,
        '', // No TOTP code needed for unlink
        'totp_unlink'
      );
      
      // Check if unlink was successful
      const hasSuccessMessage = response?.ui?.messages?.some(
        (msg: any) => msg.type === 'success'
      );
      
      if (hasSuccessMessage) {
        // Optimistically remove AAL2 method from session info
        const currentSessionInfo = getSessionInfoStore();
        if (currentSessionInfo) {
          const updatedSessionInfo = {
            ...currentSessionInfo,
            authentication_methods: (currentSessionInfo.authentication_methods || []).filter(
              (method: any) => !(method.aal === 'aal2' && method.method === 'totp')
            )
          };
          
          setSessionInfoStore(updatedSessionInfo);
        }

        setMfaFlow({ isEnabled: false });
        setShowSetupFlow(false);
        message.success('Đã tắt xác thực hai yếu tố thành công!');
      }
      
      setLoading(false);
      
    } catch (error) {
      message.error('Không thể tắt MFA');
      setLoading(false);
    }
  };

  const handleSwitchChange = (checked: boolean) => {
    if (checked && !mfaFlow.isEnabled) {
      handleStartMFASetup();
    } else if (!checked && mfaFlow.isEnabled) {
      handleDisableMFA();
    }
  };

  // Show loading spinner during initial check
  if (initialLoading) {
    return (
      <Container>
        <div className='h-full flex flex-col gap-4'>
          <DescriptionHeader
            title='Cài đặt MFA TOTP'
            description='Quản lý xác thực hai yếu tố (2FA) bằng TOTP'
            style={{ marginBottom: 0 }}
          />
          <div className='flex-1 bg-white rounded-lg shadow-sm border border-gray-200'>
            <Card className='h-full' bodyStyle={{ padding: '32px' }}>
              <div className='flex items-center justify-center h-96'>
                <div className='text-center'>
                  <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4'></div>
                  <Text type='secondary'>Đang kiểm tra trạng thái MFA...</Text>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className='h-full flex flex-col gap-4'>
        <DescriptionHeader
          title='Cài đặt MFA TOTP'
          description='Quản lý xác thực hai yếu tố (2FA) bằng TOTP'
          style={{ marginBottom: 0 }}
        />

        <div className='flex-1 bg-white rounded-lg shadow-sm border border-gray-200'>
          <Card className='h-full' bodyStyle={{ padding: '32px' }}>
            <div className='space-y-8'>
              
              {/* MFA Status */}
              <div>
                <div className='flex items-center justify-between mb-4'>
                  <div>
                    <Title level={4} className='mb-1'>
                      Xác thực hai yếu tố (2FA)
                    </Title>
                    <Text type='secondary' className='text-base'>
                      Bảo vệ tài khoản của bạn bằng lớp bảo mật bổ sung
                    </Text>
                  </div>
                  <Switch 
                    size='large' 
                    checked={mfaFlow.isEnabled}
                    loading={loading}
                    onChange={handleSwitchChange}
                  />
                </div>
                
                {!mfaFlow.isEnabled && !showSetupFlow && (
                  <div className='bg-gray-50 rounded-lg p-4'>
                    <Text type='secondary'>
                      Hiện tại chưa cấu hình xác thực hai yếu tố. Hãy bật switch để thiết lập bảo mật cho tài khoản.
                    </Text>
                  </div>
                )}

                {mfaFlow.isEnabled && !showSetupFlow && (
                  <div className='bg-green-50 rounded-lg p-4 border border-green-200'>
                    <Text className='text-green-700'>
                      ✅ Xác thực hai yếu tố đã được kích hoạt. Tài khoản của bạn được bảo vệ an toàn.
                    </Text>
                  </div>
                )}

                {/* Setup Flow */}
                {showSetupFlow && mfaFlow.qrCodeUri && (
                  <div className='bg-blue-50 rounded-lg p-6 border border-blue-200'>
                    <Title level={5} className='mb-4 text-blue-800'>
                      Thiết lập xác thực hai yếu tố
                    </Title>
                    
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                      {/* QR Code */}
                      <div className='text-center'>
                        <Text strong className='block mb-3'>Bước 1: Quét mã QR</Text>
                        <div className='bg-white p-4 rounded-lg inline-block'>
                          <Image
                            src={mfaFlow.qrCodeUri}
                            alt="TOTP QR Code"
                            width={160}
                            height={160}
                            preview={false}
                            style={{ 
                              objectFit: 'contain',
                              border: '1px solid #d9d9d9',
                              borderRadius: '6px'
                            }}
                            fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvc6UAAABRWlDQ1BJQ0MgUHJvZmlsZQAAKJFjYGASSSwoyGFhYGDIzSspCnJ3UoiIjFJgf8LAwSDCIMogwMCcmFxc4BgQ4ANUwgCjUcG3awyMIPqyLsis7PPOq3QdDFcvjV3jOD1boQVTPQrgSkktTgbSf4A4LbmgqISBgTEFyFYuLykAsTuAbJEioKOA7DkgdjqEvQHEToKwj4DVhAQ5A9k3gGyB5IxEoBmML4BsnSQk8XQkNtReEOBxcfXxUQg1Mjc0dyHgXNJBSWpFCYh2zi+oLMpMzyhRcASGUqqCZ16yno6CkYGRAQMDKMwhqj/fAIcloxgHQqxAjIHBEugw5sUIsSQpBobtQPdLciLEVJYzMPBHMDBsayhILEqEO4DxG0txmrERhM29nYGBddr//5/DGRjYNRkY/l7////39v///y4Dmn+LgeHANwDrkl1AuO+pmgAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAwqADAAQAAAABAAAAwwAAAAD9b/HnAAAHlklEQVR4Ae3dP3Ik1RnG4Z8R5lCJEoeMApY3YqEo6wNYHBg7cU4dQg+BGBokMvbIZr9nQSaELpOUl0O+RhsW7TZAzuOOmnq7p9/e6dfO7OHBn5xtNf3Sv+4rAn9uN/"
                          />
                        </div>
                        <Text type='secondary' className='text-sm mt-2 block'>
                          Sử dụng Google Authenticator hoặc app tương tự
                        </Text>
                      </div>

                      {/* Manual Setup */}
                      <div>
                        <Text strong className='block mb-3'>Hoặc nhập thủ công:</Text>
                        <div className='bg-white p-3 rounded border mb-4'>
                          <Text code className='text-sm break-all'>
                            {mfaFlow.secretKey}
                          </Text>
                        </div>
                        
                        <Text strong className='block mb-2'>Bước 2: Nhập mã xác thực</Text>
                        <Space direction='vertical' className='w-full'>
                          <Input
                            placeholder='Nhập mã 6 chữ số'
                            value={totpCode}
                            onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                            maxLength={6}
                            size='large'
                          />
                          <Space>
                            <Button 
                              type='primary' 
                              size='large'
                              loading={loading}
                              onClick={handleEnableMFA}
                            >
                              Xác nhận & Bật MFA
                            </Button>
                            <Button 
                              size='large'
                              onClick={() => setShowSetupFlow(false)}
                            >
                              Hủy
                            </Button>
                          </Space>
                        </Space>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
};

export default MFASettings;