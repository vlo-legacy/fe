import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import dayjs from 'dayjs';
import { BridgeSpanType } from '../../../OtherBridge/config';
import { typeMoTru } from '../../config';
import { DatePicker, Input, Modal, Select } from '@/components/Atoms';
import { dataFake } from '@/constants/common';
import { ruleDecimalNumber, validateBigger, validateDistanceToKm0 } from '@/constants/validateCommon';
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
  recBridge: any;
}

export const AddNew: React.FC<AddNewProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
  recBridge
}) => {
  const [formCreate] = Form.useForm();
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
      ...values
    };
    if (typeAction == 'edit') {
      saveData.id = setValueForm.id;
    }
    handleSubmit(saveData);
  };

  const getListAbutmentBridge = async () => {
    if (listAbutmentBridge !== null) {
      return; // Đã có dữ liệu, không cần gọi lại
    }

    try {
      setLoading((prev) => ({ ...prev, abutment: true }));
      const res = await BigBridgeApi.getListAbutmentBridge(recBridge.id);
      setListAbutmentBridge(res?.data);
      return res?.data;
    } catch (error) {
      console.error(error);
      return [];
    } finally {
      setLoading((prev) => ({ ...prev, abutment: false }));
    }
  };

  const getListPillarBridge = async () => {
    if (listPillarBridge !== null) {
      return; // Đã có dữ liệu, không cần gọi lại
    }

    try {
      setLoading((prev) => ({ ...prev, pillar: true }));
      const res = await BigBridgeApi.getListPillarBridge(recBridge.id);
      setListPillarBridge(res?.data);
      return res?.data;
    } catch (error) {
      console.error(error);
      return [];
    } finally {
      setLoading((prev) => ({ ...prev, pillar: false }));
    }
  };

  const onChangeTypeMoTru = async (value: string, fieldName: 'type1' | 'type2') => {
    if (value === '1') {
      // Mố cầu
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
    } else {
      // Trụ cầu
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
        appliedDate: setValueForm.appliedDate ? dayjs(setValueForm.appliedDate, 'DD/MM/YYYY') : null
      });
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);

  useEffect(() => {
    if (!open) {
      formCreate.resetFields();
    }
  }, [open]);

  useEffect(() => {}, []);
  return (
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      width={'30%'}
      cancelText='Hủy'
      onOk={() => formCreate.submit()}
    >
      <Form form={formCreate} disabled={disabled} onFinish={(values) => onFinish(values)}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Input label='Tên' name='name' placeholder='Nhập tên' required rules={[ruleMaxLength(100)]} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Select
                label='Loại nhịp cầu'
                placeholder='Chọn loại nhịp cầu'
                name='bridgeSpanType'
                options={BridgeSpanType}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={24} xl={24} sm={24}>
              <Input
                label='Khoảng cách so với Km0(m)'
                placeholder='Nhập khoảng cách so với Km0(m)'
                name='distanceFromKm0'
                required
                rules={[ruleDecimalNumber]}
              />
            </Col>
          </Row>
          <Col xxl={24} xl={24} sm={24}>
            <Input
              label='Chiều dài'
              name='length'
              placeholder='Nhập chiều dài (m)'
              required
              rules={[ruleDecimalNumber, { validator: validateBigger('Chiều dài', 0) }]}
            />
          </Col>
          <Col span={24}>
            <Input
              required
              label='Chiều rộng (m)'
              name='width'
              placeholder='Nhập chiều rộng (m)'
              rules={[ruleDecimalNumber, { validator: validateBigger('Chiều rộng', 0) }]}
            />
          </Col>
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
                label='Điểm đầu'
                placeholder='Chọn điểm đầu'
                name='startPointId'
                options={liesBelow}
                loading={loading.abutment || loading.pillar}
                allowClear={true}
                showSearch={true}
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
                label='Điểm cuối'
                placeholder='Chọn điểm cuối'
                name='endPointId'
                options={adjacent}
                loading={loading.abutment || loading.pillar}
                allowClear={true}
                showSearch={true}
                required
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              />
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
