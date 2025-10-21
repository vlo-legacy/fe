import React, { useEffect, useRef } from 'react';
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';
import { Button, Col, Form, Row, Tabs, notification } from 'antd';
import { omit } from 'lodash';
import { getFooterDrawer, getTitleDrawer } from '../helper';
import { ContentRef, DrawerChinhSachProps } from '../type';
import { Drawer, Input, Select } from '@/components/Atoms';
import CKEditor from '@/components/Atoms/CKEditor';
import { POLICY_STATUS_OPTIONS, POLICY_TYPE_OPTIONS } from '@/constants/common';
import { ActionEnums, StatusEnums } from '@/constants/enums';
import { ChinhSachQuyDinhApi } from '@/service/API';
import { deleteImage } from '@/service/API/minio';
import { omitNil } from '@/utilities/object';

// Utility to extract image URLs from HTML content
function extractImageUrls(html: string): string[] {
  if (!html) return [];
  const div = document.createElement('div');
  div.innerHTML = html;
  const imgs = div.querySelectorAll('img');
  return Array.from(imgs)
    .map((img) => img.getAttribute('src'))
    .filter((src): src is string => !!src);
}

const LANGUAGES = [
  { key: 'vn', label: 'Tiếng Việt' },
  { key: 'en', label: 'Tiếng Anh' }
];

const UPDATE_POLICY = gql`
  mutation UpdateTermPolicy($id: ObjectID!, $input: UpdateTermPolicyInput!) {
    updateTermPolicy(id: $id, input: $input) {
      id
      name
      version
      contents {
        languageCode
        content
      }
    }
  }
`;

const CREATE_POLICY = gql`
  mutation CreateTermPolicy($input: CreateTermPolicyInput!) {
    createTermPolicy(input: $input) {
      id
      name
      version
      contents {
        languageCode
        content
      }
      status
    }
  }
`;

