import React, { useEffect, useState } from 'react';
import { Form, ModalProps, Row, message } from 'antd';
import { Col } from 'antd/lib';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { StaticConfigEnums } from '@/constants/enums';
import { ruleDecimalNumber, validateCoordinates } from '@/constants/validateCommon';
import { useStaticConfig } from '@/hooks/useStaticConfig';
import { RoadStageApi } from '@/service/API';
import { defaultDate } from '@/utilities/date';

interface ModalAddProps extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  faceDistances?: any;
  statuses?: any;
  loading?: boolean;
}

const ModalAdd: React.FC<ModalAddProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  faceDistances,
  statuses,
  loading
}) => {
  const [formCreate] = Form.useForm();
  const mainTitle = 'đấu nối';
  const [positionLr] = useStaticConfig([StaticConfigEnums.POSITION_LR]);
  const [faceDistanceOptions, setFaceDistanceOptions] = useState(faceDistances);

  const onFinish = async (values: any, isContinue: boolean) => {
    await formCreate.validateFields();
    const saveData = {
      ...values,
      startDate: values?.startDate ? values.startDate.format('DD/MM/YYYY') : null,
      endDate: values?.endDate ? values.endDate.format('DD/MM/YYYY') : null,
      id: setValueForm?.id
    };
    handleSubmit(saveData, isContinue);
  };

  const getRoadStage = async (params: any) => {
    try {
      const res = await RoadStageApi.getList(params);
      setFaceDistanceOptions(res.data.content);
    } catch (_) {
      message.error('Lỗi lấy dữ liệu!');
    }
  };

  useEffect(() => {
    if (faceDistances?.length > 0) {
      setFaceDistanceOptions(faceDistances);
    } else {
      getRoadStage({ page: 0, size: 100 });
    }
  }, []);

  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue({
        ...setValueForm,
        startDate: defaultDate(setValueForm?.startDate),
        endDate: defaultDate(setValueForm?.endDate)
      });
      if (setValueForm?.id) {
        setFaceDistanceOptions([{ id: setValueForm?.faceDistanceId, name: setValueForm?.faceDistanceName }]);
      }
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);

  return (
    <Modal
      title={title.concat(mainTitle)}
      loading={loading}
      open={open}
      onCancel={onCancel}
      width='40%'
      cancelText='Hủy'
      onOk={() => formCreate.submit()}
    >
      <Form layout='vertical' onFinish={(values) => onFinish(values, false)} form={formCreate} disabled={disabled}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <DatePicker label='Ngày bắt đầu' name='startDate' required picker='date' placeholder='dd/mm/yyyy' />
            </Col>
            <Col sm={12} className='px-2'>
              <DatePicker label='Ngày kết thúc' name='endDate' picker='date' placeholder='dd/mm/yyyy' />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Tên đấu nối'
                name='name'
                placeholder='Nhập tên đấu nối'
                required
                rules={[{ required: true }, { max: 100, message: 'Không vượt quá 100 ký tự' }]}
              ></Input>
            </Col>
            <Col sm={12} className='px-2'>
              <Select
                label='Đoạn đường'
                placeholder='Chọn đoạn đường'
                name='faceDistanceId'
                allowClear={true}
                showSearch={true}
                options={faceDistanceOptions}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                required
                rules={[{ required: true, message: `Đoạn đường bắt buộc` }]}
                disabled={formCreate.getFieldValue('id')}
              ></Select>
            </Col>
          </Row>

          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Treeselect
                options={[]}
                label={'Đơn vị quản lý'}
                multiple={false}
                name='organizationId'
                showParentName={true}
                disabled={true}
              />
            </Col>
            <Col sm={12} className='px-2'>
              <Input
                label='Khoảng cách so với Km0(m)'
                name='range'
                placeholder='Nhập khoảng cách so với Km0(m)'
                type='number'
                required
                rules={[ruleDecimalNumber]}
              />
            </Col>
          </Row>

          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Textarea
                name='coordinates'
                label='Tọa độ'
                placeholder='Nhập tọa độ'
                style={{ height: 90, resize: 'none' }}
                rules={[
                  {
                    validator: (_, value) => validateCoordinates(value, 'Tọa độ')
                  }
                ]}
              ></Textarea>
            </Col>
            <Col sm={12} className='px-2'>
              <Input
                style={{ marginBottom: '7px' }}
                label='Chiều rộng'
                name='width'
                placeholder='Nhập chiều rộng(m)'
                type='number'
                required
              ></Input>
              <div className='pt-2'> </div>
              <Select label='Vị trí' placeholder='Chọn vị trí' name='position' options={positionLr} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-2'>
              <Select
                style={{ marginBottom: '7px' }}
                label='Tình trạng'
                placeholder='Chọn tình trạng'
                name='statusId'
                allowClear={true}
                showSearch={true}
                required
                options={statuses}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
              ></Select>
              <div className='pt-2'></div>
              <Input
                style={{ marginBottom: '7px' }}
                label='Giá trị (đồng)'
                name='cost'
                placeholder='Nhập giá trị (đồng)'
                type='number'
              ></Input>
            </Col>
            <Col sm={12} className='px-2'>
              <Textarea
                name='note'
                label='Ghi chú'
                placeholder='Nhập ghi chú'
                style={{ height: 90, resize: 'none' }}
                rules={[{ max: 1000, message: 'Không vượt quá 1000 ký tự' }]}
              ></Textarea>
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
export default ModalAdd;
