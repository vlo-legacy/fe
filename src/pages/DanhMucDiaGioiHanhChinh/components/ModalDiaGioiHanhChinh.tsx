import { useEffect, useState } from 'react';
import { Col, Form, Row, Space, notification } from 'antd';
import { omit } from 'lodash';
import { checkIsWard, footerDialog, getActionAdministrativeUnit } from '../helper';
import { Input, Modal, Select, Textarea } from '@/components/Atoms';
import { ActionAdministrativeUnitEnums, ActionEnums } from '@/constants/enums';
import { QuanLyDiaGioiHanhChinhApi } from '@/service/API';

interface ModalDiaGioiHanhChinhProps {
  action: ActionEnums;
  visible: boolean;
  handleClose: (isReload?: boolean, provinceCode?: string) => void;
  provinces: QuanLyDiaGioiHanhChinhApi.ProvinceRes[];
  dataEditing?: QuanLyDiaGioiHanhChinhApi.ProvinceRes | QuanLyDiaGioiHanhChinhApi.WardRes;
}

const addProvince = async (
  data: QuanLyDiaGioiHanhChinhApi.ProvinceReq,
  onSuccess: () => void,
  setLoading: (loading: boolean) => void
) => {
  try {
    setLoading(true);
    const res = await QuanLyDiaGioiHanhChinhApi.createProvince(data);
    if (res) {
      onSuccess();
    }
  } catch (error) {
    //
  } finally {
    setLoading(false);
  }
};

const addWard = async (
  data: QuanLyDiaGioiHanhChinhApi.WardReq,
  onSuccess: () => void,
  setLoading: (loading: boolean) => void
) => {
  try {
    setLoading(true);
    const res = await QuanLyDiaGioiHanhChinhApi.createWard(data);
    if (res) {
      onSuccess();
    }
  } catch (error) {
    //
  } finally {
    setLoading(false);
  }
};

const updateProvince = async (
  id: string,
  data: QuanLyDiaGioiHanhChinhApi.ProvinceReq,
  onSuccess: () => void,
  setLoading: (loading: boolean) => void
) => {
  try {
    setLoading(true);
    const res = await QuanLyDiaGioiHanhChinhApi.updateProvince(id, data);
    if (res) {
      onSuccess();
    }
  } catch (error) {
    //
  } finally {
    setLoading(false);
  }
};

const updateWard = async (
  id: string,
  data: QuanLyDiaGioiHanhChinhApi.WardReq,
  onSuccess: () => void,
  setLoading: (loading: boolean) => void
) => {
  try {
    setLoading(true);
    const res = await QuanLyDiaGioiHanhChinhApi.updateWard(id, data);
    if (res) {
      onSuccess();
    }
  } catch (error) {
    //
  } finally {
    setLoading(false);
  }
};

