import React, { useEffect, useState } from 'react';
import { CloseOutlined, EditOutlined, FlagOutlined, SaveOutlined, UserOutlined } from '@ant-design/icons';
import { Card, Col, Descriptions, Empty, Form, Row, Space, Tag, Typography, message } from 'antd';
import PhoneAdditionalFields from './PhoneAdditionalFields';
import PhoneDetailFields from './PhoneDetailFields';
import TaxAdditionalFields from './TaxAdditionalFields';
import TaxDetailFields from './TaxDetailFields';
import { Button, Drawer } from '@/components/Atoms';
import { BUTTON_KEY } from '@/config';
import { PHONE_TYPE_OPTIONS } from '@/constants/common';
import { QuanLySpamApi } from '@/service/API';
import { PhoneReportByPhoneResponse } from '@/service/API/QuanLySpam';
import { updatePhoneNumber } from '@/service/API/QuanLyTaiKhoan';
import { LookupResult, TaxBusinessResult, TaxPersonalResult } from '@/service/API/TraCuu/types';

const { Text, Title } = Typography;

interface DetailDialogProps {
  visible: boolean;
  onClose: (preload?: boolean) => void;
  data: LookupResult | TaxPersonalResult | TaxBusinessResult | null;
  searchType: string;
  taxSubType?: string;
}

