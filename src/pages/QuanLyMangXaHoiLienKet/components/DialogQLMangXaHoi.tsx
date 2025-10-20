import React, { useEffect, useState } from 'react';
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';
import { Col, Form, Row, message } from 'antd';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { SocialMediaLinkDialogProps, UpdateSocialMediaLink } from '../type';
import { ImageUploader, Input, Modal, Select, Textarea } from '@/components/Atoms';
import { statusOptions } from '@/constants/common';
import { ActionEnums } from '@/constants/enums';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

const CREATE_SOCIAL_MEDIA_LINK = gql`
  mutation SocialMediaLinks($input: SocialMediaLinkInput!) {
    createSocialMediaLink(input: $input) {
      name
      code
      description
    }
  }
`;

const UPDATE_SOCIAL_MEDIA_LINK = gql`
  mutation UpdateSocialMediaLink($id: ID!, $input: SocialMediaLinkInput!) {
    updateSocialMediaLink(id: $id, input: $input) {
      name
      code
      description
    }
  }
`;

const DialogQLMangXaHoi: React.FC<SocialMediaLinkDialogProps> = ({ open, close, data, onSuccess, action }) => {
  const [form] = Form.useForm();
  // TODO: Hanlde image upload
  const [_, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const [createSocialMediaLink, { data: createdData, loading: creatingLoading, error }] =
    useMutation<UpdateSocialMediaLink>(CREATE_SOCIAL_MEDIA_LINK, {
      context: { clientName: 'userGraph' }
    });

  const [updateSocialMediaLink, { data: updatedData, loading: mutationLoading, error: updateError }] =
    useMutation<UpdateSocialMediaLink>(UPDATE_SOCIAL_MEDIA_LINK, {
      context: { clientName: 'userGraph' }
    });

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (action === ActionEnums.Add) {
        createSocialMediaLink({
          variables: {
            input: {
              code: values.code,
              name: values.name,
              description: values.description
            }
          }
        });
      }

      if (action === ActionEnums.Edit) {
        if (!data?.id) return;

        updateSocialMediaLink({
          variables: {
            id: data.id,
            input: {
              code: values.code,
              name: values.name,
              description: values.description
            }
          }
        });
      }
    });
  };

  const handleClose = () => {
    form.resetFields();
    setSelectedFile(null);
    close();
  };

  useEffect(() => {
    if (createdData && !error) {
      onSuccess('Thêm mạng xã hội liên kết thành công');
      return;
    }

    if (error) {
      // Handle error (you can customize this as needed)
      message.error('Đã có lỗi xảy ra. Vui lòng thử lại.');
    }
  }, [createdData, error]);

  useEffect(() => {
    if (updatedData && !updateError) {
      onSuccess('Cập nhật mạng xã hội liên kết thành công');
      return;
    }
    if (updateError) {
      // Handle error (you can customize this as needed)
      message.error('Đã có lỗi xảy ra. Vui lòng thử lại.');
    }
  }, [updatedData, updateError]);

  useEffect(() => {
    if (creatingLoading || mutationLoading) {
      setLoading(true);
    } else {
      setLoading(false);
    }
  }, [creatingLoading, mutationLoading]);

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
