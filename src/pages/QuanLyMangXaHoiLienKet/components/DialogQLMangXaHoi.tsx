import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { SocialMediaLinkDialogProps } from '../type';
import { Input, Modal, Select, Textarea } from '@/components/Atoms';
import { statusOptions } from '@/constants/common';
import { ActionEnums, StatusEnums } from '@/constants/enums';
import { QuanLyMangXaHoiApi } from '@/service/API';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

const DialogQLMangXaHoi: React.FC<SocialMediaLinkDialogProps> = ({ open, close, data, onSuccess, action }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (action === ActionEnums.Add) {
        values.status = StatusEnums.Active;
        handleAddSocialMediaLink(values);
      }

      if (action === ActionEnums.Edit) {
        if (!data?.id) return;
        values.id = data.id;
        handleEditSocialMediaLink(values);
      }
    });
  };

  const handleClose = () => {
    form.resetFields();
    close();
  };

  async function handleAddSocialMediaLink(newLink: QuanLyMangXaHoiApi.SocialMediaLink) {
    try {
      setLoading(true);
      const res = await QuanLyMangXaHoiApi.postSocialMediaLink(newLink);
      if (res.data) {
        onSuccess('Thêm mạng xã hội liên kết thành công');
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function handleEditSocialMediaLink(updatedLink: QuanLyMangXaHoiApi.SocialMediaLink) {
    if (!data?.id) return;

    try {
      setLoading(true);
      const res = await QuanLyMangXaHoiApi.putSocialMediaLink(updatedLink, data?.id);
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
  }, [data, open]);

  return (
    <Modal
      title={getTitleDialogByAction(action)}
      loading={loading}
      onCancel={() => handleClose()}
      footer={footerDialog(handleSubmit, handleClose, action)}
      width='max(30%, 600px)'
      open={open}
    >
      <Form layout='vertical' form={form} disabled={action === ActionEnums.View}>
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
            <Textarea label='Mô tả' name='description' placeholder='Nhập mô tả mạng xã hội' />
          </Col>
          <Col xl={24} lg={24} md={24} sm={24} xs={24}>
            <Input label='URL Icon' name='iconUrl' placeholder='Nhập URL icon mạng xã hội' required />
          </Col>

          {action !== ActionEnums.Add && (
            <Col xl={24} lg={24} md={24} sm={24} xs={24}>
              <Select label='Trạng thái' name='status' placeholder='Chọn trạng thái' options={statusOptions} />
            </Col>
          )}
        </Row>
      </Form>
    </Modal>
  );
};

export default DialogQLMangXaHoi;
