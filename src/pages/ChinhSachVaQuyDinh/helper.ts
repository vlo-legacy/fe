import { ActionEnums } from '@/constants/enums';

export const getTitleDrawer = (action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return 'Thêm chính sách và quy định';
    case ActionEnums.Edit:
      return 'Cập nhật chính sách và quy định';
    case ActionEnums.View:
      return 'Chi tiết chính sách và quy định';
    default:
      return '';
  }
};

export const getFooterDrawer = (action: ActionEnums) => {
  switch (action) {
    case ActionEnums.Add:
      return 'Thêm chính sách';
    case ActionEnums.Edit:
      return 'Cập nhật chính sách';
  }
};
