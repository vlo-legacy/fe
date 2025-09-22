import React, { useEffect, useState } from 'react';
import { Col, Form, Row, notification } from 'antd';
import { upperCase } from 'lodash';
import { footerDialog, getTitleDialogByAction } from '../helper';
import { DialogBankAccountProps } from '../type';
import { Input, Modal, Select } from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';
import { bankAccountTypeOptions, classificationOptions } from '@/constants/common';
import { ActionEnums } from '@/constants/enums';
import { QuanLyDuyetBaoCaoTKNHApi } from '@/service/API';
import { ruleNoSpecialCharacter } from '@/utilities/form/rules/common';

const DialogBankAccount: React.FC<DialogBankAccountProps> = ({
  open,
  close,
  data,
  action,
  bankAvailable,
  countriesAvailable
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      values.classification = Number(values.classification);
      delete values.verified;

      fetchSaveBankAccount({ values });
    });
  };

  const handleClose = () => {
    form.resetFields();
    close(false);
  };

  const fetchSaveBankAccount = async ({ values }: { values: QuanLyDuyetBaoCaoTKNHApi.PostBankAccountRequest }) => {
    try {
      setLoading(true);
      const res = await QuanLyDuyetBaoCaoTKNHApi.postBankAccount(values);
      if (res) {
        close(true);
        notification.success({
          message: 'Đã lưu thành công'
        });
      }
    } catch (error) {
      //
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (data && open) {
      form.setFieldsValue({
        ...data,
        country_code: data?.country_code ? upperCase(data.country_code) : ''
      });

      if (action === ActionEnums.Add) {
        form.setFieldsValue({
          verified: true
        });
      }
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
          {/* Tên ngân hàng */}
          <Col xl={12} lg={12} md={12} sm={24} xs={24}>
            <Input
              label='Tên tài khoản'
              name='account_name'
              placeholder='Nhập tên đầy đủ của tài khoản'
              required
              rules={[ruleNoSpecialCharacter]}
            />
          </Col>

          <Col xl={12} lg={12} md={12} sm={24} xs={24}>
            <Input
              label='Số tài khoản'
              name='account_number'
              placeholder='Nhập số tài khoản'
              required
              rules={[ruleNoSpecialCharacter]}
            />
          </Col>

          {/* Mã ngân hàng và Mã SWIFT */}
          <Col xl={24} lg={24} md={24} sm={24} xs={24}>
            <Select
              label='Ngân hàng'
              name='bank_id'
              placeholder='Chọn ngân hàng'
              options={bankAvailable ?? []}
              required
              rules={[ruleNoSpecialCharacter]}
            />
          </Col>

          <Col xl={24} lg={24} md={24} sm={24} xs={24}>
            <Select
              label='Quốc gia'
              name='country_code'
              placeholder='Chọn quốc gia'
              options={countriesAvailable ?? []}
              required
              rules={[ruleNoSpecialCharacter]}
            />
          </Col>

          <Col xl={12} lg={12} md={12} sm={24} xs={24}>
            <Select
              label='Loại tài khoản'
              name='account_type'
              placeholder='Chọn loại tài khoản'
              options={bankAccountTypeOptions}
            />
          </Col>

          <Col xl={12} lg={12} md={12} sm={24} xs={24}>
            <Select
              label='Nhãn tài khoản'
              name='classification'
              placeholder='Chọn loại tài khoản'
              options={classificationOptions}
              required
            />
          </Col>

          <Col xl={24} lg={24} md={24} sm={24} xs={24} style={{ display: 'flex', alignItems: 'center' }}>
            <Checkbox label='Xác thực' name='verified' initialValue={true} disabled />{' '}
            {action !== ActionEnums.View && (
              <p className='text-xs text-gray-500 italic'>
                (Khi thêm tài khoản ngân hàng, hệ thống sẽ tự động ghi nhận trạng thái <b>Đã xác thực</b> cho tài khoản
                này)
              </p>
            )}
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default DialogBankAccount;
