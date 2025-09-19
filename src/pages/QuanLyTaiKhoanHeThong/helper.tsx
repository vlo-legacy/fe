import { Button } from '@/components/Atoms';
import { ActionEnums } from '@/constants/enums';

export const getTitleDialogByAction = (action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return 'Thêm tài khoản hệ thống';
    case ActionEnums.Edit:
      return 'Cập nhật tài khoản hệ thống';
    case ActionEnums.View:
      return 'Thông tin tài khoản hệ thống';
    default:
      return '';
  }
};

export const footerDialog = (handleSubmit: () => void, close: () => void, action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return [
        <Button key='save' type='primary' onClick={() => handleSubmit()}>
          Thêm tài khoản hệ thống
        </Button>,
        <Button key='close' type='default' onClick={() => close()}>
          Hủy
        </Button>
      ];
    case ActionEnums.Edit:
      return [
        <Button key='save' type='primary' onClick={() => handleSubmit()}>
          Cập nhật tài khoản hệ thống
        </Button>,
        <Button key='close' type='default' onClick={() => close()}>
          Hủy
        </Button>
      ];
    case ActionEnums.View:
      return [
        <Button key='close' type='default' onClick={() => close()}>
          Hủy
        </Button>
      ];
  }
};
