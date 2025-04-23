import React, { useEffect, useState } from 'react';
import { Collapse, Form, ModalProps, Row } from 'antd';
import { Col } from 'antd/lib';
import dayjs from 'dayjs';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { DanhMucEnums } from '@/constants/enums';
import { validateDecimal } from '@/constants/validateCommon';
import { useDanhMuc } from '@/hooks';
import { CategoryAreaApi, OrganizationApi, RoadStatusApi } from '@/service/API';

interface ModalAddProps extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  propOrgCategory?: any;
  propAreaCategory?: any;
  propRoadStatus?: any;
}

const ModalAdd: React.FC<ModalAddProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  propOrgCategory,
  propAreaCategory,
  propRoadStatus
}) => {
  //============== State base =================

  const [formCreate] = Form.useForm();
  const [areaSelect, setAreaSelect] = useState<any | null>();
  const [orgSelect, setOrgSelect] = useState<any | null>();
  const [areaCategory, setAreaCategory] = useState<any[]>([]);
  const [roadStatusOption, setRoadStatusOption] = useState<any[]>([]);
  const [orgCategory, setOrgCategory] = useState<any[]>([]);
  const [categoryRoadRoute, categoryRoadLevel, categoryRoadRank] = useDanhMuc([
    DanhMucEnums.RoadRoute,
    DanhMucEnums.RoadLevel,
    DanhMucEnums.RoadRank
  ]);
  const getOrg = async (params: { page: number; size: number }) => {
    try {
      const res = await OrganizationApi.searchByAccounnt(params);
      setOrgCategory(res.data);
    } catch (_) { }
  };

  const getRoadStatus = async () => {
    try {
      const res = await RoadStatusApi.getRoadStatus();
      setRoadStatusOption(res.data);
    } catch (_) { }
  };

  const getAreaCategory = async (params: { page: number; size: number }) => {
    try {
      const res = await CategoryAreaApi.searchCategory(params);
      setAreaCategory(res.data.content);
    } catch (_) { }
  };
  // ============ Function base ==========
  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  const clearValue = () => {
    onCancel();
    formCreate.resetFields();
    setAreaSelect(null);
    setOrgSelect(null);
  };

  const onFinish = async (values: any, isContinue: boolean) => {
    try {
      await formCreate.validateFields();
      const route = categoryRoadRoute.find((x) => x.id === values.roadRoute);
      const saveData = {
        ...values,
        id: setValueForm.id || null,
        routeId: values.roadRoute,
        routeName: route?.name || '',
        range: Number(values.range || 0),
        longs: Number(values.longs || 0),
        startDate: values.startDate ? values.startDate.format('DD/MM/YYYY') : null,
        areaId: areaSelect,
        organizationId: orgSelect
      };
      handleSubmit(saveData, isContinue);
    } catch (error) {
      console.error('Validation failed', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (value.includes('.') && value.length > 12) {
      value = value.slice(0, 12);
      e.target.value = value;
    }
  };

  const handleChange = (value: any, type: string) => {
    const currentData = { ...formCreate.getFieldsValue(), [type]: value };
    const roadStatusNameStr = roadStatusOption?.find(
      (x: { levelId: number; stepId: number }) =>
        x.levelId === Number(currentData.levelId) && x.stepId === Number(currentData.rankId)
    )?.roadStatusName;
    formCreate.setFieldsValue({ roadStatus: roadStatusNameStr });
  };

  const handleChangeTreeSelect = (value: any, type: string) => {
    switch (type) {
      case 'AREA':
        setAreaSelect(value);
        break;
      case 'ORG':
        setOrgSelect(value);
        break;
      default:
        return;
    }
  };

  // ============ useEffect Hook ==========
  useEffect(() => {
    if (!open) {
      clearValue();
    }
  }, [open]);

  useEffect(() => {
    if (propOrgCategory) {
      setOrgCategory(propOrgCategory);
    } else {
      getOrg({ page: 0, size: 99999 });
    }
    if (propRoadStatus) {
      setRoadStatusOption(propRoadStatus);
    } else {
      getRoadStatus();
    }
    if (propAreaCategory) {
      setAreaCategory(propAreaCategory);
    } else {
      getAreaCategory({ page: 0, size: 100 });
    }
  }, []);
  useEffect(() => {
    if (setValueForm && setValueForm.id) {
      formCreate.setFieldsValue({
        ...setValueForm,
        roadRoute: setValueForm.routeId,
        startDate: setValueForm.startDate ? dayjs(setValueForm.startDate, 'DD/MM/YYYY') : null
      });
      const roadStatus =
        roadStatusOption?.find(
          (x: { levelId: any; stepId: any }) => x.levelId === setValueForm.levelId && x.stepId === setValueForm.rankId
        ) || {};
      formCreate.setFieldsValue({ roadStatus: roadStatus.name || roadStatus.roadStatusName });
      setAreaSelect(setValueForm.areaId);
      setOrgSelect(setValueForm.organizationId || null);
    }
  }, [setValueForm]);

  const xepLoaiDuong = () => {
    return (
      <Collapse
        style={{ marginTop: '-20px' }}
        // ghost
        defaultActiveKey={['1']}
        expandIconPosition='end'
        items={[
          {
            key: '1',
            label: 'Xếp loại đường',
            children: (
              <>
                <Select
                  style={{ marginBottom: '5px', width: '100%' }}
                  placeholder='Chọn cấp đường'
                  options={categoryRoadLevel}
                  fieldNames={{ value: 'id', label: 'name' }}
                  allowClear
                  showSearch
                  label='Cấp đường'
                  name='levelId'
                  onChange={(value) => handleChange(value, 'levelId')}
                  keySearch='name'
                />
                <Select
                  style={{ marginBottom: '5px', width: '100%' }}
                  placeholder='Chọn bậc đường'
                  options={categoryRoadRank}
                  fieldNames={{ value: 'id', label: 'name' }}
                  allowClear
                  showSearch
                  label='Bậc đường'
                  name='rankId'
                  onChange={(value) => handleChange(value, 'rankId')}
                  keySearch='name'
                />
                <Input
                  style={{ width: '100%' }}
                  placeholder='Nhập tình trạng đường'
                  disabled
                  label='Tình trạng đường'
                  name='roadStatus'
                />
              </>
            )
          }
        ]}
      />
    );
  };

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='40%' cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Form layout='vertical' onFinish={(values) => onFinish(values, false)} form={formCreate} disabled={disabled}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Select
                label='Tuyến đường'
                placeholder='Chọn loại đường'
                name='roadRoute'
                allowClear={true}
                showSearch={true}
                options={categoryRoadRoute}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                required
                keySearch='name'
                disabled={formCreate.getFieldValue('id')}
              ></Select>
            </Col>
            <Col sm={12} className='px-2'>
              <DatePicker label='Ngày bắt đầu sử dụng' name='startDate' picker='date'></DatePicker>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Treeselect
                options={swapOptions(orgCategory ?? [])}
                label='Đơn vị quản lý'
                placeholder='Chọn đơn vị quản lý'
                multiple={false}
                onChange={(value: any) => handleChangeTreeSelect(value, 'ORG')}
                showParentName={true}
                showCheckBox={false}
                allowClear={true}
                value={orgSelect}
                keySearch='title'
                required
                styles={{ marginBottom: '7px' }}
              />
              <Treeselect
                options={swapOptions(areaCategory ?? [])}
                label='Địa phận'
                placeholder='Chọn địa phận'
                multiple={false}
                onChange={(value: any) => handleChangeTreeSelect(value, 'AREA')}
                showParentName={true}
                showCheckBox={false}
                allowClear={true}
                value={areaSelect}
                keySearch='title'
                required
              />
            </Col>
            <Col sm={12} className='px-2'>
              <Textarea
                name='note'
                label='Ghi chú'
                placeholder='Nhập ghi chú'
                style={{ height: 60, resize: 'none' }}
                rules={[{ max: 1000, message: 'Không vượt quá 1000 ký tự' }]}
              ></Textarea>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '10px' }}
                label='Khoảng cách so với KM0 (m)'
                name='range'
                placeholder='Nhập khoảng cách so với KM0 (m)'
                type='number'
                required
                min={0}
                rules={[
                  { required: true, message: 'bắt buộc' },
                  { validator: (_, value) => validateDecimal(Number(value), 'Khoảng cách so với KM0 ', 0) }
                ]}
                onInput={handleInputChange}
              ></Input>
              <Input
                style={{ marginBottom: '10px' }}
                label='Chiều dài (m)'
                name='longs'
                placeholder='Nhập chiều dài (m)'
                type='number'
                required
                min={1}
                rules={[
                  { required: true, message: 'bắt buộc' },
                  { validator: (_, value) => validateDecimal(Number(value), 'Chiều dài', 1) }
                ]}
                onInput={handleInputChange}
              ></Input>
              <Input
                style={{ marginBottom: '10px' }}
                label='Điểm đầu'
                name='startPoint'
                placeholder='Nhập điểm đầu'
                rules={[{ max: 100, message: 'Không vượt quá 100 ký tự' }]}
              ></Input>
              <Input
                style={{ marginBottom: '10px' }}
                label='Điểm cuối'
                name='endPoint'
                placeholder='Nhập điểm cuối'
                rules={[{ max: 100, message: 'Không vượt quá 100 ký tự' }]}
              ></Input>
            </Col>
            <Col sm={12} className='px-2'>
              {xepLoaiDuong()}
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
export default ModalAdd;
