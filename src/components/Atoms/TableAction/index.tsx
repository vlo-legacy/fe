// import {
//   CopyOutlined,
//   DeleteOutlined,
//   DownloadOutlined,
//   EditOutlined,
//   EyeOutlined,
//   SendOutlined
// } from '@ant-design/icons';
import {
  CopyOutlined,
  DeleteOutlined,
  DownCircleOutlined,
  EditOutlined,
  FileAddOutlined,
  MenuOutlined
} from '@ant-design/icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Dropdown, MenuProps, Tooltip } from 'antd';
import { Space } from 'antd/lib';
import { Button } from '../Button';
import './styles.less';
import { BUTTON_KEY } from '@/config';
import { useAppSelector } from '@/hooks';
import { AUTH_MANAGER, CLIEN_ROLES, USER_MENUS } from '@/store/config';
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
  onClone,
  anotherEvent,
  disabled,
  onCreate,
  titleCreate,
  menu
}: TableActionProps) => {
  let roles: any = [];
  const pathName = location?.pathname;
  const skip = isSkipAuth(pathName);
  let menuKey = '';
  if (!skip) {
    roles = useAppSelector((state) => state[AUTH_MANAGER][CLIEN_ROLES]);
    const userMenus: any = useAppSelector((state) => state[AUTH_MANAGER][USER_MENUS]);
    menuKey = findMenuKeyByPath(userMenus, location?.pathname);
  }

  // const permisionMenu = menu?.map((e: any) => ({
  //   ...e,
  //   disabled:
  //     e?.disabled ||
  //     (!skip &&
  //       !checkPermission(
  //         roles,
  //         Object.values(BUTTON_KEY).includes(e?.key ?? 'NO_KEY') ? menuKey.concat(e?.key) : e?.key
  //       ))
  // }));
  const permisionMenu = menu?.map((e: any) => ({
    ...e,
    disabled: e?.disabled
  }));

  return (
    <div className='flex justify-center'>
      <Space>
        {onCreate && (
          <Tooltip title={titleCreate}>
            <Button
              disabled={disabled?.create}
              onClick={onCreate}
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
            <Button disabled={disabled?.view} onClick={onViewDetail} icon={<FileAddOutlined />} />
          </Tooltip>
        )}
        {onClone && (
          <Tooltip title='Nhân bản'>
            <Button disabled={disabled?.clone} onClick={onClone} icon={<CopyOutlined />} />
          </Tooltip>
        )}
        {onEdit && (
          <Tooltip title='Cập nhật'>
            <Button disabled={disabled?.edit} onClick={onEdit} icon={<EditOutlined />} />
          </Tooltip>
        )}
        {onDownload && (
          <Tooltip title='Tải về'>
            <Button disabled={disabled?.download} onClick={onDownload} icon={<DownCircleOutlined />} />
          </Tooltip>
        )}
        {permisionMenu?.length && (
          <Dropdown
            menu={{ items: permisionMenu }}
            trigger={['click']}
            placement='bottomRight'
            arrow
            className='cursor-pointer leading-4'
          >
            {/* <Button icon={ */}
            <MenuOutlined />
            {/* }></Button> */}
          </Dropdown>
        )}
        {onDelete && (
          <Tooltip title='Xóa'>
            {/* <span className='pop-up-delete'>
              <Popconfirm title='Xác nhận xóa' description='Bạn có chắc muốn xoá?' onConfirm={onDelete}> */}
            <Button disabled={disabled?.delete} onClick={onDelete} icon={<DeleteOutlined />} />
            {/* </Popconfirm>
            </span> */}
          </Tooltip>
        )}
        {anotherEvent}
      </Space>
    </div>
  );
};
