import { useEffect, useRef } from 'react';
import { Col, Form, Row, notification } from 'antd';
import { getFooterDrawer, getTitleDrawer } from '../helper';
import { ContentRef, DrawerChinhSachProps } from '../type';
import { Button, Drawer, Input, Select } from '@/components/Atoms';
import CKEditor from '@/components/Atoms/CKEditor';
import { POLICY_STATUS_OPTIONS, POLICY_TYPE_OPTIONS } from '@/constants/common';
import { ActionEnums } from '@/constants/enums';
import { ChinhSachQuyDinhApi } from '@/service/API';

const DrawerChinhSach: React.FC<DrawerChinhSachProps> = ({ onClose, open, data, action }) => {
  const [form] = Form.useForm<ChinhSachQuyDinhApi.Policy>();
  const contentRef = useRef<ContentRef>(null);

  const onFinish = async () => {
    try {
      const dataFields = await form.validateFields();

      // Extract và upload ảnh từ CKEditor lên MinIO trước khi lưu
      const finalContent = await contentRef.current?.extractAndUploadImages();

      const newData = {
        ...dataFields,
        content: finalContent || contentRef.current?.content || ''
      };

      if (action === ActionEnums.Edit) {
        if (!data) return;
        newData.id = data.id;
        await updatePolicy(newData);
        return;
      }

      await savePolicy(newData);
    } catch (error) {
      //
    }
  };

  const handleCkEditorReady = () => {
    if (data) {
      contentRef.current?.setContent(data.content);
    }
  };

  const handleClose = () => {
    form.resetFields();
    contentRef.current?.setContent('');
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
      try {
        await contentRef.current?.rollbackUploadedImages();
      } catch (rollbackError) {
        //
      }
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
      // Nếu cập nhật policy thất bại, rollback (xóa ảnh đã upload)
      try {
        await contentRef.current?.rollbackUploadedImages();
      } catch (rollbackError) {
        //
      }
    }
  }

  useEffect(() => {
    if (data) {
      form.setFieldsValue({ ...data });
    }
  }, [data]);

  return (
    <Drawer
      open={open}
      title={getTitleDrawer(action)}
      onClose={() => onClose()}
      afterClose={handleClose}
      footer={
        <>
          <Button danger type='default' onClick={() => onClose()}>
            Thoát
          </Button>
          {action !== ActionEnums.View && (
            <Button type='primary' onClick={onFinish}>
              {getFooterDrawer(action)}
            </Button>
          )}
        </>
      }
    >
      <Form
        form={form}
        initialValues={{ ...data }}
        disabled={action === ActionEnums.View}
        className='h-full flex flex-col gap-4'
      >
        <Row gutter={[12, 12]}>
          <Col xxl={6} xl={6} sm={6}>
            <Input label='Tên chính sách' name='name' placeholder='Nhập tên chính sách...' required />
          </Col>
          <Col xxl={6} xl={6} sm={6}>
            <Input label='Version' name='version' placeholder='Nhập version...' required />
          </Col>
          <Col xxl={6} xl={6} sm={6}>
            <Select
              label='Loại chính sách'
              name='type'
              placeholder='Chọn loại chính sách...'
              required
              options={POLICY_TYPE_OPTIONS}
            />
          </Col>

          {action !== ActionEnums.Add && (
            <Col xxl={6} xl={6} sm={6}>
              <Select
                label='Trạng thái'
                placeholder='Nhập trạng thái...'
                required
                name='status'
                allowClear={true}
                showSearch={true}
                options={POLICY_STATUS_OPTIONS}
              />
            </Col>
          )}
        </Row>

        <div className='flex-1 overflow-auto'>
          <CKEditor ref={contentRef} onReady={handleCkEditorReady} readonly={action === ActionEnums.View} />
        </div>
      </Form>
    </Drawer>
  );
};

export default DrawerChinhSach;
