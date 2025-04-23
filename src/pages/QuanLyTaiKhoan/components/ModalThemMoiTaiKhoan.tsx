import React, { useEffect, useState } from 'react';
import { CaretDownOutlined } from '@ant-design/icons';
import { Form, ModalProps, Row, Spin, message } from 'antd';
import { Col } from 'antd/lib';
import { selectOptionChucVu } from '../selectionOptions';
import { Button, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { REGEXP_EMAIL, REGEXP_PHONE, REGEX_ACCOUNT } from '@/config/regexp';
import { QuanLyTaiKhoanApi } from '@/service/API';

interface ModalThemMoiTaiKhoanProps extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  propListNhomQuyen: any;
  propTypeAction: string;
  orgTree: any;
  propSetIsReload: any;
  propKey: string;
}

export const ModalThemMoiTaiKhoan: React.FC<ModalThemMoiTaiKhoanProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  propListNhomQuyen,
  propTypeAction,
  propSetIsReload,
  propKey,
  orgTree
}) => {
  //============== State base =================

  const [formCreate] = Form.useForm();
  const [donViTrucThuoc, setDonViTrucThuoc] = useState<any>();
  const [dataDetail, setDataDetail] = useState<any>([]);
  const [loading, setLoading] = useState(false);

  // icon cho giống select input
  const suffixIcon = (
    <CaretDownOutlined aria-label='down' className='anticon-down ant-select-suffix' style={{ fontSize: 18 }} />
  );

  // ==================================== call API =================================
  const callApiTao = async (data: any) => {
    try {
      setLoading(true);
      const res = await QuanLyTaiKhoanApi.apiTao(data);
      if (res) {
        if (res.status) {
          message.success('Thêm mới thành công');
          propSetIsReload(true);
          clearValue();
        } else {
          message.error(res.error);
        }
      }
    } catch (error) {
      message.error('Thêm mới thất bại');
    } finally {
      setLoading(false);
    }
  };

  const callApiSua = async (data: any) => {
    try {
      setLoading(true);
      const res = await QuanLyTaiKhoanApi.apiSua(data);
      if (res) message.success('Cập nhật thành công');
      propSetIsReload(true);
      clearValue();
    } catch {
    } finally {
      setLoading(false);
    }
  };

  const getChiTiet = async (params: string) => {
    try {
      const res = await QuanLyTaiKhoanApi.apiChiTiet(params);
      setDataDetail(res.data);
    } catch (_) {
      setDataDetail([]);
    } finally {
    }
  };

  // ============ Function base ==========
  const clearValue = () => {
    propSetIsReload(true);
    onCancel();
    setDonViTrucThuoc(null);
    formCreate.resetFields();
  };

  const onFinish = (values: any) => {
    formCreate.validateFields().then(() => {
      let data: any = {
        id: null,
        userName: values.userName,
        fullName: values.fullName,
        email: values.email,
        group: values.group,
        phone: values.phone,
        unitManagement: values.unitManagement,
        parentUnit: donViTrucThuoc && donViTrucThuoc.toString(),
        position: values?.position?.toString(),
        des: values.des
      };
      if (propTypeAction == 'edit') {
        data = { ...data, id: propKey };
        callApiSua(data);
      } else {
        callApiTao(data);
      }
      // formCreate.resetFields();
    });
  };

  // Loading......................

  useEffect(() => {
    if (propTypeAction != 'add') {
      getChiTiet(propKey);
    }
  }, [propKey, propTypeAction]);

  useEffect(() => {
    if (!open) {
      clearValue();
    }
  }, [open]);

  useEffect(() => {
    if (dataDetail) {
      formCreate.setFieldsValue({ ...dataDetail });
    }
  }, [dataDetail]);

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='30%' cancelText='Hủy' onOk={() => formCreate.submit()}>
      <Spin spinning={loading} tip='Loading...'>
        <Form layout='vertical' onFinish={(values) => onFinish(values)} form={formCreate} disabled={disabled}>
          <div
            className='flex flex-col gap-2 p-2'
            style={{ border: '1px solid var(--gt-border-color)', borderRadius: '0.5rem' }}
          >
            <Row gutter={[8, 8]}>
              <Col sm={24} className='px-2'>
                <Input
                  onKeyDown={(e) => {
                    if (e.key === ' ') {
                      e.preventDefault();
                    }
                  }}
                  required={true}
                  label='Tên tài khoản'
                  name='userName'
                  placeholder='Nhập tên tài khoản'
                  rules={[
                    { required: true, message: `Tài khoản bắt buộc` },
                    { max: 25, message: 'Không vượt quá 25 ký tự' },
                    { pattern: REGEX_ACCOUNT, message: 'Không được có khoảng trắng, ký tự có dấu' }
                  ]}
                ></Input>
              </Col>
              <Col sm={24} className='px-2'>
                <Input
                  label='Họ tên'
                  name='fullName'
                  required={true}
                  placeholder='Nhập họ và tên'
                  rules={[
                    { required: true, message: `Họ tên bắt buộc` },
                    { max: 100, message: 'Không vượt quá 100 ký tự' }
                  ]}
                ></Input>
              </Col>
              <Col sm={24} className='px-2'>
                <Input
                  label='Email'
                  name='email'
                  placeholder='Nhập email'
                  required={true}
                  rules={[
                    { required: true, message: `Email bắt buộc` },
                    { max: 100, message: 'Không vượt quá 100 ký tự' },
                    { pattern: REGEXP_EMAIL, message: `Email không đúng định dạng` }
                  ]}
                ></Input>
              </Col>
            </Row>
            <Col sm={24} className='px-1'>
              <Treeselect
                options={propListNhomQuyen}
                label='Nhóm quyền'
                placeholder='Chọn nhóm quyền'
                multiple={true}
                name='group'
              />
            </Col>
            <Col sm={24} className='px-1'>
              <Treeselect
                options={orgTree}
                label='Đơn vị quản lý'
                placeholder='Chọn đơn vị quản lý'
                multiple={false}
                name='unitManagement'
                showParentName={true}
              />
            </Col>
            <Col sm={24} className='px-1'>
              <Input
                name='position'
                label='Chức vụ'
                placeholder='Nhập chức vụ'
                rules={[{ max: 100, message: 'Chức vụ không vượt quá 100 ký tự' }]}
              />
            </Col>
            <Col sm={24} className='px-1'>
              <Input
                name='phone'
                label='Số điện thoại'
                placeholder='Nhập số điện thoại'
                maxLength={11}
                rules={[{ pattern: REGEXP_PHONE, message: 'Số điện thoại không hợp lệ' }]}
              />
            </Col>
            <Col sm={24} className='px-1'>
              <Textarea
                name='des'
                label='Mô tả'
                placeholder='Nhập mô tả'
                style={{ height: 120, resize: 'none' }}
                rules={[{ max: 1000, message: 'Mô tả không vượt quá 1000 ký tự' }]}
              />
            </Col>
          </div>
        </Form>
      </Spin>
    </Modal>
  );
};
