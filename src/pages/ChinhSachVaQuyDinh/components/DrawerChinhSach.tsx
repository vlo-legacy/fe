import { useEffect, useState } from 'react';
import { Col, Form, Row, notification } from 'antd';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { DrawerChinhSachProps } from '../type';
import { Button, Drawer, Input, Select } from '@/components/Atoms';
import { ActionEnums } from '@/constants/enums';
import { ChinhSachQuyDinhApi } from '@/service/API';

const DrawerChinhSach: React.FC<DrawerChinhSachProps> = ({ onClose, open, data, action }) => {
  const [form] = Form.useForm<ChinhSachQuyDinhApi.Policy>();
  const [dataEditor, setDataEditor] = useState<string>('');

  const onFinish = () => {
    form.validateFields().then((dataFields) => {
      const newData = {
        ...dataFields,
        content: dataEditor
      };

      if (action === ActionEnums.Edit) {
        if (!data) return;
        newData.id = data.id;
        updatePolicy(newData);
        return;
      }

      savePolicy(newData);
    });
  };

  useEffect(() => {
    if (data) {
      setDataEditor(data.content);
    }
  }, [data]);

  const handleClose = () => {
    form.resetFields();
    setDataEditor('');
  };

  async function savePolicy(policy: ChinhSachQuyDinhApi.Policy) {
    try {
      const { data: response } = await ChinhSachQuyDinhApi.postPolicies(policy);
      if (response) {
        notification.success({
          message: 'Thêm mới thành công !'
        });
        onClose(true);
      }
    } catch (error) {
      //
    }
  }

  async function updatePolicy(policy: ChinhSachQuyDinhApi.Policy) {
    try {
      const { data } = await ChinhSachQuyDinhApi.putPolicies(policy);
      if (data) {
        notification.success({
          message: 'Cập nhật thành công !'
        });
        onClose(true);
      }
    } catch (error) {
      //
    }
  }

  return (
    <Drawer open={open} title={'Chính sách và quy định'} width={800} onClose={() => onClose()} afterClose={handleClose}>
      <div className='p-3 h-full'>
        <Form form={form} initialValues={{ ...data }} disabled={action === ActionEnums.View}>
          <Row gutter={[12, 12]}>
            <Col xxl={12} xl={12} sm={12}>
              <Input label='Tên chính sách' name='policyName' placeholder='Nhập tên chính sách...' required />
            </Col>
            <Col xxl={6} xl={6} sm={6}>
              <Input label='Version' name='version' placeholder='Nhập version...' required />
            </Col>
            <Col xxl={6} xl={6} sm={6}>
              <Select
                label='Trạng thái'
                placeholder='Nhập trạng thái...'
                required
                name='status'
                allowClear={true}
                showSearch={true}
                options={[
                  { value: 'true', name: 'Đang áp dụng' },
                  { value: 'false', name: 'Ngừng áp dụng' }
                ]}
                fieldNames={{
                  value: 'value',
                  label: 'name'
                }}
              />
            </Col>
            <Col xxl={24} xl={24} sm={24}>
              <ReactQuill
                theme='snow'
                style={{ height: '700px' }}
                value={dataEditor}
                onChange={(value) => {
                  setDataEditor(value);
                }}
                readOnly={action === ActionEnums.View}
              />
            </Col>
          </Row>
        </Form>
      </div>
      <div className='tab-footer-in-drawer'>
        {action !== ActionEnums.View ? (
          <Button type='primary' onClick={onFinish}>
            Lưu
          </Button>
        ) : (
          <></>
        )}
        <Button danger type='primary' onClick={() => onClose()}>
          Đóng
        </Button>
      </div>
    </Drawer>
  );
};

export default DrawerChinhSach;
