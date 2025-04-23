import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import dayjs from 'dayjs';
import { TunnelType } from '../config';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { DirectionType, PositionType } from '@/constants/common';
import { dataFake } from '@/constants/common';
import {
  ruleDecimalNumber,
  ruleInteger,
  ruleVnd,
  validateBigger,
  validateCoordinates
} from '@/constants/validateCommon';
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
  listDataDoanDuong: any;
}

export const AddNew: React.FC<AddNewProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
  listDataDoanDuong
}) => {
  const [formCreate] = Form.useForm();
  const [dataDonVi, setDataDonVi] = useState<any>();
  const applyDate = Form.useWatch('applyDate', formCreate);
  const endDate = Form.useWatch('endDate', formCreate);

  const onFinish = (values: any) => {
    values.applyDate = values.applyDate ? values.applyDate.format('DD/MM/YYYY') : null;
    values.endDate = values.endDate ? values.endDate.format('DD/MM/YYYY') : null;
    values.objectType = 'ROAD';
    if (typeAction == 'edit') {
      values.id = setValueForm.id;
    }
    handleSubmit(values);
  };

  const onChangeCrossSection = (value: any) => {
    formCreate.setFieldsValue({
      distanceToKm0: null
    });
    if (!value) {
      formCreate.setFieldValue('organizationId', null);
      return;
    }
    const record = listDataDoanDuong.find((e: { id: any }) => (e.id = value));
    formCreate.setFieldValue('organizationId', record.organizationId);
  };

  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  const fetchTree = async () => {
    try {
      const res = await OrganizationApi.getTree();
      setDataDonVi(res?.data);
    } catch (error) {
      setDataDonVi([]);
    }
  };

  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue({
        ...setValueForm,
        applyDate: setValueForm.applyDate ? dayjs(setValueForm.applyDate, 'DD/MM/YYYY') : null,
        endDate: setValueForm.endDate ? dayjs(setValueForm.endDate, 'DD/MM/YYYY') : null,
        roadFaceDistanceId: setValueForm.roadFaceDistance?.id
      });
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);

  useEffect(() => {
    if (!open) {
      formCreate.resetFields();
    } else {
      fetchTree();
    }
  }, [open]);
  return (
    <Modal title={title} open={open} onCancel={onCancel} width='40%' cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values)}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Đoạn mặt cắt'
                name='roadFaceDistanceId'
                options={listDataDoanDuong}
                placeholder='Chọn đoạn mặt cắt'
                allowClear={true}
                showSearch={true}
                onChange={onChangeCrossSection}
                required
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                keySearch='name'
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input label='Tên' name='name' placeholder='Nhập tên' required rules={[ruleMaxLength(100)]} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <DatePicker
                label='Từ ngày'
                name='applyDate'
                placeholder='dd/mm/yyyy'
                picker='date'
                maxDate={endDate}
                required
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <DatePicker label='Đến ngày' name='endDate' placeholder='dd/mm/yyyy' picker='date' minDate={applyDate} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Loại hầm'
                placeholder='Chọn loại hầm'
                name='tunnelType'
                options={TunnelType}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Theo chiều'
                placeholder='Chọn theo chiều'
                name='directionType'
                options={DirectionType}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Treeselect
                options={swapOptions(dataDonVi ?? [])}
                label={'Đơn vị quản lý'}
                placeholder={`Chọn đơn vị quản lý`}
                multiple={false}
                name='organizationId'
                showParentName={true}
                disabled={true}
                required
              />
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
                required
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Vị trí'
                placeholder='Chọn vị trí'
                name='position'
                options={PositionType}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Chiều dài(m)'
                placeholder='Nhập chiều dài'
                name='length'
                required
                rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Chiều rộng(m)'
                placeholder='Nhập chiều rộng'
                name='width'
                rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Chiều cao'
                placeholder='Nhập chiều cao'
                name='height'
                required
                rules={[ruleDecimalNumber, { validator: validateBigger('Chiều cao', 0) }]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Số lượng cửa hầm'
                name='numberOfEntrances'
                placeholder='Nhập số lượng cửa hầm'
                rules={[ruleInteger, { validator: validateBigger('Số lượng cửa hầm', 0) }]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Khoảng cách so với Km0(m)'
                placeholder='Nhập khoảng cách so với Km0(m)'
                name='distanceToKm0'
                required
                rules={[ruleDecimalNumber]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input label='Giá trị(đồng)' name='cost' placeholder='Nhập giá trị (đồng)' rules={[ruleVnd]} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Textarea
                label='Tọa độ'
                name='coordinates'
                placeholder='Nhập tọa độ'
                rules={[
                  {
                    validator: (_, value) => validateCoordinates(value, 'Tọa độ')
                  }
                ]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Textarea label='Ghi chú' name='description' placeholder='Nhập ghi chú' rules={[ruleMaxLength(1000)]} />
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
