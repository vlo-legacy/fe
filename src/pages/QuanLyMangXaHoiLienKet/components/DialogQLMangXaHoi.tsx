import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { ImageUploader } from '../../QuanLyDanhSachNganHang/components/ImageUploader';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { SocialMediaLinkDialogProps } from '../type';
import { ImageUploader, Input, Modal, Select, Textarea } from '@/components/Atoms';
import { statusOptions } from '@/constants/common';
import { ActionEnums, StatusEnums } from '@/constants/enums';
import { QuanLyMangXaHoiApi } from '@/service/API';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

const DialogQLMangXaHoi: React.FC<SocialMediaLinkDialogProps> = ({ open, close, data, onSuccess, action }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const formData = new FormData();

      // Prepare social media link data
      const socialMediaData = { ...values };

      if (action === ActionEnums.Add) {
        socialMediaData.status = StatusEnums.Active;
      }

      // Add dataSocialMediaLink as JSON string (required by swagger)
      formData.append('dataSocialMediaLink', JSON.stringify(socialMediaData));

      // Add iconFile if exists (optional)
      if (selectedFile) {
        formData.append('iconFile', selectedFile);
      }

      if (action === ActionEnums.Add) {
        handleAddSocialMediaLink(formData);
      }

      if (action === ActionEnums.Edit) {
        if (!data?.id) return;
        handleEditSocialMediaLink(formData);
      }
    });
  };

  const handleClose = () => {
    form.resetFields();
    setSelectedFile(null);
    close();
  };

  async function handleAddSocialMediaLink(formData: FormData) {
    try {
      setLoading(true);
      const res = await QuanLyMangXaHoiApi.postSocialMediaLink(formData);
      if (res.data) {
        onSuccess('Thêm mạng xã hội liên kết thành công');
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function handleEditSocialMediaLink(formData: FormData) {
    if (!data?.id) return;

    try {
      setLoading(true);
      const res = await QuanLyMangXaHoiApi.putSocialMediaLink(data.id, formData);
      if (res.data) {
        onSuccess('Cập nhật mạng xã hội liên kết thành công');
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
          {/* Icon upload section - Left side */}
          <Col xl={6} lg={6} md={24} sm={24} xs={24}>
            <ImageUploader
              label='Icon mạng xã hội'
              description='PNG, JPG tối đa 2MB. Khuyến nghị 32×32px'
              disabled={action === ActionEnums.View}
              initialImageUrl={(data as any)?.iconUrl}
              maxSize={2}
              onFileChange={setSelectedFile}
            />
          </Col>

          {/* Form fields - Right side */}
          <Col xl={18} lg={18} md={24} sm={24} xs={24}>
            <Row gutter={[16, 16]}>
              <Col xl={24} lg={24} md={24} sm={24} xs={24}>
                <Input
                  label='Tên mạng xã hội'
                  name='name'
                  placeholder='Nhập tên mạng xã hội'
                  required
                  rules={[ruleNoSpecialCharacter]}
                />
              </Col>
              <Col xl={24} lg={24} md={24} sm={24} xs={24}>
                <Input
                  label='Mã mạng xã hội'
                  name='code'
                  placeholder='Nhập mã mạng xã hội'
                  required
                  rules={[ruleNoSpecialCharacter]}
                />
              </Col>
              <Col xl={24} lg={24} md={24} sm={24} xs={24}>
                <Textarea label='Mô tả' name='description' placeholder='Nhập mô tả mạng xã hội' rows={4} />
              </Col>

              {action !== ActionEnums.Add && (
                <Col xl={24} lg={24} md={24} sm={24} xs={24}>
                  <Select
                    label='Trạng thái'
                    name='status'
                    placeholder='Chọn trạng thái'
                    options={statusOptions}
                    required
                  />
                </Col>
              )}
            </Row>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default DialogQLMangXaHoi;
