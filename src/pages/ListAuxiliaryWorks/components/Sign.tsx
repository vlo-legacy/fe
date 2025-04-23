import React, { useEffect, useState } from 'react';
import { Col, Form, Row } from 'antd';
import { TypeObjectSign, TypeSizeCoefficient } from '../config';
import { Input, Select } from '@/components/Atoms';
import Checkbox from '@/components/Atoms/Checkbox';
import { TypeSign, dataFake } from '@/constants/common';
import { DanhMucEnums } from '@/constants/enums';
import { useDanhMuc } from '@/hooks';
import { ListAuxiliaryWorksApi, SignApi } from '@/service/API';

export const Sign: React.FC = () => {
  const form = Form.useFormInstance();
  const [typeTrafficSign, setTypeTrafficSign] = useState<any>([]);
  const [listTrafficSign, setListTrafficSign] = useState<any>([]);
  const [isHcn, setIsHcn] = useState<boolean>(false);
  const [nameObject, setNameObject] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const onGetListTrafficSign = async () => {
    try {
      const res = await SignApi.getListSign({ page: 0, size: 1000 });
      setTypeTrafficSign(res?.data?.content);
    } catch (error) {
      setTypeTrafficSign([]);
    }
  };

  const onChangeTrafficSign = (value: any) => {
    if (!value) {
      return;
    }
    setIsHcn(false);
    const record = typeTrafficSign.find((e: { id: any }) => e.id == value);

    form.setFieldsValue({
      signMeaning: record.meaning,
      signShape: record.shapeName
    });

    switch (record.shape) {
      case 'RECTANGULAR':
        setIsHcn(true);
        break;
      case 'TRIANGULAR':
        setListTrafficSign(TypeSizeCoefficient.filter((e: { type: string }) => e.type == 'C'));
        break;
      case 'OCTAGONAL':
      case 'CIRCULAR':
        setListTrafficSign(TypeSizeCoefficient.filter((e: { type: string }) => e.type == 'D'));
        break;
      default:
        break;
    }
  };

  const onChangeTypeObject = (value: any) => {
    setNameObject([]);
    let url = '';
    switch (value) {
      case 'SIGN_POST':
        url = '/v1/auxiliary/sign-post/search';
        break;
      case 'BIG_BRIDGE':
        url = '/v1/auxiliary/big-bridge/search';
        break;
      case 'OTHER_BRIDGE':
        url = '/v1/auxiliary/other-bridge/search';
        break;
      case 'TUNNEL':
        url = '/v1/auxiliary/road-tunnel/search';
        break;
      case 'EXTENSION_POLE':
        url = '/v1/auxiliary/extension-pole/search';
        break;
      case 'PORTAL_FRAME':
        url = '/v1/auxiliary/portal-frame/search';
        break;
      default:
        break;
    }
    onGetListNameObject(url);
  };

  const onGetListNameObject = async (url: any) => {
    if (url === '') return;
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
    onGetListTrafficSign();
  }, []);
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Phân loại biển báo'
            placeholder='Chọn Phân loại biển báo'
            name='signCategoryType'
            options={TypeSign}
            allowClear={true}
            showSearch={true}
            required
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Checkbox name='isTimeRestricted' label='Là biển cấm theo giờ' />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại biển báo'
            placeholder='Chọn loại biển báo'
            name='signTypeId'
            options={typeTrafficSign}
            onChange={onChangeTrafficSign}
            allowClear={true}
            showSearch={true}
            required
            fieldNames={{
              value: 'id',
              label: 'signCategoryName'
            }}
          />
        </Col>
        {!isHcn && (
          <Col xxl={12} xl={12} sm={12}>
            <Select
              label='Hệ số kích thước'
              placeholder='Chọn Hệ số kích thước'
              name='sizeCoefficient'
              options={listTrafficSign}
              allowClear={true}
              showSearch={true}
              required
            />
          </Col>
        )}
      </Row>

      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Input label='Ý nghĩa biển báo' name='signMeaning' disabled />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Input label='Hình dạng biển báo' name='signShape' disabled />
        </Col>
      </Row>
      <Row gutter={[8, 8]}>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại đối tượng gắn biển báo'
            placeholder='Chọn loại đối tượng gắn biển báo'
            name='attachmentObjectType'
            options={TypeObjectSign}
            onChange={onChangeTypeObject}
            allowClear={true}
            showSearch={true}
            required
          />
        </Col>
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Tên đối tượng gắn biển báo'
            placeholder='Chọn tên đối tượng gắn biển báo'
            loading={loading}
            name='attachmentObjectId'
            options={nameObject}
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
  );
};
