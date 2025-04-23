import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { Input, Modal, Select, DatePicker } from '@/components/Atoms';
import dayjs from 'dayjs';
import { dataFake } from '@/constants/common';
import { BigBridgeApi } from '@/service/API';
import { ruleMaxLength } from '@/utilities/form/rules/common';

interface AddNewProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  typeAction: string;
}

export const AddNew: React.FC<AddNewProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
}) => {
  const [formCreate] = Form.useForm();
  const [foundationStructure, setFoundationStructure] = useState<any>([]);
  const [bodyStructure, setBodyStructure] = useState<any>([]);
  const onFinish = (values: any) => {
    values.appliedDate = values.appliedDate ? values.appliedDate.format('DD/MM/YYYY') : null
    if (typeAction == 'edit') {
      values.id = setValueForm.id
    }
    handleSubmit(values);
  };

  const getListFoundationStructure = async () => {
    try {
      const res = await BigBridgeApi.getFoundationStructure();
      setFoundationStructure(res?.data?.content);
    } catch (error) {
      console.error(error);
    } finally {

    }
  };

  const getListBodyStructure = async () => {
    try {
      const res = await BigBridgeApi.getBodyStructure();
      setBodyStructure(res?.data?.content);
    } catch (error) {
      console.error(error);
    } finally {

    }
  };


  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue({
        ...setValueForm,
        appliedDate: setValueForm.appliedDate ? dayjs(setValueForm.appliedDate, "DD/MM/YYYY") : null,
      });
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);

  useEffect(() => {
    if (!open) {
      formCreate.resetFields();
    } else {
      getListFoundationStructure()
      getListBodyStructure()
    }
  }, [open]);

  useEffect(() => {

  }, []);
  return (
    <Modal title={title} open={open} onCancel={onCancel} width={'30%'} cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values)}>
        <div className='flex flex-col gap-2 p-2' >
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Input
                label='Tên'
                name='name'
                placeholder='Nhập tên'
                required
                rules={[ruleMaxLength(100)]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <DatePicker
                label='Ngày áp dụng'
                name='appliedDate'
                placeholder='Chọn ngày áp dụng'
                picker='date'
                required
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Select
                label='Tình trạng'
                name='statusId'
                options={dataFake}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn tình trạng'
                required
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Select
                label='Kết cấu móng'
                name='foundationStructureId'
                options={foundationStructure}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn kết cấu móng'
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Select
                label='Kết cấu thân'
                name='bodyStructureId'
                options={bodyStructure}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn kết cấu thân'
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              />
            </Col>
          </Row>
        </div>
      </Form>
    </Modal >
  );
};