const DrawerChinhSach: React.FC<DrawerChinhSachProps> = ({ onClose, open, data, action }) => {
  const [form] = Form.useForm<ChinhSachQuyDinhApi.Policy>();
  const contentRef = useRef<ContentRef>(null);

  const [activeLang, setActiveLang] = React.useState('vn');
  const [contentByLang, setContentByLang] = React.useState<{ [key: string]: string }>({});

  const [updatePolicy, { loading: updating, data: updateData, error: updateError }] = useMutation(UPDATE_POLICY);
  const [savePolicy, { loading: saving, data: saveData, error: saveError }] = useMutation(CREATE_POLICY);

  const onFinish = async () => {
    try {
      const currentContent = contentRef.current?.content || null;
      const allContents = omitNil({ ...contentByLang, [activeLang]: currentContent });

      const contents = Object.entries(allContents)
        .filter(([_, content]) => !!content)
        .map(([languageCode, content]) => ({ languageCode, content }));

      const dataFields = await form.validateFields();

      const newData = {
        ...omit(dataFields, ['status']), // status không được cập nhật
        contents
      } as ChinhSachQuyDinhApi.Policy;

      if (action === ActionEnums.Edit) {
        if (!data) return;
        newData.id = data.id;
        updatePolicy({
          variables: {
            id: data.id,
            input: {
              name: newData.name,
              version: newData.version,
              type: newData.type,
              contents: newData.contents
            }
          },
          context: {
            clientName: 'cmsGraph'
          }
        });
        return;
      }

      await savePolicy({
        variables: {
          input: {
            name: newData.name,
            version: newData.version,
            type: newData.type,
            contents: newData.contents
          }
        },
        context: {
          clientName: 'cmsGraph'
        }
      });
    } catch (error) {
      //
    }
  };

  useEffect(() => {
    if (updateError) {
      notification.error({ message: 'Cập nhật thất bại !', description: updateError.message });
      return;
    }

    if (updateData) {
      notification.success({ message: 'Cập nhật thành công !' });
      onClose(true);
    }
  }, [updateData, updateData]);

  useEffect(() => {
    if (saveError) {
      notification.error({ message: 'Lưu thất bại !', description: saveError.message });
      return;
    }

    if (saveData) {
      notification.success({ message: 'Lưu thành công !' });
      onClose(true);
    }
  }, [saveData, saveError]);

  const handleCkEditorReady = () => {
    if (data && Array.isArray(data.contents)) {
      const obj = data.contents.reduce(
        (acc, cur) => {
          acc[cur.languageCode] = cur.content;
          return acc;
        },
        {} as Record<string, string>
      );
      contentRef.current?.setContent(obj[activeLang] || '');
    }
  };

  const handleClose = () => {
    form.resetFields();
    setContentByLang({});
    setActiveLang('vn');
    contentRef.current?.setContent('');
  };

  const handleTabChange = (key: string) => {
    // Lưu nội dung hiện tại vào state
    const currentContent = contentRef.current?.content || '';
    setContentByLang((prev) => ({ ...prev, [activeLang]: currentContent }));
    // Chuyển tab
    setActiveLang(key);
    // Set nội dung editor theo tab mới
    setTimeout(() => {
      contentRef.current?.setContent(contentByLang[key] || '');
    }, 0);
  };

  // async function savePolicy(policy: ChinhSachQuyDinhApi.Policy) {
  //   try {
  //     const { data: response } = await ChinhSachQuyDinhApi.postPolicies(policy);
  //     if (response) {
  //       notification.success({
  //         message: 'Thêm mới thành công !'
  //       });
  //       onClose(true);
  //     }
  //   } catch (error) {
  //     try {
  //       await contentRef.current?.rollbackUploadedImages();
  //     } catch (rollbackError) {
  //       //
  //     }
  //   }
  // }

  // async function updatePolicy(policy: ChinhSachQuyDinhApi.Policy) {
  //   try {
  //     const { data: updateResp } = await ChinhSachQuyDinhApi.putPolicies(policy);
  //     if (updateResp) {
  //       // --- Begin: Clean up unused images ---
  //       // Chỉ xử lý khi cả dữ liệu cũ và mới đều có contents dạng mảng
  //       if (data && Array.isArray(data.contents) && Array.isArray(policy.contents)) {
  //         // Lấy tất cả ảnh cũ từ mọi ngôn ngữ
  //         const oldImages = data.contents.flatMap((c) => extractImageUrls(c.content));
  //         // Lấy tất cả ảnh mới từ mọi ngôn ngữ
  //         const newImages = policy.contents.flatMap((c) => extractImageUrls(c.content));
  //         // Tìm ảnh cũ không còn dùng nữa
  //         const imagesToDelete = oldImages.filter((oldImg) => !newImages.includes(oldImg));
  //         for (const imgUrl of imagesToDelete) {
  //           try {
  //             const urlImage = new URL(imgUrl);
  //             const filePath = urlImage.searchParams.get('filePath');
  //             if (filePath) await deleteImage(filePath);
  //           } catch {
  //             // Bỏ qua lỗi xóa từng ảnh
  //           }
  //         }
  //       }
  //       // --- End: Clean up unused images ---
  //       notification.success({ message: 'Cập nhật thành công !' });
  //       onClose(true);
  //     }
  //   } catch (error) {
  //     // Nếu cập nhật policy thất bại, rollback (xóa ảnh đã upload)
  //     try {
  //       await contentRef.current?.rollbackUploadedImages();
  //     } catch {
  //       // Bỏ qua lỗi rollback
  //     }
  //   }
  // }

  useEffect(() => {
    if (data) {
      form.setFieldsValue({ ...data });
      // Nếu có mảng contents từ backend, chuyển thành object
      if (Array.isArray(data.contents)) {
        const obj = data.contents.reduce(
          (acc, cur) => {
            acc[cur.languageCode] = cur.content;
            return acc;
          },
          {} as Record<string, string>
        );
        setContentByLang(obj);
        // Set nội dung editor cho tab hiện tại
        setTimeout(() => {
          contentRef.current?.setContent(obj[activeLang] || '');
        }, 0);
      } else {
        // Nếu không có contents, reset editor
        setContentByLang({});
        setTimeout(() => {
          contentRef.current?.setContent('');
        }, 0);
      }
    }
  }, [data, activeLang]);

  return (
    <Drawer
      open={open}
      title={getTitleDrawer(action)}
      onClose={() => onClose()}
      afterClose={handleClose}
      loading={updating || saving}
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
                disabled
                options={POLICY_STATUS_OPTIONS}
              />
            </Col>
          )}
        </Row>

        {/* Tabs ngôn ngữ */}
        <Tabs
          activeKey={activeLang}
          onChange={handleTabChange}
          tabBarGutter={24}
          style={{ marginBottom: 0 }}
          items={LANGUAGES.map((lang) => ({
            key: lang.key,
            label: <span>{lang.label}</span>
          }))}
          className='mx-2'
        />
        {/* Editor */}
        <div className='flex-1 overflow-auto'>
          <CKEditor ref={contentRef} onReady={handleCkEditorReady} readonly={action === ActionEnums.View} />
        </div>
        {/* Thông tin ký tự & ngôn ngữ */}
        <div
          className='mx-5'
          style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, color: '#888', fontSize: 13 }}
        >
          <span>
            Ngôn ngữ:{' '}
            <span className='text-green-500 font-bold'>{LANGUAGES.find((l) => l.key === activeLang)?.label}</span>
          </span>
        </div>
        {/* Các trường khác giữ nguyên */}
      </Form>
    </Drawer>
  );
};

export default DrawerChinhSach;
