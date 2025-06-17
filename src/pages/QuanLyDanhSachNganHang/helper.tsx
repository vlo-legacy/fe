import { Button } from '@/components/Atoms';
import { ActionEnums } from '@/constants/enums';

export const getTitleDialogByAction = (action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return 'Thêm ngân hàng mới';
    case ActionEnums.Edit:
      return 'Cập nhật ngân hàng';
    case ActionEnums.View:
      return 'Thông tin ngân hàng';
    default:
      return '';
  }
};

export const footerDialog = (handleSubmit: () => void, close: () => void, action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return [
        <Button key='save' type='primary' onClick={() => handleSubmit()}>
          Thêm ngân hàng
        </Button>,
        <Button key='close' type='default' onClick={() => close()}>
          Hủy
        </Button>
      ];
    case ActionEnums.Edit:
      return [
        <Button key='save' type='primary' onClick={() => handleSubmit()}>
          Cập nhật
        </Button>,
        <Button key='close' type='default' onClick={() => close()}>
          Hủy
        </Button>
      ];
    case ActionEnums.View:
      return [
        <Button key='close' type='default' onClick={() => close()}>
          Đóng
        </Button>
      ];
  }
};
