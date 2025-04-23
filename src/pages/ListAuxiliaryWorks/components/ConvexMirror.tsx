import React, { useState } from 'react';
import { Col, Form, Row } from 'antd';
import { CantileverArm, TypeObjectSign } from '../config';
import { Select } from '@/components/Atoms';
import { DanhMucEnums } from '@/constants/enums';
import { useDanhMuc } from '@/hooks';
import { ListAuxiliaryWorksApi } from '@/service/API';

export const ConvexMirror: React.FC = () => {
  const form = Form.useFormInstance();
  const [nameObject, setNameObject] = useState<any>(null);
  const [SizeConvexMirror] = useDanhMuc([DanhMucEnums.SizeConvexMirror]);
  const [loading, setLoading] = useState(false);

  const onChangeTypeObject = (value: any) => {
    setNameObject([]);
    form.setFieldValue('attachmentObjectId', null);
    let url = '';
    switch (value) {
      case 'SIGN_POST':
        url = '/v1/auxiliary/sign-post/search';
        break;
      case 'BIG_BRIDGE':
        url = '/v1/structure/big-bridge/search';
        break;
      case 'OTHER_BRIDGE':
        url = '/v1/structure/other-bridge/search';
        break;
      case 'TUNNEL':
        url = '/v1/structure/road-tunnel/search';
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
  return (
    <div className='flex flex-col gap-2'>
      <Row gutter={[8, 8]}>
        <Col xxl={24} xl={24} sm={24}>
          <Select
            label='Loại kích thước gương cầu lồi'
            placeholder='Chọn loại kích thước gương cầu lồi'
            name='mirrorSizeTypeId'
            options={SizeConvexMirror}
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
        <Col xxl={12} xl={12} sm={12}>
          <Select
            label='Loại đối tượng gắn gương cầu lồi'
            placeholder='Chọn loại đối tượng gắn gương cầu lồi'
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
            label='Tên đối tượng gắn gương cầu lồi'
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
