import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { CountryDialogProps } from '../type';
import { ImageUploader, Input, Modal, Select, Textarea } from '@/components/Atoms';
import { statusOptions } from '@/constants/common';
import { ActionEnums, StatusEnums } from '@/constants/enums';
import { QuanLyQuocGiaApi } from '@/service/API';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

const DialogQLQuocGia: React.FC<CountryDialogProps> = ({ open, close, data, onSuccess, action }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const formData = new FormData();

      // Prepare country data
      const countryData = { ...values };

      if (action === ActionEnums.Add) {
        countryData.status = StatusEnums.Active;
      }

      if (action === ActionEnums.Edit && data?.id) {
        countryData.id = data.id;
      }

      // Add dataCountry as JSON string (required by swagger)
      formData.append('dataCountry', JSON.stringify(countryData));

      // Add iconFile if exists (optional)
      if (selectedFile) {
        formData.append('iconFile', selectedFile);
      }

      if (action === ActionEnums.Add) {
        handleAddCountry(formData);
      }

      if (action === ActionEnums.Edit) {
        if (!data?.id) return;
        handleEditCountry(formData);
      }
    });
  };

  const handleClose = () => {
    form.resetFields();
    setSelectedFile(null);
    close();
  };

  async function handleAddCountry(formData: FormData) {
    try {
      setLoading(true);
      const res = await QuanLyQuocGiaApi.postCountry(formData);
      if (res.data) {
        onSuccess('Thêm quốc gia thành công');
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function handleEditCountry(formData: FormData) {
    if (!data?.id) return;

    try {
      setLoading(true);
      const res = await QuanLyQuocGiaApi.putCountry(data.id, formData);
      if (res.data) {
        onSuccess('Cập nhật quốc gia thành công');
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (data && open) {
      form.setFieldsValue(data);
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
              label='Logo quốc gia'
              description='PNG, JPG tối đa 2MB. Khuyến nghị 64×64px'
              disabled={action === ActionEnums.View}
              initialImageUrl={(data as any)?.imageUrl}
              maxSize={2}
              onFileChange={setSelectedFile}
            />
          </Col>

          {/* Form fields - Right side */}
          <Col xl={18} lg={18} md={24} sm={24} xs={24}>
            <Row gutter={[16, 16]}>
              <Col xl={24} lg={24} md={24} sm={24} xs={24}>
                <Input
                  label='Tên quốc gia'
                  name='name'
                  placeholder='Nhập tên đầy đủ của quốc gia'
                  required
                  rules={[ruleNoSpecialCharacter]}
                />
              </Col>
              <Col xl={12} lg={12} md={12} sm={12} xs={12}>
                <Input
                  label='Mã quốc gia'
                  name='code'
                  placeholder='Nhập mã quốc gia'
                  required
                  rules={[ruleNoSpecialCharacter]}
                />
              </Col>
              <Col xl={12} lg={12} md={12} sm={12} xs={12}>
                <Input
                  label='Mã điện thoại'
                  name='phoneCode'
                  placeholder='Nhập mã điện thoại (VD: +84)'
                  required
                  rules={[ruleNoSpecialCharacter]}
                />
              </Col>
              <Col xl={12} lg={12} md={12} sm={12} xs={12}>
                <Input
                  label='Thứ tự'
                  name='ordinal'
                  placeholder='Nhập thứ tự'
                  type='number'
                  rules={[ruleNoSpecialCharacter]}
                />
              </Col>
              {action !== ActionEnums.Add && (
                <Col xl={12} lg={12} md={12} sm={12} xs={12}>
                  <Select
                    label='Trạng thái'
                    name='status'
                    placeholder='Chọn trạng thái'
                    options={statusOptions}
                    required
                  />
                </Col>
              )}

              <Col xl={24} lg={24} md={24} sm={24} xs={24}>
                <Textarea label='Mô tả' name='description' placeholder='Nhập mô tả quốc gia' rows={4} />
              </Col>
            </Row>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default DialogQLQuocGia;
