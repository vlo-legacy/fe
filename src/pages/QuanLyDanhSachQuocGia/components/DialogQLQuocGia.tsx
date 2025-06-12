import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { CountryDialogProps } from '../type';
import { Input, Modal, Select } from '@/components/Atoms';
import { statusOptions } from '@/constants/common';
import { ActionEnums, StatusEnums } from '@/constants/enums';
import { QuanLyQuocGiaApi } from '@/service/API';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

const DialogQLQuocGia: React.FC<CountryDialogProps> = ({ open, close, data, onSuccess, action }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      if (action === ActionEnums.Add) {
        values.status = StatusEnums.Active;
        handleAddCountry(values);
      }

      if (action === ActionEnums.Edit) {
        if (!data?.id) return;
        values.id = data.id;
        handleEditCountry(values);
      }
    });
  };

  const handleClose = () => {
    form.resetFields();
    close();
  };

  async function handleAddCountry(newCountry: QuanLyQuocGiaApi.Country) {
    try {
      setLoading(true);
      const res = await QuanLyQuocGiaApi.postCountry(newCountry);
      if (res.data) {
        onSuccess('Thêm quốc gia thành công');
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  }

  async function handleEditCountry(updatedCountry: QuanLyQuocGiaApi.Country) {
    if (!data?.id) return;

    try {
      setLoading(true);
      const res = await QuanLyQuocGiaApi.putCountry(updatedCountry, data?.id);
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
              placeholder='Nhập mã điện thoại'
              required
              rules={[ruleNoSpecialCharacter]}
            />
          </Col>
          <Col xl={24} lg={24} md={24} sm={24} xs={24}>
            <Input label='URL ảnh cờ' name='imageUrl' placeholder='Nhập URL ảnh cờ' required />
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

export default DialogQLQuocGia; 