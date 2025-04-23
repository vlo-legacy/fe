import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import dayjs from 'dayjs';
import { actionCode } from '../Organization/config';
import { MODAL_TYPE } from './config';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { TypeObject } from '@/constants/common';
import { StaticConfigEnums } from '@/constants/enums';
import { ruleDecimalNumber, ruleVnd, validateBigger } from '@/constants/validateCommon';
import { useAppDispatch } from '@/hooks';
import { useStaticConfig } from '@/hooks/useStaticConfig';
import { ListAuxiliaryWorksApi } from '@/service/API';
import { getCategoryCommon } from '@/store/slices/danhMuc/services';
import { ruleMaxLength } from '@/utilities/form/rules/common';

interface FormAddProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  typeAction: string;
  listDataDonVi: any;
  type: string;
}

export const FormAdd: React.FC<FormAddProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
  listDataDonVi,
  type
}) => {
  const dispatch = useAppDispatch();
  const [PositionType] = useStaticConfig([StaticConfigEnums.PositionType]);
  const [statusOptions, setStatusOptions] = useState([]);
  const [rulesCoordinates, setRulesCoordinates] = useState<any>();
  const [loading, setLoading] = useState(false);

  const [formAddNew] = Form.useForm();
  const [nameObject, setNameObject] = useState<any>(null);
  const startDate = Form.useWatch('startDate', formAddNew);
  const endDate = Form.useWatch('endDate', formAddNew);
  const componentObj = MODAL_TYPE?.find((e: { key: any }) => e?.key == (type && type.trim()));
  const onFinish = (values: any) => {
    values.startDate = values.startDate ? values.startDate.format('DD/MM/YYYY') : null;
    values.endDate = values.endDate ? values.endDate.format('DD/MM/YYYY') : null;
    // values.name = getNameCTPT(componentObj.title, values.distanceToKm0);
    switch (values.objectType) {
      case 'ROAD':
        values.roadFaceDistanceId = values.nameObjectId;
        break;
      case 'BIG_BRIDGE':
        values.bigBridgeId = values.nameObjectId;
        break;
      case 'OTHER_BRIDGE':
        values.otherBridgeId = values.nameObjectId;
        break;
      case 'ROAD_TUNNEL':
        values.roadTunnelId = values.nameObjectId;
        break;
      case 'LEVEL_CROSSING':
        values.levelCrossingId = values.nameObjectId;
        break;
      default:
        break;
    }
    if (typeAction == actionCode.UPDATE) {
      values.id = setValueForm.id;
    }
    handleSubmit(values);
  };

  const handleChangeNameObject = (value: any) => {
    if (!value) {
      formAddNew.setFieldValue('organizationId', null);
      return;
    }
    const record = nameObject.find((e: { id: any }) => e.id == value);
    formAddNew.setFieldValue('organizationId', record.organizationId || record.managementUnitId);
  };

  const onChangeTypeObject = (value: any) => {
    formAddNew.setFieldsValue({
      nameObjectId: null
    });
    formAddNew.setFieldValue('organizationId', null);
    setNameObject([]);
    let url = '';
    switch (value) {
      case 'ROAD':
        url = '/v1/road-face-distance/list';
        break;
      case 'BIG_BRIDGE':
        url = '/v1/structure/big-bridge/search';
        break;
      case 'OTHER_BRIDGE':
        url = '/v1/structure/other-bridge/search';
        break;
      case 'ROAD_TUNNEL':
        url = '/v1/structure/road-tunnel/search';
        break;
      case 'LEVEL_CROSSING':
        url = '/v1/structure/level-crossing/search';
        break;
      default:
        break;
    }
    onGetListNameObject(url);
  };

  const onGetListNameObject = async (url: any) => {
    if (url == '') return;
    setLoading(true);
    try {
      const res = await ListAuxiliaryWorksApi.getNameObject(url);
      setTimeout(() => {
        setNameObject(res?.data?.content);
        setLoading(false);
      }, 700);
    } catch (error) {
      setNameObject([]);
    }
  };

  useEffect(() => {
    if (setValueForm) {
      onChangeTypeObject(setValueForm.objectType);
      formAddNew.setFieldsValue({
        ...setValueForm,
        startDate: setValueForm.startDate ? dayjs(setValueForm.startDate, 'DD/MM/YYYY') : null,
        endDate: setValueForm.endDate ? dayjs(setValueForm.endDate, 'DD/MM/YYYY') : null,
        cost: JSON.stringify(setValueForm.cost),
        nameObjectId:
          setValueForm.roadFaceDistance?.id ||
          setValueForm.bigBridge?.id ||
          setValueForm.otherBridge?.id ||
          setValueForm.roadTunnel?.id ||
          setValueForm.levelCrossing?.id
      });
    } else {
      formAddNew.resetFields();
    }
  }, [setValueForm]);

  useEffect(() => {
    if (!open) {
      formAddNew.resetFields();
      setNameObject([]);
    }
  }, [open]);

  useEffect(() => {
    if (type) {
      getStatusOptions(type);
      getRulesCoordinates();
    }
  }, [type]);

  const getStatusOptions = async (type: string) => {
    const defaultCommonStatus = 'auxiliary-common-status';
    const _statusOptions: any = await dispatch(getCategoryCommon(`${type}-status`)).unwrap();
    if (_statusOptions.data?.content.length > 0) {
      setStatusOptions(_statusOptions.data?.content);
    } else {
      const fallbackOptions: any = await dispatch(getCategoryCommon(defaultCommonStatus)).unwrap();
      setStatusOptions(fallbackOptions.data?.list || fallbackOptions.data?.content);
    }
  };

  const getRulesCoordinates = async () => {
    setRulesCoordinates(componentObj?.typeC);
  };

  return (
    <Modal
      title={title + componentObj?.title}
      open={open}
      onCancel={onCancel}
      width='40%'
      cancelText='Hủy'
      onOk={() => formAddNew.submit()}
    >
      <Form form={formAddNew} disabled={disabled} onFinish={(values) => onFinish(values)}>
        <div className='flex flex-col gap-2 p-2'>
          {typeAction == actionCode.UPDATE && (
            <Row gutter={[8, 8]}>
              <Col xxl={24} xl={24} sm={24}>
                <Input label='Tên' name='name' disabled />
              </Col>
            </Row>
          )}
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <DatePicker
                label='Ngày bắt đầu'
                name='startDate'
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
                minDate={startDate}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Loại đối tượng'
                placeholder='Chọn Loại đối tượng'
                name='objectType'
                options={TypeObject}
                onChange={onChangeTypeObject}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Tên đối tượng'
                placeholder='Chọn tên đối tượng'
                name='nameObjectId'
                options={nameObject}
                allowClear={true}
                showSearch={true}
                onChange={handleChangeNameObject}
                loading={loading}
                required
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Treeselect
                options={listDataDonVi}
                label={'Đơn vị quản lý'}
                placeholder={`Chọn đơn vị quản lý`}
                multiple={false}
                name='organizationId'
                showParentName={true}
                disabled={true}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Khoảng cách so với Km0(m)'
                name='distanceToKm0'
                placeholder='Nhập khoảng cách so với Km0(m)'
                required
                rules={[ruleDecimalNumber]}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Khoảng cách mép đường(m)'
                placeholder='Nhập khoảng cách mép đường (m)'
                name='roadEdgeDistance'
                required
                rules={[ruleDecimalNumber, { validator: validateBigger('Khoảng cách mép đường', 0) }]}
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
          {componentObj?.component}
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Tình trạng'
                placeholder='Chọn tình trạng'
                name='statusId'
                options={statusOptions}
                allowClear={true}
                showSearch={true}
                required
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input label='Giá trị(đồng)' placeholder='Nhập giá trị(đồng)' name='cost' required rules={[ruleVnd]} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Textarea name='coordinates' label='Tọa độ' placeholder='Nhập tọa độ' rules={[rulesCoordinates]} />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Textarea name='description' label='Mô tả' placeholder='Nhập mô tả' rules={[ruleMaxLength(1000)]} />
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
