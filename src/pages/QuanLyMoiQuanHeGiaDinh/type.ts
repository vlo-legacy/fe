import { ActionEnums } from '@/constants/enums';
import { QuanLyMoiQuanHeGiaDinhApi } from '@/service/API';

export interface FamilyRelationshipDialogProps {
  open: boolean;
  close: () => void;
  data?: QuanLyMoiQuanHeGiaDinhApi.FamilyRelationship;
  onSuccess: (message: string) => void;
  action: ActionEnums;
}
