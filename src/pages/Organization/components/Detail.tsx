import React, { useEffect } from 'react';
import { Form, ModalProps, Row } from 'antd';
import { Col } from 'antd/lib';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { defaultDate } from '@/utilities/date';

interface ModalDetailProps extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  areaOptions?: any;
  orgOptions?: any;
  orgTree?: any;
  loading: boolean;
}

export const DetailOrgModal: React.FC<ModalDetailProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  areaOptions,
  orgOptions,
  orgTree,
  loading
}) => {
  const [formCreate] = Form.useForm();

  const onFinish = (values: any, isContinue: boolean) => {
    formCreate.validateFields().then(() => {
      const swapDate = values?.startDate ? values.startDate.format('DD/MM/YYYY') : null;
      handleSubmit(
        { ...values, startDate: swapDate, id: setValueForm?.id, parentId: setValueForm?.parentId },
        isContinue
      );
      formCreate.resetFields();
    });
  };

  useEffect(() => {
    if (setValueForm) {
      formCreate.setFieldsValue({
        ...setValueForm,
        startDate: defaultDate(setValueForm?.startDate)
      });
    } else {
      formCreate.resetFields();
    }
  }, [setValueForm]);

  return (
    <Modal
      title={`${title} tổ chức`}
      loading={loading}
      open={open}
      onCancel={onCancel}
      width='30%'
      cancelText='Hủy'
      onOk={() => formCreate.submit()}
    >
      <Form layout='vertical' onFinish={(values) => onFinish(values, false)} form={formCreate} disabled={disabled}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={10}>
            <Col sm={24} className='px-1'>
              <Input
                label={'Tên'}
                name='name'
                placeholder={`Nhập tên`}
                required={true}
                // maxLength={25}
                rules={[
                  { required: true, message: `Tên đơn vị bắt buộc!` },
                  { max: 500, message: 'Không vượt quá 500 ký tự' }
                ]}
              ></Input>
            </Col>
          </Row>
          <Row gutter={[10, 14]}>
            <Col sm={24} className='px-1'>
              <Select name='parentId' label={`Đơn vị quản lý`} options={orgOptions} disabled={true}></Select>
            </Col>
          </Row>
          <Row gutter={[10, 14]}>
            <Col sm={24} className='px-1'>
              <Treeselect
                name={'subordinateId'}
                multiple={false}
                allowClear={true}
                options={orgTree}
                defaultValue={setValueForm?.subordinateId}
                label='Đơn vị quản lý chuyên môn'
                placeholder='Chọn đơn vị quản lý chuyên môn'
              />
            </Col>
          </Row>
          <Row gutter={[10, 14]}>
            <Col sm={24} className='px-1'>
              <Treeselect
                name={'areas'}
                multiple={true}
                allowClear={true}
                options={areaOptions}
                defaultValue={setValueForm?.areas}
                label={`Địa phận quản lý`}
                placeholder={`Chọn địa phận quản lý`}
              />
            </Col>
          </Row>
          <Row gutter={[10, 14]}>
            <Col sm={24} className='px-1'>
              <DatePicker label='Ngày bắt đầu' name='startDate' picker='date' placeholder='dd/mm/yyyy'></DatePicker>
            </Col>
          </Row>
          <Row gutter={[10, 14]}>
            <Col sm={24} className='px-1'>
              <Textarea
                name='description'
                label={'Mô tả'}
                placeholder={`Nhập mô tả`}
                style={{ height: 120, resize: 'none' }}
                rules={[{ max: 1000, message: 'Không vượt quá 1000 ký tự' }]}
              ></Textarea>
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
