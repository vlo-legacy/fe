import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { Input, Modal, Select, DatePicker } from '@/components/Atoms';
import dayjs from 'dayjs';
import { dataFake } from '@/constants/common';
import { BigBridgeApi } from '@/service/API';
import { typeMoTru } from '../../config';

interface AddNewProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  typeAction: string;
  idBridge: number;
}

export const AddNew: React.FC<AddNewProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
  idBridge,
}) => {
  const [formCreate] = Form.useForm();
  const [bearingBridge, setBearingBridge] = useState<any>([]);
  const [listAbutmentBridge, setListAbutmentBridge] = useState<any>(null);
  const [listPillarBridge, setListPillarBridge] = useState<any>(null);
  const [liesBelow, setLiesBelow] = useState<any>([]);
  const [adjacent, setAdjacent] = useState<any>([]);
  const [loading, setLoading] = useState({
    abutment: false,
    pillar: false
  });

  const onFinish = (values: any) => {
    values.appliedDate = values.appliedDate ? values.appliedDate.format('DD/MM/YYYY') : null;
    const saveData = {
      ...values,
    };
    if (typeAction == 'edit') {
      saveData.id = setValueForm.id;
    }
    handleSubmit(saveData);
  };

  const getListBearingBridge = async () => {
    try {
      const res = await BigBridgeApi.getBearingBridge();
      setBearingBridge(res?.data?.content);
    } catch (error) {
      console.error(error);
    }
  };

  const getListAbutmentBridge = async () => {
    if (listAbutmentBridge !== null) {
      return; // Đã có dữ liệu, không cần gọi lại
    }

    try {
      setLoading(prev => ({ ...prev, abutment: true }));
      const res = await BigBridgeApi.getListAbutmentBridge(idBridge);
      setListAbutmentBridge(res?.data);
      return res?.data;
    } catch (error) {
      console.error(error);
      return [];
    } finally {
      setLoading(prev => ({ ...prev, abutment: false }));
    }
  };

  const getListPillarBridge = async () => {
    if (listPillarBridge !== null) {
      return; // Đã có dữ liệu, không cần gọi lại
    }

    try {
      setLoading(prev => ({ ...prev, pillar: true }));
      const res = await BigBridgeApi.getListPillarBridge(idBridge);
      setListPillarBridge(res?.data);
      return res?.data;
    } catch (error) {
      console.error(error);
      return [];
    } finally {
      setLoading(prev => ({ ...prev, pillar: false }));
    }
  };

  const onChangeTypeMoTru = async (value: string, fieldName: 'type1' | 'type2') => {
    if (value === '1') { // Mố cầu
      if (listAbutmentBridge === null) {
        const data = await getListAbutmentBridge();
        if (fieldName === 'type1') {
          setLiesBelow(data || []);
        } else {
          setAdjacent(data || []);
        }
      } else {
        if (fieldName === 'type1') {
          setLiesBelow(listAbutmentBridge);
        } else {
          setAdjacent(listAbutmentBridge);
        }
      }
    } else { // Trụ cầu
      if (listPillarBridge === null) {
        const data = await getListPillarBridge();
        if (fieldName === 'type1') {
          setLiesBelow(data || []);
        } else {
          setAdjacent(data || []);
        }
      } else {
        if (fieldName === 'type1') {
          setLiesBelow(listPillarBridge);
        } else {
          setAdjacent(listPillarBridge);
        }
      }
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
      getListBearingBridge();
    }
  }, [open]);

  return (
    <Modal title={title} open={open} onCancel={onCancel} width={'30%'} cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values)}>
        <div className='flex flex-col gap-2 p-2'>
          {typeAction == 'edit' &&
            <Row gutter={[8, 8]}>
              <Col xxl={24} xl={24} sm={24}>
                <Input
                  label='Tên'
                  name='name'
                  disabled
                />
              </Col>
            </Row>
          }
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Select
                label='Loại gối cầu'
                placeholder='Chọn loại gối cầu'
                name='bridgeBearingTypeId'
                options={bearingBridge}
                allowClear={true}
                showSearch={true}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Select
                label='Loại mố/trụ'
                placeholder='Chọn loại'
                name='type1'
                onChange={(value) => onChangeTypeMoTru(value, 'type1')}
                options={typeMoTru}
                required
              />
            </Col>
            <Col xxl={16} xl={16} sm={16}>
              <Select
                label='Mố/trụ nằm dưới'
                name='underStructureId'
                options={liesBelow}
                loading={loading.abutment || loading.pillar}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn mố/trụ nằm dưới'
                required
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={8} xl={8} sm={8}>
              <Select
                label='Loại mố/trụ'
                placeholder='Chọn loại'
                name='type2'
                onChange={(value) => onChangeTypeMoTru(value, 'type2')}
                options={typeMoTru}
                required
              />
            </Col>
            <Col xxl={16} xl={16} sm={16}>
              <Select
                label='Mố/trụ liền kề'
                name='adjacentStructureId'
                options={adjacent}
                loading={loading.abutment || loading.pillar}
                allowClear={true}
                showSearch={true}
                placeholder='Chọn mố/trụ liền kề'
                required
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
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
        </div>
      </Form>
    </Modal>
  );
};