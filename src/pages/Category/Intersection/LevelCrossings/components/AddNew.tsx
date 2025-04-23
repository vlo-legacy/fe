/* eslint-disable no-empty */
import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import dayjs from 'dayjs';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { LOCAL_STORAGE, PositionType } from '@/constants/common';
import { dataFake } from '@/constants/common';
import { CrossingDirection, GuardingStatus, LevelCrossingType } from '@/constants/common';
import {
  ruleDecimalNumber,
  ruleVnd,
  validateBigger,
  validateCoordinates,
  validateDistanceToKm0
} from '@/constants/validateCommon';
import { OrganizationApi, TrafficIntersectionApi } from '@/service/API';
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
  listDataDoanDuong?: any;
}

const AddNew: React.FC<AddNewProps> = ({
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
  const [listDoanDuong, setListDoanDuong] = useState<any>();
  const applyDate = Form.useWatch('applyDate', formCreate);
  const endDate = Form.useWatch('endDate', formCreate);
  const [recValidateKm0, setRecValidateKm0] = useState<any>({});

  useEffect(() => {
    if (listDataDoanDuong) {
      setListDoanDuong(listDataDoanDuong);
    } else {
      const getListDoanDuong = async () => {
        const userInfo = localStorage.getItem(LOCAL_STORAGE.USER_INFO);
        const user = JSON.parse(userInfo ? userInfo : '');
        try {
          const res = await TrafficIntersectionApi.getListRoad({
            page: 0,
            size: 100,
            organizationId: user.unitManagement
          });
          setListDoanDuong(res.data.content);
        } catch (error) {
        } finally {
        }
      };
      getListDoanDuong();
    }
  }, [open]);
  const onFinish = (values: any) => {
    values.applyDate = values.applyDate ? values.applyDate.format('DD/MM/YYYY') : null;
    values.endDate = values.endDate ? values.endDate.format('DD/MM/YYYY') : null;
    values.objectType = 'LEVEL_CROSSING';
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
      setRecValidateKm0({});
      return;
    }
    const record = listDataDoanDuong.find((e: { id: any }) => (e.id = value));
    formCreate.setFieldValue('organizationId', record.organizationId);
    setRecValidateKm0({
      distance: record.range,
      length: record.longs
    });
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
        roadFaceDistanceId: setValueForm?.roadFaceDistance?.id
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
                options={listDoanDuong}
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
                label='Ngày bắt đầu'
                name='applyDate'
                placeholder='dd/mm/yyyy'
                picker='date'
                required
                maxDate={endDate}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <DatePicker
                label='Ngày kết thúc'
                name='endDate'
                placeholder='dd/mm/yyyy'
                picker='date'
                minDate={applyDate}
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
                disabled={true}
                required
              />
            </Col>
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
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Loại đường ngang'
                name='levelCrossingType'
                options={LevelCrossingType}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn Loại đường ngang'
                required
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Lý trình'
                name='milestoneCode'
                // name='itinerary'
                placeholder='Nhập Lý trình'
                required
                rules={[ruleMaxLength(100)]}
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
                label='Chiều rộng(m)'
                placeholder='Nhập chiều rộng'
                name='width'
                rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Chiều giao cắt'
                placeholder='Chọn Chiều giao cắt'
                name='crossingDirection'
                options={CrossingDirection}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Tình trạng trực gác'
                placeholder='Nhập tình trạng trực gác'
                name='guardingStatus'
                options={GuardingStatus}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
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
              <Textarea label='Ghi chú' name='description' placeholder='Nhập ghi chú' rules={[ruleMaxLength(1000)]} />
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
export default AddNew;
