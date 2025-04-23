import { useEffect, useState } from 'react';
import { Col, Dropdown, Form, Modal, ModalProps, Row, message } from 'antd';
import { MenuProps } from 'antd/lib';
import { AddNew } from './components/AddNew';
// import { AddNew } from './components/AddNew';
import { Button, Container, Drawer, FlexTable, Input, Select, TableAction } from '@/components/Atoms';
import Treeselect from '@/components/Atoms/TreeSelect';
import { DeleteModalConfirm } from '@/components/Molecules/DeleteModalConfirm';
import { BelongsRoute, LOCAL_STORAGE } from '@/constants/common';
import { RoadRouteApi, RoadStageApi, TrafficIntersectionApi } from '@/service/API';
import { PAGE_SIZE } from '@/utilities/pagination';
import { BUTTON_KEY } from '@/config';
import { usePermissionCheck } from '@/hooks';

interface IntersectionRoadProps extends ModalProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  idIntersection: any;
  listArea: any;
  listDataDonVi: any;
}

export const IntersectionRoad: React.FC<IntersectionRoadProps> = ({
  idIntersection,
  listArea,
  open,
  onCancel,
  title,
  listDataDonVi
}) => {
  const permission = usePermissionCheck();
  const [openModal, setOpenModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState<Param.PageParams>({
    page: 1,
    size: PAGE_SIZE
  });
  const [listData, setListData] = useState<any>([]);
  const [form] = Form.useForm();
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [valueForms, setValueForms] = useState<any>(null);
  const [titleModal, setTitleModal] = useState<string>('');
  const [typeAction, setTypeAction] = useState<string>('');
  const [listDataDoanDuong, setListDataDoanDuong] = useState<any>([]);
  const [belongsRouteId, setBelongsRouteId] = useState<any>();

  useEffect(() => {
    getList(query);
  }, [query]);

  const getList = async (values: any) => {
    const params = {
      ...values,
      intersectionId: idIntersection
    };
    try {
      setLoading(true);
      const res = await TrafficIntersectionApi.getListIntersectionRoad(params);
      setListData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getChiTiet = async (id: any) => {
    try {
      const res = await TrafficIntersectionApi.getDetailIntersectionRoad(id);
      setValueForms(res.data);
    } catch (_) {
      return;
    }
  };

  const handleSubmitForm = async (value: any) => {
    try {
      setLoading(true);
      if (value.id !== undefined) {
        const res = await TrafficIntersectionApi.updateIntersectionRoad(value);
        if (res) message.success('Cập nhật thành công');
      } else {
        const res = await TrafficIntersectionApi.createIntersectionRoad(value);
        if (res) message.success('Thêm mới thành công');
      }
      getList({});
      setOpenModal(false);
    } catch (error: any) {
      value.id
        ? message.error(`Chỉnh sửa thất bại: ${error?.response?.data?.errorDetail}`)
        : message.error(`Thêm mới thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
    }
  };

  const closeModalCreate = () => {
    setOpenModal(false);
    setTitleModal('Thêm mới tuyến đường');
  };

  // // =========
  const handleAdd = () => {
    setTypeAction('add');
    setOpenModal(true);
    setValueForms({ parentId: null });
    setTitleModal('Thêm mới tuyến đường');
  };

  const handleEdit = (record: any) => {
    form.setFieldsValue(record);
    setOpenModal(true);
    getChiTiet(record.id);
    setTypeAction('edit');
    setTitleModal('Chỉnh sửa tuyến đường');
  };

  const handleDelete = (record: { id: string }) => {
    form.setFieldsValue(record);
    setOpenDeleteModal(true);
  };

  const onDelete = async () => {
    try {
      setLoading(true);
      const res = await TrafficIntersectionApi.deleteIntersectionRoad(form.getFieldValue('id'));
      if (res) message.success('Xóa thành công');
      getList({});
    } catch (error: any) {
      message.error(`Xóa tuyến đường thất bại: ${error?.response?.data?.errorDetail}`);
    } finally {
      setLoading(false);
      form.resetFields();
      setOpenDeleteModal(false);
    }
  };

  // const handleExport = async () => {
  //     setLoading(true);
  //     try {
  //         await TrafficIntersectionApi.exportExcel(querySearch);
  //         message.success('Kết xuất danh sách tuyến đường thành công!');
  //         setLoading(false);
  //     } catch (error: any) {
  //         console.log('error', error);
  //         message.error('Kết xuất danh sách thất bại: ' + error?.response?.data?.errorDetail);
  //         setLoading(false);
  //     }
  // };

  const getListDoanDuong = async () => {
    const userInfo = localStorage.getItem(LOCAL_STORAGE.USER_INFO);
    const user = JSON.parse(userInfo ? userInfo : '');
    try {
      setLoading(true);
      const res = await TrafficIntersectionApi.getListRoad({
        page: 0,
        size: 100,
        organizationId: user.unitManagement
      });
      setListDataDoanDuong(res.data.content);
    } catch (error) {
    } finally {
    }
  };

  useEffect(() => {
    if (open) {
      getList({});
      getListDoanDuong();
    }
  }, [open]);

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'stt',
      align: 'center',
      width: '10%'
    },
    {
      title: 'Tên đoạn đường',
      dataIndex: 'roadDistanceName',
      align: 'center',
      width: '18%'
    },
    {
      title: 'Chiều dài',
      dataIndex: 'length',
      align: 'center',
      width: '18%'
    },
    {
      title: 'Khoảng cách so với Km0(m) của nút giao',
      dataIndex: 'distanceToKm0',
      align: 'center',
      width: '18%'
    },
    {
      title: 'Thuộc tuyến',
      dataIndex: 'roadTypeDisplayName',
      align: 'center',
      width: '18%'
    },
    {
      title: 'Tùy chọn',
      key: 'actions',
      align: 'center',
      width: '10%',
      render: (record: any) => <TableAction menu={menuItems(record)} />
    }
  ];

  const menuItems = (record: any): MenuProps['items'] => [
    { label: 'Cập nhật', key: BUTTON_KEY.EDIT, onClick: () => handleEdit(record), disabled: !permission.EDIT },
    { label: 'Xóa', key: BUTTON_KEY.DEL, onClick: () => handleDelete(record), disabled: !permission.DELETE },
  ];

  const onSubmitForm = (values: any) => {
    getList(values);
  };

  const handleChangeBelongsRoute = (value: any) => {
    setBelongsRouteId(value);
  };

  return (
    <Drawer title={title} open={open} onClose={onCancel} width='82%'>
      <Form layout='vertical' onFinish={onSubmitForm} form={form}>
        <div className='flex flex-col  h-full p-2'>
          <Row gutter={[8, 8]}>
            <Col xxl={6} xl={6} sm={6}>
              <Select
                label={'Đoạn đường'}
                placeholder={`Chọn đoạn đường`}
                name='roadDistanceId'
                allowClear={true}
                showSearch={true}
                options={listDataDoanDuong}
                fieldNames={{
                  value: 'id',
                  label: 'name'
                }}
                keySearch='name'
              />
            </Col>
            <Col xxl={6} xl={6} sm={6}>
              <Treeselect
                options={BelongsRoute}
                label='Thuộc tuyến'
                placeholder='Chọn tuyến'
                multiple={true}
                onChange={handleChangeBelongsRoute}
                defaultValue={belongsRouteId}
              />
            </Col>
            <Col xxl={12} xl={12} sm={12} className='flex justify-end'>
              <Button htmlType='submit' type='primary' className='m-2'>
                Tìm kiếm
              </Button>
            </Col>
          </Row>
          <Row gutter={[8, 8]}>
            <Col span={24} className='flex justify-end'>
              <div>
                <Button htmlType='button' type='primary' className='m-2' onClick={handleAdd} disabled={!permission.ADD}>
                  Thêm mới
                </Button>
              </div>
            </Col>
          </Row>
          <FlexTable
            dataSource={listData?.content?.map((e: any, index: any) => ({
              ...e,
              stt: index + 1
            }))}
            columns={columns}
            loading={loading}
            pagination={{
              total: listData.total,
              current: query.page + 1,
              pageSize: query.size,
              onChange(page, size) {
                setQuery((prevValue) => ({ ...prevValue, page: page - 1, size }));
              }
            }}
          />
          <AddNew
            title={titleModal}
            onCancel={closeModalCreate}
            open={openModal}
            handleSubmit={handleSubmitForm}
            setValueForm={valueForms}
            typeAction={typeAction}
            listArea={listArea}
            listDataDonVi={listDataDonVi}
            listDataDoanDuong={listDataDoanDuong}
            idIntersection={idIntersection}
          />
          <DeleteModalConfirm
            name={form.getFieldValue('name')}
            open={openDeleteModal}
            onCancel={() => setOpenDeleteModal(false)}
            onConfirm={() => {
              setOpenDeleteModal(false);
              onDelete();
            }}
          />
        </div>
      </Form>
    </Drawer>
  );
};
