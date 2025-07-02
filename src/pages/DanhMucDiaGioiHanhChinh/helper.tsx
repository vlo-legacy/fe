import { Button } from '@/components/Atoms';
import { ActionAdministrativeUnitEnums, ActionEnums } from '@/constants/enums';
import { QuanLyDiaGioiHanhChinhApi } from '@/service/API';

export const footerDialog = (handleSubmit: () => void, handleClose: () => void, action: ActionEnums) => {
  return [
    <Button key='save' type='primary' onClick={() => handleSubmit()}>
      {action === ActionEnums.Edit ? 'Cập nhật' : 'Thêm'} địa giới
    </Button>,
    <Button key='close' type='default' onClick={() => handleClose()} danger>
      Hủy
    </Button>
  ];
};

export const checkIsWard = (
  data: QuanLyDiaGioiHanhChinhApi.ProvinceRes | QuanLyDiaGioiHanhChinhApi.WardRes
): data is QuanLyDiaGioiHanhChinhApi.WardRes => {
  return 'provinceCode' in data;
};

export const getActionAdministrativeUnit = (action: ActionEnums, levelType: number) => {
  if (action === ActionEnums.Add) {
    return levelType === 1 ? ActionAdministrativeUnitEnums.AddProvince : ActionAdministrativeUnitEnums.AddWard;
  } else if (action === ActionEnums.Edit) {
    return levelType === 1 ? ActionAdministrativeUnitEnums.UpdateProvince : ActionAdministrativeUnitEnums.UpdateWard;
  }
};
