import React, { useEffect, useState } from 'react';
import { Button, Col, ColorPicker, Form, Image, Radio, Row, Space, Typography, Upload, message } from 'antd';
import { Dayjs } from 'dayjs';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { dataFake } from '@/constants/common';
import { ruleDecimalNumber, ruleVnd, validateBigger, validateCoordinates } from '@/constants/validateCommon';
import { OrganizationApi } from '@/service/API';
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
  listTypeBridge: any;
}

export const AddNew: React.FC<AddNewProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
  listTypeBridge
}) => {
  const [formAddNew] = Form.useForm();
  const [dataDonVi, setDataDonVi] = useState<any>();

  const onFinish = (values: any) => {
    values.objectType = 'BIG_BRIDGE';
    if (typeAction == 'edit') {
      values.id = setValueForm.id;
    }
    handleSubmit(values);
  };

  const fetchTree = async () => {
    try {
      const res = await OrganizationApi.getTree();
      setDataDonVi(res?.data);
    } catch (error) {
      setDataDonVi([]);
    }
  };

  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  useEffect(() => {
    if (setValueForm) {
      formAddNew.setFieldsValue(setValueForm);
    } else {
      formAddNew.resetFields();
    }
  }, [setValueForm]);

  useEffect(() => {
    if (!open) {
      formAddNew.resetFields();
    }
  }, [open]);
  useEffect(() => {
    fetchTree();
  }, []);
  return (
    <Modal title={title} open={open} onCancel={onCancel} width={700} cancelText='Hủy' onOk={() => formAddNew.submit()}>
      <Form form={formAddNew} disabled={disabled} onFinish={onFinish}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Input label='Tên' name='name' placeholder='Nhập tên' required rules={[ruleMaxLength(100)]} />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Loại cầu lớn'
                name='bridgeTypeId'
                options={listTypeBridge}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn loại cầu lớn'
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                required
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Treeselect
                options={swapOptions(dataDonVi ?? [])}
                label={'Đơn vị quản lý'}
                placeholder={`Chọn đơn vị quản lý`}
                multiple={false}
                name='organizationId'
                showParentName={true}
                required
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Năm đưa vào sử dụng'
                placeholder='Chọn năm đưa vào sử dụng'
                name='yearInUse'
                rules={[
                  {
                    pattern: /^[1-9]\d{3}$/,
                    message: 'Vui lòng nhập năm hợp lệ (ví dụ: 2023)'
                  },
                  {
                    validator: (_, value) => {
                      if (value && (value < 1900 || value > 2100)) {
                        return Promise.reject(new Error('Năm phải nằm trong khoảng từ 1900 đến 2100!'));
                      }
                      return Promise.resolve();
                    }
                  }
                ]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Khoảng cách so với Km0(m)'
                name='distanceToKm0'
                placeholder='Nhập khoảng cách so với Km0(m)'
                required
                rules={[ruleDecimalNumber]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Chiều dài'
                name='length'
                placeholder='Nhập chiều dài (m)'
                required
                rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Tải trọng thiết kế'
                name='designLoad'
                placeholder='Nhập tải trọng thiết kế'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Tải trọng thực tế'
                name='actualLoad'
                placeholder='Nhập tải trọng thực tế'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Chiều cao hạn chế'
                name='limitedHeight'
                placeholder='Nhập chiều cao hạn chế'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input label='Tĩnh không' name='clearance' placeholder='Nhập tĩnh không' rules={[ruleMaxLength(100)]} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Tình trạng'
                name='statusId'
                options={dataFake}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn tình trạng'
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input label='Giá trị(đồng)' name='cost' placeholder='Nhập giá trị (đồng)' rules={[ruleVnd]} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Textarea
                name='coordinates'
                label='Tọa độ'
                placeholder='Nhập tọa độ'
                style={{ height: 80, resize: 'none' }}
                rules={[
                  {
                    validator: (_, value) => validateCoordinates(value, 'Tọa độ')
                  }
                ]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Textarea label='Ghi chú' name='note' placeholder='Nhập ghi chú' rules={[ruleMaxLength(1000)]} />
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