const DetailDialog: React.FC<DetailDialogProps> = ({ visible, onClose, data, searchType, taxSubType }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [reports, setReports] = useState<PhoneReportByPhoneResponse[]>([]);
  const [form] = Form.useForm();

  const getReportTypeColor = (type: string) => {
    switch (type) {
      case 'spam':
        return 'orange';
      case 'fraud':
        return 'red';
      case 'harassment':
        return 'purple';
      default:
        return 'default';
    }
  };

  const getReportTypeText = (type: string) => {
    switch (type) {
      case 'spam':
        return 'Spam';
      case 'fraud':
        return 'Lừa đảo';
      case 'harassment':
        return 'Quấy rối';
      default:
        return type;
    }
  };

  const getIdentifier = () => {
    if (!data) return '';

    if (searchType === 'tax') {
      return (data as TaxPersonalResult | TaxBusinessResult).taxNumber;
    }
    return (data as LookupResult).number;
  };

  const getName = () => {
    if (!data) return '';

    if (searchType === 'tax') {
      return (data as TaxPersonalResult | TaxBusinessResult).fullName;
    }
    return (data as LookupResult).name;
  };

  // Chỉ cho phép edit với phone và hotline
  const canEdit = searchType === 'phone' || searchType === 'hotline';

  const handleEdit = () => {
    if (!canEdit || !data) return;

    setIsEditing(true);
    // Set form values - chỉ set các trường có thể edit
    const formValues: any = {};

    if (searchType === 'phone' || searchType === 'hotline') {
      const phoneData = data as LookupResult;
      if (phoneData.user_id) {
        formValues.name = getName();
      }
      formValues.phoneType = phoneData.phone_type;
    }

    form.setFieldsValue(formValues);
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();

      // Kiểm tra quyền edit
      if (searchType === 'phone' || (searchType === 'hotline' && data)) {
        const phoneData = data as LookupResult;
        if (!phoneData.user_id && values.name) {
          message.error('Không có quyền cập nhật tên vì không có user_id!');
          return;
        }

        if (!phoneData.number) {
          message.error('Không có quyền cập nhật số điện thoại vì không có number!');
          return;
        }

        const response = await updatePhoneNumber({
          phoneNumber: phoneData.number,
          name: values.name,
          phoneType: values.phoneType
        });

        if (response.code === 200) {
          message.success('Cập nhật thành công!');
        } else {
          message.error(response.message);
        }
      }

      setIsEditing(false);

      setTimeout(() => {
        onClose(true);
      }, 1000);
    } catch (error) {
      //
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    form.resetFields();
  };

  useEffect(() => {
    if (isEditing && data && searchType === 'phone') {
      form.setFieldsValue({
        phoneType: PHONE_TYPE_OPTIONS.at(parseInt((data as LookupResult)?.phone_type))?.value
      });
    }
  }, [isEditing, data]);

  // Render fields based on data type
  const renderBasicInfoFields = () => {
    if (searchType === 'phone' || searchType === 'hotline') {
      return PhoneDetailFields({ data: data as LookupResult, isEditing }) as any;
    } else if (searchType === 'tax') {
      return TaxDetailFields({
        data: data as TaxPersonalResult | TaxBusinessResult,
        taxSubType: taxSubType || ''
      }) as any;
    }
    return [];
  };

  const renderAdditionalInfoFields = () => {
    if (searchType === 'phone' || searchType === 'hotline') {
      return PhoneAdditionalFields({ data: data as LookupResult, isEditing }) as any;
    } else if (searchType === 'tax') {
      return TaxAdditionalFields({ data: data as TaxPersonalResult | TaxBusinessResult }) as any;
    }
    return [];
  };

  useEffect(() => {
    if (!visible) {
      handleCancel();
      setReports([]);
    }
  }, [visible]);

  useEffect(() => {
    if (data) {
      fetchReportsByPhone(getIdentifier());
    }
  }, [data]);

  async function fetchReportsByPhone(phone: string) {
    const response = await QuanLySpamApi.getReportsByPhone({
      phone,
      page: 0,
      size: 999
    });
    if (response.data) {
      setReports(response.data.content);
    }
  }

  return (
    <Drawer
      title={
        <div className='flex items-center justify-between'>
          <div className='text-xl tracking-tight font-medium'>Chi tiết tra cứu</div>
          {canEdit && !isEditing ? (
            <Button
              type='primary'
              icon={<EditOutlined />}
              onClick={handleEdit}
              size='small'
              permissionKey={BUTTON_KEY.EDIT}
            >
              Chỉnh sửa
            </Button>
          ) : canEdit && isEditing ? (
            <Space>
              <Button
                type='primary'
                icon={<SaveOutlined />}
                onClick={handleSave}
                size='small'
                permissionKey={BUTTON_KEY.EDIT}
              >
                Lưu
              </Button>
              <Button icon={<CloseOutlined />} onClick={handleCancel} size='small' permissionKey={BUTTON_KEY.EDIT}>
                Hủy
              </Button>
            </Space>
          ) : null}
        </div>
      }
      open={visible}
      onClose={() => onClose()}
      maskClosable={true}
    >
      {data && (
        <div className='flex flex-col gap-2 p-4 h-full'>
          {/* Header */}
          <div className='flex items-center gap-3 mb-2'>
            <UserOutlined className='text-xl text-blue-500' />
            <Title level={3} className='mb-0 font-mono'>
              {getIdentifier()}
            </Title>
            <Tag color='blue' className='text-sm'>
              {searchType === 'tax' ? 'MST' : 'VLO'}
            </Tag>
          </div>

          <Form form={form} layout='vertical'>
            <Card>
              <Row gutter={16}>
                <Col span={12}>
                  <Descriptions
                    column={1}
                    title={'Thông tin cơ bản'}
                    size='small'
                    styles={{
                      header: {
                        marginBottom: 16
                      }
                    }}
                    items={renderBasicInfoFields()}
                  />
                </Col>
                <Col span={12}>
                  <Descriptions
                    column={1}
                    title={'Thông tin bổ sung'}
                    size='small'
                    styles={{
                      header: {
                        marginBottom: 16
                      }
                    }}
                    items={renderAdditionalInfoFields()}
                  />
                </Col>
              </Row>
            </Card>
          </Form>

          <div className='space-y-2 mt-4 flex-1 flex flex-col overflow-hidden'>
            <div className='flex items-center gap-2 mb-1'>
              <FlagOutlined className='text-orange-500' />
              <Title level={5} className='mb-0'>
                Báo cáo vi phạm
              </Title>
            </div>
            <Text className='text-gray-600 block mb-4'>
              Danh sách các báo cáo từ người dùng về {searchType === 'tax' ? 'mã số thuế' : 'số'} này
            </Text>

            <div className='space-y-3 overflow-auto flex-1 p-2'>
              {reports.length === 0 && (
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={
                    <div>
                      <h4 className='text-lg font-medium text-gray-900 mb-2'>Không có báo cáo vi phạm</h4>
                      <p className='text-gray-500'>Không có báo cáo vi phạm</p>
                    </div>
                  }
                />
              )}

              {reports.map((report) => (
                <div
                  key={report.id}
                  className='border border-gray-200 rounded-lg p-4 bg-gray-50 hover:shadow-sm transition-all duration-300'
                >
                  <div className='flex justify-between items-start mb-2'>
                    <Space>
                      <Tag color={getReportTypeColor(report.report_type)}>{getReportTypeText(report.report_type)}</Tag>
                    </Space>
                    <Text className='text-gray-500 text-sm'>{report.created_at}</Text>
                  </div>
                  <Text className='block mb-2'>{report.description}</Text>
                  <Text className='text-gray-600 text-sm'>Báo cáo bởi: {report.reporter_name}</Text>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Drawer>
  );
};

export default DetailDialog;
