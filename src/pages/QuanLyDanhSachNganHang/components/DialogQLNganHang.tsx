import React, { useEffect, useState } from 'react';
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';
import { Col, Form, Row, message } from 'antd';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { BankDialogProps } from '../type';
import { ImageUploader, Input, Modal, Select, Textarea } from '@/components/Atoms';
import { bankStatusOptions } from '@/constants/common';
import { ActionEnums, BankStatusEnums } from '@/constants/enums';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

const CREATE_BANK = gql`
  mutation CreateBank($input: BankInput!) {
    createBank(input: $input) {
      name
      code
      swiftCode
      hotline
      imageUrl
      description
      status
    }
  }
`;

const DialogQLNganHang: React.FC<BankDialogProps> = ({ open, close, data, onSuccess, action }) => {
  const [form] = Form.useForm();
  const [createBank, { data: createdData, loading, error }] = useMutation(CREATE_BANK, {
    context: { clientName: 'infoGraph' }
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    if (createdData) {
      onSuccess('Thêm ngân hàng thành công');
    }

    if (error) {
      // Handle error (you can customize this as needed)
      message.error('Đã có lỗi xảy ra. Vui lòng thử lại.');
    }
  }, [createdData, error]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const formData = new FormData();

      // Prepare bank data
      const bankData = { ...values };

      if (action === ActionEnums.Add) {
        bankData.status = BankStatusEnums.Active;
      }

      if (action === ActionEnums.Edit && data?.id) {
        bankData.id = data.id;
      }

      // Add dataBank as JSON string (required by swagger)
      formData.append('dataBank', JSON.stringify(bankData));

      // Add iconFile if exists (optional)
      if (selectedFile) {
        formData.append('iconFile', selectedFile);
      }

      if (action === ActionEnums.Add) {
        createBank({
          variables: {
            input: {
              name: bankData.name,
              code: bankData.code,
              swiftCode: bankData.swiftCode,
              hotline: bankData.hotline,
              imageUrl: '/',
              description: bankData.description,
              status: 1
            }
          }
        });
      }

      if (action === ActionEnums.Edit) {
        if (!data?.id) return;
        // handleEditBank(formData);
      }
    });
  };

  const handleClose = () => {
    form.resetFields();
    setSelectedFile(null);
    close();
  };

  // async function handleAddBank(formData: FormData) {
  //   try {
  //     setLoading(true);

  //     const res = await QuanLyNganHangApi.postBank(formData);

  //     if (res.data) {
  //       onSuccess('Thêm ngân hàng thành công');
  //     }
  //   } catch (error) {
  //     //
  //   } finally {
  //     setLoading(false);
  //   }
  // }

  // async function handleEditBank(formData: FormData) {
  //   if (!data?.id) return;

  //   try {

  //     const res = await QuanLyNganHangApi.putBank(data.id, formData);

  //     if (res.data) {
  //       onSuccess('Cập nhật ngân hàng thành công');
  //     }
  //   } catch (error) {
  //     //
  //   } finally {
  //   }
  // }

  useEffect(() => {
    if (data && open) {
      form.setFieldsValue({
        ...data,
        swiftCode: data.swift_code
      });
    }
    if (open) {
      setSelectedFile(null);
    }
  }, [data, open]);

  return (
    <Modal
      title={getTitleDialogByAction(action)}
      loading={loading}
      onCancel={() => handleClose()}
      footer={footerDialog(handleSubmit, handleClose, action)}
      width='max(35%, 680px)'
      open={open}
    >
      <Form layout='vertical' form={form} disabled={action === ActionEnums.View}>
        <Row gutter={[16, 16]}>
          {/* Logo upload section - Left side */}
          <Col xl={6} lg={6} md={24} sm={24} xs={24}>
            <ImageUploader
              label='Logo ngân hàng'
              disabled={action === ActionEnums.View}
              initialImageUrl={data?.image_url}
              maxSize={2}
              onFileChange={setSelectedFile}
            />
          </Col>

          {/* Form fields - Right side */}
          <Col xl={18} lg={18} md={24} sm={24} xs={24}>
            <Row gutter={[16, 16]}>
              {/* Tên ngân hàng */}
              <Col xl={24} lg={24} md={24} sm={24} xs={24}>
                <Input
                  label='Tên ngân hàng'
                  name='name'
                  placeholder='Nhập tên đầy đủ của ngân hàng'
                  required
                  rules={[ruleNoSpecialCharacter]}
                />
              </Col>

              {/* Mã ngân hàng và Mã SWIFT */}
              <Col xl={12} lg={12} md={12} sm={24} xs={24}>
                <Input
                  label='Mã ngân hàng'
                  name='code'
                  placeholder='Nhập mã ngân hàng'
                  required
                  rules={[ruleNoSpecialCharacter]}
                />
              </Col>
              <Col xl={12} lg={12} md={12} sm={24} xs={24}>
                <Input
                  label='Mã SWIFT'
                  name='swiftCode'
                  placeholder='Nhập mã SWIFT'
                  required
                  rules={[ruleNoSpecialCharacter]}
                />
              </Col>

              {/* Trạng thái (chỉ hiển thị khi không phải Add) */}
              {action !== ActionEnums.Add && (
                <Col xl={24} lg={24} md={24} sm={24} xs={24}>
                  <Select
                    label='Trạng thái'
                    name='status'
                    placeholder='Chọn trạng thái'
                    options={bankStatusOptions}
                    allowClear={false}
                  />
                </Col>
              )}

              <Col xl={24} lg={24} md={24} sm={24} xs={24}>
                <Textarea label='Mô tả' name='description' placeholder='Nhập mô tả ngân hàng' rows={4} />
              </Col>
            </Row>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default DialogQLNganHang;
