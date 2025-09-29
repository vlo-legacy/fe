// import {
//   CopyOutlined,
//   DeleteOutlined,
//   DownloadOutlined,
//   EditOutlined,
//   EyeOutlined,
//   SendOutlined
// } from '@ant-design/icons';
import { useMemo } from 'react';
import { DeleteOutlined, DownCircleOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { MenuProps, Popconfirm, Tooltip } from 'antd';
import { Space } from 'antd/lib';
import { Button } from '../Button';
import './styles.less';
import { BUTTON_KEY } from '@/config';
import useAccountLogin from '@/hooks/useAccountLogin';
import { checkPermission, findMenuKeyByPath, isSkipAuth } from '@/utilities/common';

export interface TableActionProps {
  onViewDetail?: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
  onDownload?: () => void;
  onClone?: () => void;
  onCreate?: () => void;
  disabled?: {
    view?: boolean;
    edit?: boolean;
    delete?: boolean;
    download?: boolean;
    clone?: boolean;
    create?: boolean;
  };
  anotherEvent?: JSX.Element;
  titleCreate?: string;
  menu?: MenuProps['items'];
}
export const TableAction = ({
  onViewDetail,
  onDelete,
  onEdit,
  onDownload,
  anotherEvent,
  disabled,
  onCreate,
  titleCreate
}: TableActionProps) => {
  const pathName = location?.pathname;
  const skip = isSkipAuth(pathName);
  const { clientRoles, menuOfUsers } = useAccountLogin();

  const menuKey = findMenuKeyByPath(menuOfUsers, location?.pathname);

  const hasPermission = useMemo(() => {
    if (clientRoles?.includes('*' as any)) return { hasView: true, hasEdit: true, hasDelete: true, hasAdd: true };

    const hasView = skip || checkPermission(clientRoles || [], menuKey?.concat(BUTTON_KEY.VIEW));
    const hasEdit = skip || checkPermission(clientRoles || [], menuKey?.concat(BUTTON_KEY.EDIT));
    const hasDelete = skip || checkPermission(clientRoles || [], menuKey?.concat(BUTTON_KEY.DEL));
    const hasAdd = skip || checkPermission(clientRoles || [], menuKey?.concat(BUTTON_KEY.ADD));
    return { hasView, hasEdit, hasDelete, hasAdd };
  }, [clientRoles, menuKey]);

  return (
    <div className='flex justify-center'>
      <Space>
        {onCreate && (
          <Tooltip title={titleCreate}>
            <Button
              disabled={disabled?.create || !hasPermission.hasAdd}
              permissionKey={BUTTON_KEY.ADD}
              onClick={hasPermission.hasAdd ? onCreate : undefined}
              title={!hasPermission.hasAdd ? 'Bạn không có quyền thực hiện hành động này' : undefined}
              icon={
                <FontAwesomeIcon
                  icon={['fas', 'paper-plane']}
                  size='lg'
                  color='var(--gt-create-action-color)'
                  opacity={disabled?.create ? 0.25 : 1}
                />
              }
            />
          </Tooltip>
        )}
        {onViewDetail && (
          <Tooltip title='Chi tiết'>
            <Button
              disabled={disabled?.view || !hasPermission.hasView}
              permissionKey={BUTTON_KEY.VIEW}
              onClick={hasPermission.hasView ? onViewDetail : undefined}
              title={!hasPermission.hasView ? 'Bạn không có quyền thực hiện hành động này' : undefined}
              icon={<EyeOutlined />}
            />
          </Tooltip>
        )}
        {onEdit && (
          <Tooltip title='Cập nhật'>
            <Button
              disabled={disabled?.edit || !hasPermission.hasEdit}
              permissionKey={BUTTON_KEY.EDIT}
              onClick={hasPermission.hasEdit ? onEdit : undefined}
              icon={<EditOutlined />}
              title={!hasPermission.hasEdit ? 'Bạn không có quyền thực hiện hành động này' : undefined}
            />
          </Tooltip>
        )}
        {onDownload && (
          <Tooltip title='Tải về'>
            <Button disabled={disabled?.download} onClick={onDownload} icon={<DownCircleOutlined />} />
          </Tooltip>
        )}
        {anotherEvent}
        {onDelete && (
          <Tooltip title='Xóa'>
            <span className='pop-up-delete'>
              <Popconfirm
                title='Xác nhận xóa'
                description='Bạn có chắc muốn xoá?'
                onConfirm={hasPermission.hasDelete ? onDelete : undefined}
              >
                <Button
                  disabled={disabled?.delete || !hasPermission.hasDelete}
                  permissionKey={BUTTON_KEY.DEL}
                  icon={<DeleteOutlined />}
                  danger
                  title={!hasPermission.hasDelete ? 'Bạn không có quyền thực hiện hành động này' : undefined}
                />
              </Popconfirm>
            </span>
          </Tooltip>
        )}
      </Space>
    </div>
  );
};
