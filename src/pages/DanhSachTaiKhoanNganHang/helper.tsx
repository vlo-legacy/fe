import { Button } from '@/components/Atoms';
import { ActionEnums } from '@/constants/enums';

export const getClassificationText = (classification: string) => {
  switch (classification) {
    case '0':
      return 'Bình thường';
    case '1':
      return 'Spam';
    case '2':
      return 'Lừa đảo';
    case '3':
      return 'Đáng ngờ';
    default:
      return 'Không xác định';
  }
};

export const getClassificationColor = (classification: string) => {
  switch (classification) {
    case '0':
      return 'green';
    case '1':
      return 'red';
    case '2':
      return 'orange';
    case '3':
      return 'purple';
    default:
      return 'default';
  }
};

export const footerDialog = (handleSubmit: () => void, handleClose: () => void, action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return [
        <Button key='save' type='primary' onClick={() => handleSubmit()}>
          Thêm tài khoản ngân hàng
        </Button>,
        <Button key='close' type='default' onClick={() => handleClose()}>
          Hủy
        </Button>
      ];
    case ActionEnums.View:
      return [
        <Button key='close' type='default' onClick={() => handleClose()}>
          Hủy
        </Button>
      ];
    default:
      return [];
  }
};

export const getTitleDialogByAction = (action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return 'Thêm tài khoản ngân hàng';
    case ActionEnums.View:
      return 'Thông tin tài khoản ngân hàng';
    default:
      return '';
  }
};
