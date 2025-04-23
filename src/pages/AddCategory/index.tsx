import { useEffect, useState } from 'react';
import { MenuOutlined } from '@ant-design/icons';
import { Col, Dropdown, Form, Row } from 'antd';
import { MenuProps } from 'antd/lib';
import { Button, Input, Modal, Table, Textarea } from '@/components/Atoms';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';

export default function AddDanhMuc() {
  const [showAdd, setShowAdd] = useState(false);
  const [form] = Form.useForm();
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  useEffect(() => {
    fetchDanhMuch();
  }, []);

  const fetchDanhMuch = () => { };

  const items = [
    { key: '1', label: 'Cập nhật' },
    { key: '2', label: 'Xóa' }
  ];
  const handleMenuClick: MenuProps['onClick'] = (e) => {
    if (e.key == '2') {
      setOpenDeleteDialog(true);
    } else {
      setShowAdd(true);
      form.setFieldsValue(items.find((el) => (el.key = e.key)));
    }
  };
  const menuProps = {
    items,
    onClick: handleMenuClick
  };
  const columns: any[] = [
    {
      title: 'STT',
      dataIndex: 'key',
      align: 'center',
      width: '5%'
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      align: 'center',
      width: '10%'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '8%',
      render: () => (
        <div className='flex justify-center'>
          <Dropdown menu={menuProps}>
            <a>
              <MenuOutlined className='text-black' />
            </a>
          </Dropdown>
        </div>
      )
    }
  ];

  return (
    <div>
      <Row gutter={[8, 8]}>
        <Col span={24} className='flex justify-end'>
          <div>
            <Button htmlType='button' type='primary' className='m-2' onClick={() => setShowAdd(true)}>
              Thêm mới
            </Button>
          </div>
        </Col>
      </Row>
      <Table columns={columns} dataSource={[{ key: '123', name: 'một hai ba', description: 'description' }]} />
      <Modal
        width={500}
        title='Thêm mới địa phận'
        open={showAdd}
        onCancel={() => setShowAdd(false)}
        onOk={() => {
          form.validateFields().then((values) => {
            console.log('values >>:', values);
          });
        }}
      >
        <Form form={form}>
          <Row gutter={[0, 14]}>
            <Col span={24}>
              <Input required label='Tên' name={'name'} />
            </Col>
            <Col span={24}>
              <Textarea required label='Mô tả' name={'description'} />
            </Col>
          </Row>
        </Form>
      </Modal>
      <DeleteModalConfirm
        open={openDeleteDialog}
        onCancel={() => setOpenDeleteDialog(false)}
        onConfirm={() => setOpenDeleteDialog(false)}
      ></DeleteModalConfirm>
    </div>
  );
}
