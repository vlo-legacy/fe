import React, { useEffect, useState } from 'react';
import { Button, Col, ColorPicker, Form, Image, Radio, Row, Space, Typography, Upload, message } from 'antd';
import { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { typeBridge } from '../config';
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
  const [formAddNew] = Form.useForm();
  const [dataDonVi, setDataDonVi] = useState<any>();
  const [isViTriTim, setIsViTriTim] = useState<any>(true);
  const applyDate = Form.useWatch('applyDate', formAddNew);
  const endDate = Form.useWatch('endDate', formAddNew);

  const onFinish = (values: any) => {
    values.applyDate = values.applyDate ? values.applyDate.format('DD/MM/YYYY') : null;
    values.endDate = values.endDate ? values.endDate.format('DD/MM/YYYY') : null;
    values.objectType = 'ROAD';
    values.width = Number(values.width);
    if (typeAction == 'edit') {
      values.id = setValueForm.id;
    }
    handleSubmit(values);
  };

  const onChangeCrossSection = (value: any) => {
    formAddNew.setFieldsValue({
      distanceFromKm0: null
    });
    if (!value) {
      formAddNew.setFieldValue('organizationId', null);
      return;
    }
    const record = listDataDoanDuong.find((e: { id: any }) => (e.id = value));
    formAddNew.setFieldValue('organizationId', record.organizationId);
  };

  const onChangeViTri = (value: any) => {
    setIsViTriTim(value == 'CENTER' ? false : true);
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
      formAddNew.setFieldsValue({
        ...setValueForm,
        applyDate: setValueForm.applyDate ? dayjs(setValueForm.applyDate, 'DD/MM/YYYY') : null,
        endDate: setValueForm.endDate ? dayjs(setValueForm.endDate, 'DD/MM/YYYY') : null,
        roadFaceDistanceId: setValueForm.roadFaceDistance?.id
      });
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
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      width={'60%'}
      cancelText='Hủy'
      onOk={() => formAddNew.submit()}
    >
      <Form form={formAddNew} disabled={disabled} onFinish={onFinish}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Select
                label='Đường'
                placeholder='Chọn đoạn mặt cắt'
                name='roadFaceDistanceId'
                onChange={onChangeCrossSection}
                options={listDataDoanDuong}
                allowClear={true}
                showSearch={true}
                required
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                keySearch='name'
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input label='Tên' name='name' placeholder='Nhập tên' required rules={[ruleMaxLength(100)]} />
            </Col>
            <Col xxl={4} xl={4} sm={4}>
              <DatePicker
                label='Ngày bắt đầu'
                placeholder='dd/mm/yyyy'
                name='applyDate'
                picker='date'
                required
                maxDate={endDate}
              />
            </Col>
            <Col xxl={4} xl={4} sm={4}>
              <DatePicker
                label='Ngày kết thúc'
                placeholder='dd/mm/yyyy'
                name='endDate'
                picker='date'
                minDate={applyDate}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Select
                label='Loại cầu khác'
                placeholder='Chọn loại cầu khác'
                name='bridgeType'
                options={typeBridge}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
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
            <Col xxl={8} xl={8} sm={8}>
              <Col sm={24} className='px-1'>
                <Treeselect
                  options={swapOptions(dataDonVi ?? [])}
                  label={'Đơn vị quản lý'}
                  placeholder={`Chọn đơn vị quản lý`}
                  multiple={false}
                  name='organizationId'
                  showParentName={true}
                  disabled={true}
                />
              </Col>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Khoảng cách so với Km0(m)'
                name='distanceToKm0'
                placeholder='Nhập khoảng cách so với Km0(m)'
                required
                rules={[ruleDecimalNumber]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Select
                label='Vị trí'
                placeholder='Chọn vị trí'
                name='position'
                options={PositionType}
                onChange={onChangeViTri}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
            {isViTriTim && (
              <Col xxl={8} xl={8} sm={8}>
                <Input
                  label='Khoảng cách mép đường(m)'
                  placeholder='Nhập khoảng cách mép đường (m)'
                  name='roadEdgeDistance'
                  required
                  rules={[ruleDecimalNumber]}
                />
              </Col>
            )}
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Chiều dài'
                name='length'
                placeholder='Nhập chiều dài (m)'
                required
                rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Chiều rộng'
                placeholder='Nhập chiều rộng (m)'
                name='width'
                required
                rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Tải trọng thiết kế'
                name='designLoad'
                placeholder='Nhập tải trọng thiết kế'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Tải trọng thực tế'
                name='actualLoad'
                placeholder='Nhập tải trọng thực tế'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Diện tích mặt cầu(m2)'
                name='bridgeSurfaceArea'
                placeholder='Nhập Diện tích mặt cầu'
                rules={[ruleDecimalNumber, { validator: validateBigger('Diện tích mặt cầu', 0) }]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Diện tích sơn sắt thép(m2)'
                placeholder='Nhập diện tích sơn sắt thép'
                name='steelPaintedArea'
                rules={[ruleDecimalNumber, { validator: validateBigger('Diện tích sơn sắt thép', 0) }]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Diện tích sơn bê tông(m2)'
                placeholder='Nhập diện tích sơn bê tông'
                name='concretePaintedArea'
                rules={[ruleDecimalNumber, { validator: validateBigger('Diện tích sơn bê tông', 0) }]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Lỗ thoát nước'
                name='drainageHoles'
                placeholder='Nhập số lượng lỗ thoát nước'
                rules={[ruleInteger]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Bộ hành BTXM(m2)'
                name='concretePedestrianArea'
                placeholder='Nhập diện tích bộ hành BTXM'
                rules={[ruleDecimalNumber]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Bộ hành lát gạch(m2)'
                placeholder='Nhập diện tích bộ hành lát gạch'
                name='tiledPedestrianArea'
                rules={[ruleDecimalNumber]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input label='Loại gạch' placeholder='Nhập tên loại gạch' name='tileType' rules={[ruleMaxLength(100)]} />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Khung hạn chế'
                placeholder='Nhập kích thước Khung hạn chế'
                name='limitFrame'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Kết cấu mố cầu'
                placeholder='Nhập kết cấu mố cầu'
                name='abutmentStructure'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Kết cấu trụ cầu'
                placeholder='Nhập kết cấu trụ cầu'
                name='pillarStructure'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Kết cấu nhịp cầu'
                placeholder='Nhập kết cấu nhịp cầu'
                name='spanStructure'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Kết cấu gối cầu'
                placeholder='Nhập kết cấu gối cầu'
                name='bearingStructure'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input label='Sơ đồ nhịp' placeholder='Nhập sơ đồ nhịp' name='spanDiagram' rules={[ruleMaxLength(100)]} />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Số nhịp'
                placeholder='Nhập số nhịp'
                name='numberOfSpans'
                rules={[ruleInteger, { validator: validateBigger('Số nhịp', 0) }]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Chiều cao hạn chế'
                placeholder='Nhập chiều cao hạn chế'
                name='limitedHeight'
                rules={[ruleDecimalNumber, { validator: validateBigger('Chiều cao hạn chế', 0) }]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Loại mái che'
                placeholder='Nhập loại mái che'
                name='roofType'
                rules={[ruleMaxLength(100)]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Ống thoát nước(md)'
                placeholder='Nhập kích thước ống thoát nước'
                name='drainagePipe'
                rules={[ruleDecimalNumber, { validator: validateBigger('Ống thoát nước', 0) }]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Input
                label='Tấm tôn sàn mặt cầu đi bộ(3*1.27)'
                placeholder='Nhập số lượng'
                name='bridgeDeckPlates'
                rules={[ruleInteger]}
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Select
                label='Tình trạng'
                placeholder='Chọn tình trạng'
                name='statusId'
                options={dataFake}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
            <Col xxl={8} xl={8} sm={8}>
              <Input label='Giá trị(đồng)' name='cost' placeholder='Nhập giá trị(đồng)' rules={[ruleVnd]} />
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
              <Textarea label='Ghi chú' name='note' placeholder='Nhập ghi chú' rules={[ruleMaxLength(1000)]} />
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
