import { TemplateTableItem } from './type';
import { TemplateResponse } from '@/service/API/TemplateThongBao/types';

export const mapTemplateToTableItem = (template: TemplateResponse): TemplateTableItem => ({
  ...template
});

export const defaultFormValues = {
  type: '',
  title: '',
  message: '',
  icon: '',
  clickAction: '',
  sound: '',
  badge: ''
};
