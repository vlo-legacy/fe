import React, { useEffect, useRef, useState } from 'react';
import { Checkbox, Col, Form, Row, Spin, Table, Typography, message } from 'antd';
import { Button, Input, Modal } from '@/components/Atoms';
import { BUTTON_KEY } from '@/config';
import { QuyenSuDungApi } from '@/service/API';

interface ModalThemMoiNhomQuyenProps {
  open: boolean;
  onCancel: () => void;
  title: string;
  disabled?: boolean;
  handleSubmit: (values: any, isContinue: boolean) => void;
  setValueForm?: any;
  children?: React.ReactNode;
  propKey: string;
  propDataTree: any;
  propTypeAction: string;
  propSetIsReload: any;
  propListRoles: any;
}

// Định nghĩa data quyền -> nhận từ api -> thay đổi theo cấu trúc trả ra từ api
interface Role {
  [x: string]: any;
  name: string;
  description?: string;
  subRoles?: Role[];
  action?: string[];
  leaf?: boolean;
  parentRoleName?: string;
  attributes?: any[];
}

interface SaveRole {
  name: string;
  roles: string[];
}

interface GroupDTO {
  id: string | null;
  name: string;
  description: string | null;
  roles: any;
}

export const ModalThemMoiNhomQuyen: React.FC<ModalThemMoiNhomQuyenProps> = ({
  open,
  onCancel,
  title,
  disabled,
  handleSubmit,
  setValueForm,
  propKey,
  propDataTree,
  propTypeAction,
  propSetIsReload,
  propListRoles
}) => {
  const [formCreate] = Form.useForm();
  const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);
  const [dataTreeTemplate, setDataTreeTemplate] = useState<Role[]>(propDataTree);
  const [saveData, setSaveData] = useState<SaveRole[]>([]);
  const [dataDetail, setDataDetail] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  // ==================================== call API =================================
  const callApiTaoNhomQuyen = async (data: GroupDTO) => {
    try {
      setLoading(true);
      const res = await QuyenSuDungApi.apiTao(data);
      if (res) message.success('Thêm mới thành công');
      propSetIsReload(true);
      onCancel();
    } catch {
    } finally {
      setLoading(false);
    }
  };

  const callApiSuaNhomQuyen = async (data: GroupDTO) => {
    try {
      setLoading(true);
      const res = await QuyenSuDungApi.apiSua(data);
      if (res) message.success('Cập nhật thành công');
      propSetIsReload(true);
      onCancel();
    } catch {
    } finally {
      setLoading(false);
    }
  };

  const getChiTietNhomQuyen = async (params: string) => {
    try {
      const res = await QuyenSuDungApi.apiChiTiet(params);
      setDataDetail(res);
    } catch (_) {
      setDataDetail([]);
    } finally {
    }
  };

  // ==================================== function =================================
  // mở rộng all
  const generateExpandedRowKeys = (data: Role[]): string[] => {
    let keys: string[] = [];
    const getKey = (e: Role[]) => {
      e.map((e) => {
        keys.push(e.name);
        if (e.subRoles && e.subRoles.length > 0) {
          getKey(e.subRoles);
        }
      });
    };
    getKey(data);
    return keys;
  };

  // action thu - mở
  const handleExpand = (expanded: boolean, record: any) => {
    if (expanded) {
      setExpandedRowKeys((prev) => [...prev, record.name]);
    } else {
      setExpandedRowKeys((prev) => prev.filter((key) => key !== record.name));
    }
  };

  // map data để lưu
  const mapSaveData = (item: Role, roles: string[]) => {
    var newRole: SaveRole = { name: item.name, roles: roles };
    const selectData =
      (saveData &&
        saveData.map((x) => {
          if (x.name === item.name) {
            return { ...x, roles: roles };
          }
          return x;
        })) ||
      [];
    if (selectData && !selectData.some((x) => x.name === item.name)) {
      selectData.push(newRole);
    }
    setSaveData(selectData);
  };

  const mapSaveDataFromTree = (data: any) => {
    let arr: any[] = [];
    const getAction = (items: any) => {
      return items.map((x: any) => {
        if (x.action && x.action.length > 0 && x.subRoles.length == 0) {
          arr = arr.concat(x.action);
        }
        getAction(x.subRoles);
        return x;
      });
    };
    getAction(data);
    return arr;
  };

  // map data detail -> cấu trúc saveData -> phục vụ khi Edit bỏ tích chọn
  const mapDetailToSaveData = (dataDetail: any) => {
    const fakeData =
      dataDetail.roles &&
      dataDetail.roles.map((x: any) => ({
        name: x.split('_')[0],
        roles: x
      }));
    setSaveData(fakeData);
  };

  // tích chọn quyền == trường hợp độc lập từng bản ghi
  const onChangeSingle = (e: any, roleValue: string, itemId: Role) => {
    const checked = e.target.checked;
    const updateRole = (items: Role[]): Role[] => {
      return items.map((item) => {
        if (item.name === itemId.name) {
          if (item?.action) {
            const updatedRoles = checked
              ? [...item.action, roleValue]
              : item.action.filter((role) => role !== roleValue);
            // add vào data để lưu
            mapSaveData(itemId, updatedRoles);
            return { ...item, action: updatedRoles };
          }
        }
        if (item.subRoles) {
          return {
            ...item,
            subRoles: updateRole(item.subRoles)
          };
        }
        return item;
      });
    };
    setDataTreeTemplate((prevData) => updateRole(prevData));
  };

  // tích chọn quyền == trường hợp tích cha con
  const onChange = (e: any, roleValue: string, itemId: Role) => {
    const hasView = itemId?.action?.some((action) => action.includes('VIEW'));
    const checked = e.target.checked;
    let currentRowkey = new Set(selectedRowKeys || []); // key của check all ngang
    let currentAction = new Set(itemId.action || []);

    const updateRole = (items: Role[], checked: boolean, roleValue: string, currentSelect: any): Role[] => {
      const isNotView = roleValue !== 'VIEW';
      return items.map((item) => {
        // set role
        if (item.name === currentSelect.name || item.parentRoleName === currentSelect.name) {
          let updateAction = new Set(item.action || []);
          checked ? updateAction.add(`${item.name}_${roleValue}`) : updateAction.delete(`${item.name}_${roleValue}`);
          if (isNotView && checked && !hasView) {
            updateAction.add(`${item.name}_VIEW`);
          }
          item.action = Array.from(updateAction);
          if (item.subRoles && item.subRoles.length > 0) {
            item.subRoles = updateRole(item.subRoles, checked, roleValue, item); // Đệ quy các item con
          }
        }
        if (item.subRoles) {
          // Đệ quy nếu item là con / nút trung gian
          item.subRoles = updateRole(item.subRoles, checked, roleValue, currentSelect);
        }
        if (item.parentRoleName) {
          const checkItem = dataTreeTemplate.find((e) => e.name === item.parentRoleName);
          if (checkItem?.subRoles) {
            const allUnCheck = checkItem.subRoles.every((e) => !e.action?.includes(`${e.name}_${roleValue}`));
            if (allUnCheck) {
              checkItem.action = checkItem.action?.filter((role) => role !== `${checkItem.name}_${roleValue}`);
            }
          }
        }
        return item;
      });
    };

    // check auto tich all ngang + bo tich
    checked ? currentAction.add(`${itemId.name}_${roleValue}`) : currentAction.delete(`${itemId.name}_${roleValue}`);
    if (currentAction.size == 4) {
      currentRowkey.add(itemId.name);
    } else if (currentAction.size == 0) {
      currentRowkey.delete(itemId.name);
    }
    setSelectedRowKeys(Array.from(currentRowkey));
    setDataTreeTemplate((prevData) => updateRole(prevData, checked, roleValue, itemId));
  };

  const onSelectChange = (key: any, row: any) => {
    const deleteRowKeys = selectedRowKeys.filter((x: any) => !key.includes(x));
    const updateRole = (items: Role[], isDelete: boolean): Role[] => {
      return items.map((x) => {
        if (isDelete && deleteRowKeys.includes(x.name)) {
          x.action = [];
        }
        if (!isDelete && key.includes(x.name)) {
          x.action = [`${x.name}_VIEW`, `${x.name}_ADD`, `${x.name}_EDIT`, `${x.name}_DELETE`];
        }
        if (x.subRoles) {
          // de quy
          x.subRoles = updateRole(x.subRoles, deleteRowKeys.length > 0);
        }
        return x;
      });
    };
    setDataTreeTemplate((prevData) => updateRole(prevData, deleteRowKeys.length > 0));
    setSelectedRowKeys(key);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    getCheckboxProps: (record: any) => ({
      disabled: record.subRoles.length > 0
    })
  };

  // lưu
  const onFinish = (values: any, _isContinue: boolean) => {
    // setLoading(true)
    const roles = mapSaveDataFromTree(dataTreeTemplate);
    const data: GroupDTO = {
      id: propTypeAction == 'edit' ? propKey : null,
      name: values.name,
      description: values.description,
      roles: roles
    };
    if (propTypeAction == 'edit') {
      callApiSuaNhomQuyen(data);
    } else {
      callApiTaoNhomQuyen(data);
    }
  };

  // lấy item cha + tạo fake quyển khi có item con
  // // tạm trong trường hợp lấy theo mã =?> mở rộng về sau tổng quan k theo mã thì cần thêm trg "parentRoleNameparentRoleName"
  const getParentNodeName = (src: string) => {
    let arrParent: any[] = [];
    const arrKeyValue = src.split('_') || [];
    const key = arrKeyValue[0];
    const value = arrKeyValue[1];
    let codeLength = arrKeyValue[0].split('.')[0].length;
    const fakeParentValue = (key: string, value: string, level: number) => {
      const newKeyLength = key.length - level - 1; // trừ thêm 1 là dấu '.'
      let newKey = '';
      if (newKeyLength > codeLength - 1) {
        // phát cuối giá trị key luôn = codeLength -> k ngắt đc vòng lặp
        newKey = key.substring(0, newKeyLength);
        arrParent.push({ key: newKey, value: `${newKey}_${value}` });
        fakeParentValue(newKey, value, codeLength);
      }
    };
    fakeParentValue(key, value, codeLength);
    return arrParent;
  };

  // build tre, src la data detail
  const buildTreeData = (src: any, _template: any) => {
    let currentRole: any[] = [];
    src.roles &&
      src.roles.map((x: string) => {
        propTypeAction == 'add' && currentRole.push(...getParentNodeName(x));
        currentRole.push({ key: x.split('_')[0], value: x });
      });
    // auto tích all - chỉ tích all khi đủ 4 role
    const countRole = currentRole.reduce((acc, item) => {
      acc[item.key] = (acc[item.key] || 0) + 1;
      return acc;
    }, {});
    let currentRowkey = new Set(
      Object.entries(countRole)
        .filter(([key, count]) => count === 4)
        .map(([key]) => key)
    );
    setSelectedRowKeys(Array.from(currentRowkey));
    const addRoleToTemplate = (items: Role[]): Role[] => {
      return items.map((item) => {
        const check = currentRole && currentRole.filter((y: { key: any }) => y.key === item.name);
        if (check.length > 0) {
          if (item.action) {
            const updatedRoles = check.map((e: { value: any }) => e.value).flat();
            item.action = updatedRoles;
          }
        }
        if (item.subRoles) {
          return {
            ...item,
            subRoles: addRoleToTemplate(item.subRoles)
          };
        }
        return item;
      });
    };
    setDataTreeTemplate((prevData) => addRoleToTemplate(prevData));
  };

  // ==================================== dynamic config =================================
  const dataHeader: any[] = [
    { title: 'Tên', dataIndex: 'description', align: 'left', width: '50%' },
    {
      title: 'Xem',
      key: 'view',
      align: 'center',
      width: '10%',
      render: (data: Role) => (
        <Checkbox
          onChange={(e) => onChange(e, 'VIEW', data)}
          checked={data?.action && data?.action?.length > 0}
          disabled={propTypeAction == 'view' || (data?.action && data?.action?.length > 1)}
        ></Checkbox>
      )
    },
    {
      title: 'Thêm',
      key: 'add',
      align: 'center',
      width: '10%',
      render: (data: Role) => (
        <Checkbox
          onChange={(e) => onChange(e, 'ADD', data)}
          checked={data?.action && data?.action.includes(`${data.name}_ADD`)}
          disabled={propTypeAction == 'view'}
        />
      )
    },
    {
      title: 'Sửa',
      key: 'edit',
      align: 'center',
      width: '10%',
      render: (data: Role) => (
        <Checkbox
          onChange={(e) => onChange(e, `EDIT`, data)}
          checked={data?.action && data?.action.includes(`${data.name}_EDIT`)}
          disabled={propTypeAction == 'view'}
        />
      )
    },
    {
      title: 'Xóa',
      key: 'delete',
      align: 'center',
      width: '10%',
      render: (data: Role) => (
        <Checkbox
          onChange={(e) => onChange(e, `DELETE`, data)}
          checked={data?.action && data?.action.includes(`${data.name}_DELETE`)}
          disabled={propTypeAction == 'view'}
        />
      )
    }
  ];

  // Loading......................
  useEffect(() => {
    setExpandedRowKeys(generateExpandedRowKeys(dataTreeTemplate));
  }, [dataTreeTemplate]);

  useEffect(() => {
    formCreate.setFieldsValue({
      name: dataDetail?.name,
      description: dataDetail?.description
    });
    buildTreeData(dataDetail, dataTreeTemplate);
    mapDetailToSaveData(dataDetail);
  }, [dataDetail]);

  useEffect(() => {
    if (propTypeAction != 'add') {
      getChiTietNhomQuyen(propKey);
    }
  }, [propKey, propTypeAction]);

  useEffect(() => {
    if (!open) {
      setDataTreeTemplate([]);
      formCreate.resetFields();
    }
  }, [open]);

  return (
    <Modal
      title={title}
      open={open}
      onCancel={onCancel}
      width='40%'
      cancelText='Hủy'
      footer={null}
      bodyStyle={{ padding: '0 10px', display: 'flex', flexDirection: 'column', height: 'auto' }} // Không cố định chiều cao cho modal
    >
      <Spin spinning={loading} tip='Loading...'>
        <div className='flex flex-col h-full'>
          <Form form={formCreate} disabled={disabled} className='flex flex-col flex-grow'>
            <div
              className='flex flex-col gap-2 p-2'
              style={{ border: '1px solid var(--gt-border-color)', borderRadius: '0.5rem' }}
            >
              <div
                className='flex items-center justify-start'
                style={{ fontSize: '1rem', color: 'var(--primary-color)', fontWeight: '700' }}
              >
                Thông tin nhóm quyền
              </div>
              <Row gutter={10}>
                <Col span={8}>
                  <Input
                    label='Tên'
                    name='name'
                    rules={[{ required: true, message: 'Mã ' }]}
                    placeholder='Nhập tên'
                    disabled={propTypeAction == 'view'}
                  ></Input>
                </Col>
                <Col span={16}>
                  <Input
                    label='Mô tả'
                    name='description'
                    rules={[{ required: true, message: 'Tên nhóm bắt buộc' }]}
                    placeholder='Nhập mô tả'
                    disabled={propTypeAction == 'view'}
                  ></Input>
                </Col>
              </Row>
            </div>
            <Typography.Text
              className='flex items-center justify-start'
              style={{ color: 'var(--gt-primary-color)', fontSize: 16, padding: '5px 5px 5px 5px' }}
            >
              Danh sách quyền
            </Typography.Text>
            <div className='flex-grow' style={{ overflowY: 'auto' }}>
              <Table
                size='small'
                bordered
                columns={dataHeader}
                dataSource={dataTreeTemplate}
                rowKey={(record) => record.name}
                childrenColumnName='subRoles'
                pagination={false}
                rowSelection={rowSelection}
                expandable={{
                  expandedRowKeys,
                  onExpand: handleExpand,
                  expandIcon: ({ expanded, onExpand, record }) =>
                    record.subRoles && record.subRoles.length > 0 ? (
                      expanded ? (
                        <button
                          type='button'
                          className='ant-table-row-expand-icon ant-table-row-expand-icon-expanded'
                          aria-label='Thu gọn dòng'
                          aria-expanded='true'
                          onClick={(e) => onExpand(record, e)}
                        ></button>
                      ) : (
                        <button
                          type='button'
                          className='ant-table-row-expand-icon ant-table-row-expand-icon-collapsed'
                          aria-label='Mở rộng dòng'
                          aria-expanded='false'
                          onClick={(e) => onExpand(record, e)}
                        ></button>
                      )
                    ) : null
                }}
                scroll={{ y: 350 }}
              ></Table>
            </div>
            {propTypeAction !== 'view' && (
              <div
                className='flex justify-center gap-2 p-4 bg-white border-t'
                style={{
                  marginTop: 'auto' // Đảm bảo button luôn ở dưới cùng
                }}
              >
                <Button danger type='primary' onClick={onCancel}>
                  Hủy
                </Button>
                <Button
                  permissionKey={BUTTON_KEY.ADD}
                  type='primary'
                  onClick={() => onFinish(formCreate.getFieldsValue(), true)}
                >
                  Lưu
                </Button>
              </div>
            )}
          </Form>
        </div>
      </Spin>
    </Modal>
  );
};
