import { Button } from '@/components/Atoms';
import { ActionEnums } from '@/constants/enums';

export const getTitleDialogByAction = (action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return 'Thêm mối quan hệ gia đình mới';
    case ActionEnums.Edit:
      return 'Cập nhật mối quan hệ gia đình';
    case ActionEnums.View:
      return 'Thông tin mối quan hệ gia đình';
    default:
      return '';
  }
};

export const footerDialog = (handleSubmit: () => void, close: () => void, action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return [
        <Button key='save' type='primary' onClick={() => handleSubmit()}>
          Thêm mối quan hệ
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
          Hủy
        </Button>
      ];
  }
};
