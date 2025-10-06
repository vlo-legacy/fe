import React, { useEffect, useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { Form, Tag, notification } from 'antd';
import DialogTemplateMessage from './components/DialogTemplateMessage';
import { defaultFormValues, mapTemplateToTableItem } from './helper';
import { TemplateFormValues, TemplateTableItem } from './type';
import { Container, TableAction, TextTooltip } from '@/components/Atoms';
import { Button } from '@/components/Atoms/Button';
import DescriptionHeader from '@/components/Atoms/DescriptionHeader';
import TableDynamicHeight from '@/components/Atoms/TableDynamicHeight';
import { BUTTON_KEY } from '@/config';
import { ActionEnums } from '@/constants/enums';
import { TemplateApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';

const columns = (
  onEdit: (item: TemplateTableItem) => void,
  onDelete: (item: TemplateTableItem) => void,
  setActionDialog: (action: ActionEnums) => void
): any[] => [
  {
    title: 'Loại',
    dataIndex: 'type',
    key: 'type',
    align: 'center',
    render: (type: string) => <Tag color='blue'>{type}</Tag>,
    width: 120
  },
  {
    title: 'Tiêu đề',
    dataIndex: 'title',
    key: 'title',
    render: (title: string) => <TextTooltip>{title}</TextTooltip>
  },
  {
    title: 'Nội dung',
    dataIndex: 'message',
    key: 'message',
    render: (title: string) => <TextTooltip>{title}</TextTooltip>
  },
  {
    title: 'Icon',
    dataIndex: 'icon',
    key: 'icon',
    render: (icon: string) => <span>{icon}</span>,
    width: 120
  },
  {
    title: 'Âm thanh',
    dataIndex: 'sound',
    key: 'sound',
    render: (sound: string) => <span>{sound}</span>,
    width: 150
  },
  {
    title: 'Ngôn ngữ',
    dataIndex: 'language',
    key: 'language',
    align: 'center',
    render: (language: string) => <Tag color='blue'>{language}</Tag>,
    width: 100
  },
  {
    title: 'Thao tác',
    width: 150,
    key: 'action',
    align: 'center',
    render: (_: any, record: TemplateTableItem) => (
      <TableAction
        onEdit={() => {
          onEdit(record);
          setActionDialog(ActionEnums.Edit);
        }}
        onDelete={() => {
          onDelete(record);
        }}
      />
    )
  }
];

const QuanLyTemplate: React.FC = () => {
  const [data, setData] = useState<TemplateTableItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<TemplateTableItem | null>(null);
  const [actionDialog, setActionDialog] = useState<ActionEnums>(ActionEnums.Add);
  const [params, setParams] = useState<Param.PageParams>({ page: 0, size: PAGE_SIZE });
  const [total, setTotal] = useState(0);
  const [form] = Form.useForm<TemplateFormValues>();

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await TemplateApi.getAllTemplates(params);
      setData(res.data.content.map(mapTemplateToTableItem));
      setTotal(res.data.total);
    } catch (err) {
      //
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = () => {
    setEditing(null);
    setActionDialog(ActionEnums.Add);
    form.setFieldsValue(defaultFormValues);
    setModalVisible(true);
  };

  const handleEdit = (item: TemplateTableItem) => {
    setEditing(item);
    form.setFieldsValue(item);
    setModalVisible(true);
  };

  const handleDelete = async (item: TemplateTableItem) => {
    try {
      await TemplateApi.deleteTemplate(item.id);
      notification.success({
        message: 'Đã xoá mẫu thông báo!'
      });
      fetchData();
    } catch {
      //
    }
  };

  const handleOk = async (values: TemplateFormValues) => {
    try {
      setLoading(true);
      await TemplateApi.createTemplate(values);
      notification.success({
        message: 'Đã thêm mẫu thông báo !'
      });
      setModalVisible(false);
      fetchData();
    } catch (err) {
      //
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setModalVisible(false);
    setEditing(null);
  };

  useEffect(() => {
    fetchData();
  }, [params]);

  return (
    <Container>
      <div className='h-full flex flex-col gap-2'>
        <DescriptionHeader
          title='Template thông báo'
          description='Quản lý thông tin các template thông báo'
          extra={
            <Button type='primary' icon={<PlusOutlined />} onClick={handleAdd} permissionKey={BUTTON_KEY.ADD}>
              Thêm template
            </Button>
          }
        />

        <div className='flex-1 overflow-auto'>
          <TableDynamicHeight
            columns={columns(handleEdit, handleDelete, setActionDialog)}
            dataSource={data}
            loading={loading}
            rowKey='id'
            pagination={{
              pageSize: params.size,
              current: params.page,
              total: total,
              onChange(page, size) {
                setParams({ page, size });
                fetchData();
              }
            }}
          />
        </div>
      </div>

      <DialogTemplateMessage
        visible={modalVisible}
        onClose={handleClose}
        onOk={handleOk}
        action={actionDialog}
        editData={editing}
      />
    </Container>
  );
};

export default QuanLyTemplate;
