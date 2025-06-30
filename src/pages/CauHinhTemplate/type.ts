import { ActionEnums } from '@/constants/enums';
import { TemplateResponse } from '@/service/API/TemplateThongBao/types';

export type TemplateTableItem = TemplateResponse;

export interface TemplateFormValues {
  type: string;
  title: string;
  message: string;
  icon?: string;
  clickAction?: string;
  sound?: string;
  badge?: string;
}

export interface DialogTemplateMessageProps {
  visible: boolean;
  onClose: () => void;
  onOk: (values: TemplateFormValues) => void;
  action: ActionEnums;
  editData?: TemplateTableItem | null;
}
