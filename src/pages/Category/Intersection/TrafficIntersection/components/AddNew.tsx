import React, { useEffect, useState } from 'react';
import { UploadOutlined } from '@ant-design/icons';
import { Button, Col, Form, Image, Row, Space, Upload, message } from 'antd';
import axios from 'axios';
import dayjs from 'dayjs';
import { StatusList, typeIntersection } from '../config';
import { DatePicker, Input, Modal, Select, Textarea } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { ruleVnd, validateCoordinates } from '@/constants/validateCommon';
import '@/service/API';
import { CategoryAreaApi, OrganizationApi } from '@/service/API';
import { ruleMaxLength } from '@/utilities/form/rules/common';

interface AddNewProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, fileList: any) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  typeAction: string;
  listDataArea?: any;
  listDataDonVi?: any;
}

const AddNew: React.FC<AddNewProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  typeAction,
  listDataDonVi,
  listDataArea
}) => {
  const [formAddNew] = Form.useForm();
  const [fileList, setFileList] = useState<any>([]);
  const [dataArea, setDataArea] = useState<any>();
  const [dataDonVi, setDataDonVi] = useState<any>();
  const applyDate = Form.useWatch('applyDate', formAddNew);
  const endDate = Form.useWatch('endDate', formAddNew);
  const handleChange = async (info: any) => {
    const newFileList = info.fileList;
    setFileList(newFileList);
  };

  const onFinish = (values: any) => {
    values.applyDate = values.applyDate ? values.applyDate.format('DD/MM/YYYY') : null;
    values.endDate = values.endDate ? values.endDate.format('DD/MM/YYYY') : null;
    if (typeAction == 'edit') {
      const saveData = { ...values, id: setValueForm.id, parentCode: setValueForm.parentCode };
      handleSubmit(saveData, fileList);
    } else {
      handleSubmit(values, fileList);
    }
  };

  const beforeUpload = (file: any) => {
    const isImage = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isImage) {
      message.error('Chỉ được tải lên các file ảnh định dạng JPEG hoặc PNG!');
      return Upload.LIST_IGNORE;
    }

    const isLt5MB = file.size / 1012 / 1012 < 5;
    if (!isLt5MB) {
      message.error('File phải có kích thước nhỏ hơn 5MB!');
      return Upload.LIST_IGNORE;
    }
    return true;
  };

  const setImageDetail = (values: any) => {
    const urlImg = `${import.meta.env.VITE_CATEGORY_API_URL}/v1/minio/file?filePath=${values}`;
    const nameImg = values.split('/').pop();
    axios
      .get(urlImg, { responseType: 'blob' })
      .then((response) => {
        const blob = response.data;
        const file = new File([blob], nameImg, { type: 'image/jpeg' });
        setFileList([
          {
            uid: '-1',
            name: nameImg,
            status: 'done',
            url: urlImg,
            originFileObj: file
          }
        ]);
      })
      .catch((error) => {
        console.error('Lỗi khi tải ảnh:', error);
      });
  };
  const onGetListArea = async () => {
    try {
      const res = await CategoryAreaApi.searchCategory({
        page: 0,
        size: 100
      });
      setDataArea(swapOptions(res.data.content || []));
    } catch (error) {
      console.error(error);
    } finally {
    }
  };

  const fetchTree = async () => {
    try {
      const res = await OrganizationApi.getTree();
      setDataDonVi(swapOptions(res?.data || []));
    } catch (error) {
      setDataDonVi([]);
    }
  };
  const swapOptions = (data: any) => {
    return data.map((item: any) => ({
      title: item.name,
      value: item.id,
      children: item.children ? swapOptions(item.children) : []
    }));
  };

  useEffect(() => {
    if (setValueForm) {
      formAddNew.setFieldsValue({
        ...setValueForm,
        applyDate: setValueForm.applyDate ? dayjs(setValueForm.applyDate, 'DD/MM/YYYY') : null,
        endDate: setValueForm.endDate ? dayjs(setValueForm.endDate, 'DD/MM/YYYY') : null
      });
      if (setValueForm.image) {
        setImageDetail(setValueForm.image);
      }
    } else {
      formAddNew.resetFields();
    }
  }, [setValueForm]);

  useEffect(() => {
    if (!open) {
      formAddNew.resetFields();
      setFileList([]);
    }
  }, [open]);
  useEffect(() => {
    if (listDataArea) {
      setDataArea(listDataArea);
    } else {
      onGetListArea();
    }
    if (listDataDonVi) {
      setDataDonVi(listDataDonVi);
    } else {
      fetchTree();
    }
  }, []);

  return (
    <Modal title={title} open={open} onCancel={onCancel} width='40%' cancelText='Hủy' onOk={() => formAddNew.submit()}>
      <Form form={formAddNew} disabled={disabled} onFinish={(values) => onFinish(values)}>
        <div className='flex flex-col gap-2 p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <DatePicker
                label='Ngày áp dụng'
                name='applyDate'
                placeholder='Chọn ngày áp dụng'
                picker='date'
                required
                maxDate={endDate}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <DatePicker
                label='Ngày kết thúc'
                name='endDate'
                placeholder='Chọn ngày kết thúc'
                picker='date'
                minDate={applyDate}
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col sm={12} className='px-1'>
              <Treeselect
                options={dataArea}
                label='Địa phận'
                placeholder='Chọn địa phận'
                multiple={false}
                name='categoryAreaId'
                showParentName={true}
                required
              />
            </Col>
            <Col sm={12} className='px-1'>
              <Treeselect
                options={dataDonVi}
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
            <Col xxl={12} xl={12} sm={12}>
              <Input
                label='Tên nút giao'
                placeholder='Nhập tên nút giao'
                name='name'
                required
                rules={[ruleMaxLength(100)]}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Loại nút giao'
                placeholder='Chọn loại nút giao'
                name='type'
                options={typeIntersection}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Select
                label='Trạng thái'
                placeholder='Chọn trạng thái'
                name='status'
                options={StatusList}
                allowClear={true}
                showSearch={true}
                required
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Input label='Giá trị(đồng)' placeholder='Nhập giá trị' name='value' rules={[ruleVnd]} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Textarea
                name='coordinates'
                label='Tọa độ'
                placeholder='Nhập tọa độ'
                rules={[
                  {
                    validator: (_, value) => validateCoordinates(value, 'Tọa độ')
                  }
                ]}
                required
              />
            </Col>
            <Col xxl={12} xl={12} sm={12}>
              <Textarea name='note' label='Ghi chú' placeholder='Nhập ghi chú' rules={[ruleMaxLength(1000)]} />
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col xxl={12} xl={12} sm={12}>
              <Upload
                listType='picture-card' // Hiển thị dạng thumbnail của ảnh
                fileList={fileList}
                onChange={handleChange}
                beforeUpload={beforeUpload}
                showUploadList={{ showPreviewIcon: true }} // Hiển thị icon preview cho file
                maxCount={1}
                accept='image/*'
              >
                <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
              </Upload>
            </Col>
          </Row>
        </div>
      </Form>
    </Modal>
  );
};
export default AddNew;