const ModalDiaGioiHanhChinh = ({
  action: _action,
  visible,
  handleClose,
  provinces,
  dataEditing
}: ModalDiaGioiHanhChinhProps) => {
  const [form] = Form.useForm();
  const [levelType, setLevelType] = useState<number>(1);
  const [parentCode, setParentCode] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    if (parentCode) {
      form.setFieldsValue({ parentCode });
    }
  }, [parentCode]);

  const onClear = () => {
    form.resetFields();
    setParentCode('');
    setLevelType(1);
  };

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const newValues = { ...omit(values, ['parentCode', 'level']) } as any;

      const action = getActionAdministrativeUnit(_action, levelType);
      switch (action) {
        case ActionAdministrativeUnitEnums.AddProvince:
          addProvince(
            newValues,
            () => {
              handleClose(true);
              notification.success({
                message: 'Thêm tỉnh/thành phố thành công'
              });
            },
            setLoading
          );
          break;
        case ActionAdministrativeUnitEnums.AddWard:
          newValues.code = `${parentCode}${newValues.code}`;

          addWard(
            newValues,
            () => {
              handleClose(true, parentCode);
              notification.success({
                message: 'Thêm xã/phường thành công'
              });
            },
            setLoading
          );
          break;
        case ActionAdministrativeUnitEnums.UpdateProvince:
          if (!dataEditing) {
            return;
          }

          updateProvince(
            dataEditing.id,
            newValues,
            () => {
              handleClose(true);
              notification.success({
                message: 'Cập nhật tỉnh/thành phố thành công'
              });
            },
            setLoading
          );
          break;
        case ActionAdministrativeUnitEnums.UpdateWard:
          if (!dataEditing) {
            return;
          }

          newValues.code = `${parentCode}${newValues.code}`;

          updateWard(
            dataEditing.id,
            newValues,
            () => {
              handleClose(true, parentCode);
              notification.success({
                message: 'Cập nhật xã/phường thành công'
              });
            },
            setLoading
          );
          break;
      }
    });
  };

  useEffect(() => {
    if (dataEditing) {
      const isWard = checkIsWard(dataEditing);

      if (isWard) {
        // Đây là WardRes - Xã/Phường
        const ward = dataEditing as QuanLyDiaGioiHanhChinhApi.WardRes;
        setLevelType(2);
        setParentCode(ward.provinceCode);

        // Lấy mã đuôi không bao gồm provinceCode ở đầu
        const codeWithoutProvince = ward.code.slice(ward.provinceCode.length);

        form.setFieldsValue({
          level: 2,
          code: codeWithoutProvince,
          name: ward.name,
          note: ward.note,
          provinceCode: ward.provinceCode,
          orderIndex: ward.orderIndex
        });
      } else {
        // Đây là ProvinceRes - Tỉnh/Thành phố
        const province = dataEditing as QuanLyDiaGioiHanhChinhApi.ProvinceRes;
        setLevelType(1);
        setParentCode('');
        form.setFieldsValue({
          level: 1,
          code: province.code,
          name: province.name,
          note: province.note
        });
      }
    }
  }, [dataEditing, form]);

  return (
    <Modal
      title={_action === ActionEnums.Edit ? 'Cập nhật địa giới hành chính' : 'Thêm địa giới hành chính'}
      open={visible}
      onOk={handleSubmit}
      onCancel={() => handleClose()}
      afterClose={onClear}
      footer={footerDialog(handleSubmit, handleClose, _action)}
      loading={loading}
      width='max(30%, 600px)'
      style={{ minHeight: 500 }}
    >
      <Form form={form} layout='vertical' initialValues={{ level: 1 }}>
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Select
              label='Cấp'
              name='level'
              options={[
                { label: 'Tỉnh/Thành phố', value: 1 },
                { label: 'Xã/Phường', value: 2 }
              ]}
              onChange={(value) => setLevelType(value as number)}
              allowClear={false}
              required
            />
          </Col>
          <Col span={12}>
            {levelType === 2 ? (
              <Space direction='vertical' size='middle' style={{ width: '100%' }}>
                <Space.Compact>
                  <Input
                    label=''
                    name='parentCode'
                    required
                    defaultValue={parentCode}
                    disabled
                    className='mt-2 w-9'
                    style={{ width: '5rem' }}
                  />
                  <Input label='Mã' name='code' placeholder='Nhập mã' />
                </Space.Compact>
              </Space>
            ) : (
              <Input label='Mã' name='code' placeholder='Nhập mã' required />
            )}
          </Col>
          <Col span={levelType === 1 ? 24 : 16}>
            <Input label='Tên' name='name' placeholder='Nhập tên' required />
          </Col>
          {levelType === 2 && (
            <Col span={8}>
              <Input
                label='Số thứ tự'
                name='orderIndex'
                placeholder='Nhập số thứ tự'
                type='number'
                allowClear={false}
              />
            </Col>
          )}
          <Col span={24}>
            <Textarea label='Mô tả' name='note' placeholder='Nhập mô tả' />
          </Col>
          {levelType === 2 && (
            <Col span={24}>
              <Select
                label='Đơn vị cha'
                name='provinceCode'
                placeholder='Chọn đơn vị cha'
                required
                options={provinces.map((province) => ({ label: province.name, value: province.code }))}
                onChange={(value) => setParentCode(value as string)}
              />
            </Col>
          )}
        </Row>
      </Form>
    </Modal>
  );
};

export default ModalDiaGioiHanhChinh;
