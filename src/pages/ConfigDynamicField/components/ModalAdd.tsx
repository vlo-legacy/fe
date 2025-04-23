import React, { useEffect, useState } from 'react';
import { Form, ModalProps, Row } from 'antd';
import { Collapse } from 'antd';
import { Col } from 'antd/lib';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { defaultDate, formatToLocalDate } from '@/utilities/date';

interface ModalAdd extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  propSetIsReload: any;
  propRoadRoute: any;
  propAreaCategory: any;
  propOrgCategory: any;
  propRoadLevel: any;
  propRoadRank: any;
  propRoadStatus: any;
}

export const ModalAdd: React.FC<ModalAdd> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  propSetIsReload,
  propAreaCategory,
  propRoadRoute,
  propOrgCategory,
  propRoadLevel,
  propRoadRank,
  propRoadStatus
}) => {
  //============== State base =================

  const [formCreate] = Form.useForm();
  const [areaSelect, setAreaSelect] = useState<any | null>();

  // ============ Function base ==========
  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  const clearValue = () => {
    propSetIsReload(true);
    onCancel();
    formCreate.resetFields();
  };

  const onFinish = async (values: any, isContinue: boolean) => {
    const swapDate = values?.startDate ? formatToLocalDate(values?.startDate) : null;
    try {
      await formCreate.validateFields();
      const route = propRoadRoute.find((x: { id: any }) => x.id === values.roadRoute);
      const saveData = {
        ...values,
        id: setValueForm.id || null,
        routeId: values.roadRoute,
        routeName: route?.name || '',
        range: Number(values.range || 0),
        longs: Number(values.longs || 0),
        startDate: swapDate,
        areaId: areaSelect
      };
      handleSubmit(saveData, isContinue);
      formCreate.resetFields();
      setAreaSelect(null);
    } catch (error) {
      console.error('Validation failed', error);
    }
  };

  // ============ useEffect Hook ==========
  useEffect(() => {
    if (!open) {
      clearValue();
    }
  }, [open]);

  useEffect(() => {
    if (setValueForm && setValueForm.id) {
      formCreate.setFieldsValue({
        ...setValueForm,
        roadRoute: setValueForm.routeId,
        startDate: defaultDate(setValueForm?.startDate)
      });
      const roadStatus =
        propRoadStatus?.find(
          (x: { levelId: any; stepId: any }) => x.levelId === setValueForm.levelId && x.stepId === setValueForm.rankId
        ) || {};
      formCreate.setFieldsValue({ roadStatus: roadStatus.name || roadStatus.roadStatusName });
      setAreaSelect(setValueForm.areaId);
    }
  }, [setValueForm]);

  const handleChange = (value: any, type: string) => {
    const currentData = { ...formCreate.getFieldsValue(), [type]: value };
    const roadStatusNameStr = propRoadStatus?.find(
      (x: { levelId: any; stepId: any }) =>
        x.levelId === Number(currentData.levelId) && x.stepId === Number(currentData.rankId)
    )?.roadStatusName;
    formCreate.setFieldsValue({ roadStatus: roadStatusNameStr });
  };

  const handleChangeTreeSelect = (value: any) => {
    setAreaSelect(value);
  };

  const xepLoaiDuong = () => {
    return (
      <Collapse
        style={{ marginTop: '-30px' }}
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
                  options={propRoadLevel}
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
                  options={propRoadRank}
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
                options={propRoadRoute}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                rules={[{ required: true, message: `Loại  bắt buộc` }]}
                keySearch='name'
              ></Select>
            </Col>
            <Col sm={12} className='px-2'>
              <DatePicker
                label='Ngày bắt đầu sử dụng'
                name='startDate'
              // format='YYYY-MM-DD'
              ></DatePicker>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Select
                style={{ marginBottom: '7px' }}
                label='Đơn vị quản lý'
                placeholder='Chọn đơn vị quản lý'
                name='organizationId'
                allowClear={true}
                showSearch={true}
                options={propOrgCategory}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                rules={[{ required: true, message: `Loại  bắt buộc` }]}
                keySearch='name'
              ></Select>
              <Treeselect
                options={swapOptions(propAreaCategory ?? [])}
                label='Địa phận'
                placeholder='Chọn địa phận'
                multiple={false}
                onChange={handleChangeTreeSelect}
                showParentName={true}
                showCheckBox={false}
                allowClear={true}
                defaultValue={areaSelect}
              />
              {/* <Select
                label='Địa phận'
                placeholder='Chọn địa phận'
                name='areaId'
                allowClear={true}
                showSearch={true}
                options={propAreaCategory}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                rules={[{ required: true, message: `Loại  bắt buộc` }]}
              ></Select> */}
            </Col>
            <Col sm={12} className='px-2'>
              <Textarea
                name='note'
                label='Ghi chú'
                placeholder='Nhập ghi chú'
                style={{ height: 50, resize: 'none' }}
                rules={[{ max: 1000, message: 'Không vượt quá 1000 ký tự' }]}
              ></Textarea>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Khoảng cách so với KM0 (m)'
                name='range'
                placeholder='Nhập khoảng cách so với KM0 (m)'
                type='number'
              ></Input>
              <Input
                style={{ marginBottom: '7px' }}
                label='Chiều dài (m)'
                name='longs'
                placeholder='Nhập chiều dài (m)'
                type='number'
                rules={[
                  { required: true, message: 'Không được bỏ trống' },
                  {
                    validator: (_, value) => {
                      if (!value || Number(value) >= 1) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('Chiều dài phải lớn hơn hoặc bằng 1'));
                    }
                  }
                ]}
              ></Input>
              <Input
                style={{ marginBottom: '7px' }}
                label='Điểm đầu'
                name='startPoint'
                placeholder='Nhập điểm đầu'
              ></Input>
              <Input
                style={{ marginBottom: '7px' }}
                label='Điểm cuối'
                name='endPoint'
                placeholder='Nhập điểm cuối'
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
