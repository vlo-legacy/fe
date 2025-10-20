import React, { useEffect } from 'react';
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';
import { Col, Form, Row, notification } from 'antd';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { FamilyRelationshipDialogProps } from '../type';
import { Input, Modal, Select, Textarea } from '@/components/Atoms';
import { statusOptions } from '@/constants/common';
import { ActionEnums } from '@/constants/enums';
import { QuanLyMoiQuanHeGiaDinhApi } from '@/service/API';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

interface CreateFamilyRelationshipResponse {
  createFamilyRelationship: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship;
}

interface UpdateFamilyRelationshipResponse {
  updateFamilyRelationship: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship;
}

const CREATE_FAMILY_RELATIONSHIP = gql`
  mutation CreateFamilyRelationship($input: FamilyRelationshipInput!) {
    createFamilyRelationship(input: $input) {
      name
      description
    }
  }
`;

const UPDATE_FAMILY_RELATIONSHIP = gql`
  mutation UpdateFamilyRelationship($id: ID!, $input: FamilyRelationshipInput!) {
    updateFamilyRelationship(id: $id, input: $input) {
      name
      description
    }
  }
`;

const DialogQLMoiQuanHe: React.FC<FamilyRelationshipDialogProps> = ({ open, close, data, onSuccess, action }) => {
  const [form] = Form.useForm();

  const [createFamilyRelationship, { loading: createLoading, error: createError }] = useMutation<
    CreateFamilyRelationshipResponse,
    { input: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship }
  >(CREATE_FAMILY_RELATIONSHIP, {
    context: { clientName: 'userGraph' }
  });

  const [updateFamilyRelationship, { loading: updateLoading, error: updateError }] = useMutation<
    UpdateFamilyRelationshipResponse,
    { id: string; input: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship }
  >(UPDATE_FAMILY_RELATIONSHIP, {
    context: { clientName: 'userGraph' }
  });

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (action === ActionEnums.Add) {
        delete values.code;
        handleAddFamilyRelationship(values);
      }

      if (action === ActionEnums.Edit) {
        if (!data?.id) return;
        handleEditFamilyRelationship(values);
      }
    });
  };

  const handleClose = () => {
    form.resetFields();
    close();
  };

  async function handleAddFamilyRelationship(newRelationship: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship) {
    try {
      const { data: response } = await createFamilyRelationship({
        variables: {
          input: newRelationship
        }
      });
      if (response?.createFamilyRelationship) {
        onSuccess('Thêm mối quan hệ gia đình thành công');
      }
    } catch (error) {
      notification.error({
        message: 'Lỗi khi thêm mới mối quan hệ gia đình',
        description: createError?.message
      });
    }
  }

  async function handleEditFamilyRelationship(updatedRelationship: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship) {
    if (!data?.id) return;

    try {
      const { data: response } = await updateFamilyRelationship({
        variables: {
          id: data.id,
          input: updatedRelationship
        }
      });
      if (response?.updateFamilyRelationship) {
        onSuccess('Cập nhật mối quan hệ gia đình thành công');
      }
    } catch (error) {
      notification.error({
        message: 'Lỗi khi cập nhật mối quan hệ gia đình',
        description: updateError?.message
      });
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
      loading={createLoading || updateLoading}
      onCancel={() => handleClose()}
      footer={footerDialog(handleSubmit, handleClose, action)}
      width='max(30%, 600px)'
      open={open}
    >
      <Form layout='vertical' form={form} disabled={action === ActionEnums.View}>
        <Row gutter={[16, 16]}>
          <Col xl={24} lg={24} md={24} sm={24} xs={24}>
            <Input
              label='Tên mối quan hệ'
              name='name'
              placeholder='Nhập tên mối quan hệ'
              required
              rules={[ruleNoSpecialCharacter]}
            />
          </Col>
          <Col xl={24} lg={24} md={24} sm={24} xs={24}>
            <Input
              label='Mã mối quan hệ'
              name='code'
              placeholder='Nhập mã mối quan hệ'
              required
              rules={[ruleNoSpecialCharacter]}
            />
          </Col>
          <Col xl={24} lg={24} md={24} sm={24} xs={24}>
            <Textarea label='Mô tả' name='description' placeholder='Nhập mô tả mối quan hệ' />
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

export default DialogQLMoiQuanHe;
