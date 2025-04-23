import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { Input, Modal, Select, DatePicker, Textarea } from '@/components/Atoms';
import dayjs from 'dayjs';
import Treeselect from '@/components/Atoms/TreeSelect';
import { dataFake } from '@/constants/common';
import { PositionType, BelongsRoute } from '@/constants/common';
import { ruleDecimalNumber, validateBigger, validateCoordinates } from '@/constants/validateCommon';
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
  listArea: any;
  listDataDonVi: any;
  listDataDoanDuong: any;
  idIntersection: any;

}

export const AddNew: React.FC<AddNewProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
  listArea,
  listDataDonVi,
  listDataDoanDuong,
  idIntersection,
}) => {
  const [formCreate] = Form.useForm();
  const [isMain, setIsMain] = useState<boolean>(false);
  const applyDate = Form.useWatch('applyDate', formCreate);
  const endDate = Form.useWatch('endDate', formCreate);
  const onFinish = (values: any) => {
    values.applyDate = values.applyDate ? values.applyDate.format('DD/MM/YYYY') : null
    values.endDate = values.endDate ? values.endDate.format('DD/MM/YYYY') : null
    values.intersectionId = idIntersection
    const saveData = {
      ...values,
    };
    if (typeAction == 'edit') {
      saveData.id = setValueForm.id
    }
    handleSubmit(saveData);
  };


  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue({
        ...setValueForm,
        applyDate: setValueForm.applyDate ? dayjs(setValueForm.applyDate, "DD/MM/YYYY") : null,
        endDate: setValueForm.endDate ? dayjs(setValueForm.endDate, "DD/MM/YYYY") : null,
      });
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);


  const onChangeRoadType = (value: any) => {
    setIsMain(value == 'MAIN' ? true : false);
  };

  useEffect(() => {
    if (!open) {
      formCreate.resetFields();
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
              <DatePicker
                label='Ngày áp dụng'
                name='applyDate'
                placeholder='Chọn ngày áp dụng'
                picker='date'
                required
                maxDate={endDate}

              />
            </Col>
            <Col xxl={24} xl={24} sm={24}>
              <DatePicker
                label='Ngày kết thúc'
                name='endDate'
                placeholder='Chọn ngày áp dụng'
                picker='date'
                minDate={applyDate}

              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Select
                label='Đoạn đường'
                name='roadDistanceId'
                options={listDataDoanDuong}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn đoạn đường'
                required
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                keySearch='name'
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Treeselect
                options={listDataDonVi}
                label={'Đơn vị quản lý'}
                placeholder={`Chọn đơn vị quản lý`}
                multiple={false}
                name='organizationId'
                showParentName={true}
                required
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Treeselect
                options={listArea}
                label='Địa phận'
                placeholder='Chọn địa phận'
                multiple={false}
                name='categoryAreaId'
                showParentName={true}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Input
                label='Khoảng cách so với Km0 của nút giao(m)'
                name='distanceToKm0'
                placeholder='Nhập khoảng cách so với Km0 của nút giao(m)'
                required
                rules={[ruleDecimalNumber]}

              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Select
                label='Thuộc tuyến'
                name='roadType'
                options={BelongsRoute}
                onChange={onChangeRoadType}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn tuyến'
                required
              />
            </Col>
          </Row>
          {isMain &&
            <Row gutter={[8, 8]}>
              <Col xxl={24} xl={24} sm={24}>
                <Input
                  label='Chiều dài'
                  name='length'
                  placeholder='Nhập chiều dài'
                  required
                  rules={[
                    ruleDecimalNumber,
                    { validator: validateBigger('Chiều dài', 0) }
                  ]}
                />
              </Col>
            </Row>
          }
          {!isMain &&
            <Row gutter={[8, 8]}>
              <Col xxl={24} xl={24} sm={24}>
                <Input
                  label='Góc nghiêng'
                  name='angle'
                  placeholder='Nhập góc nghiêng'
                  required
                  rules={[
                    {
                      pattern: /^(?:[0-9]|[1-9][0-9]|1[0-9]{2}|2[0-9]{2}|3[0-5][0-9])$/,
                      message: 'Góc từ 0 đến 359 độ',
                    }
                  ]}
                />
              </Col>
            </Row>
          }

          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Select
                label='Vị trí'
                name='position'
                options={PositionType}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn vị trí'
                required
                rules={[
                  {
                    validator: (_, value) => validateCoordinates(value, 'Tọa độ')
                  }
                ]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Textarea
                label='Ghi chú'
                name='note'
                placeholder='Nhập ghi chú'
                rules={[ruleMaxLength(1000)]}
              />
            </Col>
          </Row>
        </div>
      </Form>
    </Modal >
  );
};
