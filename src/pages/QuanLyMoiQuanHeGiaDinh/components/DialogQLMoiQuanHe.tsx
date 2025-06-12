import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { FamilyRelationshipDialogProps } from '../type';
import { Input, Modal, Select, Textarea } from '@/components/Atoms';
import { statusOptions } from '@/constants/common';
import { ActionEnums, StatusEnums } from '@/constants/enums';
import { QuanLyMoiQuanHeGiaDinhApi } from '@/service/API';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

const DialogQLMoiQuanHe: React.FC<FamilyRelationshipDialogProps> = ({ open, close, data, onSuccess, action }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (action === ActionEnums.Add) {
        values.status = StatusEnums.Active;
        handleAddFamilyRelationship(values);
      }

      if (action === ActionEnums.Edit) {
        if (!data?.id) return;
        values.id = data.id;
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
      setLoading(true);
      const res = await QuanLyMoiQuanHeGiaDinhApi.postFamilyRelationship(newRelationship);
      if (res.data) {
        onSuccess('Thêm mối quan hệ gia đình thành công');
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function handleEditFamilyRelationship(updatedRelationship: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship) {
    if (!data?.id) return;

    try {
      setLoading(true);
      const res = await QuanLyMoiQuanHeGiaDinhApi.putFamilyRelationship(updatedRelationship, data?.id);
      if (res.data) {
        onSuccess('Cập nhật mối quan hệ gia đình thành công');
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
