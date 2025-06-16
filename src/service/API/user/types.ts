import { Login } from '..';

export interface AuthModel {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  firstLogin: Date;
  user_info: string;
}

export interface UserInfo {
  detail: Login.KratosIdentity;
}

export interface ChuKy {
  account: string;
  signImg: string;
  signImgName: string;
}

export interface AccountDetailOrgTop {
  id?: string;
  username: string;
  accountName: string;
  organizationCode?: string;
  organizationName?: string;
  type?: string; //TODO: update enum
}

export interface UserAction {
  action: string;
  name: string;
}

export interface UserConfig {
  actions?: UserAction[];
  permissions?: string[];
  listMenuUrl?: string[];
  menuHeader: UserMenuItem[];
  menuSidebar: UserMenuItem[];
}

export interface UserMenuItem {
  id?: string;
  name?: string;
  code?: string;
  typeMenu?: number;
  url?: string;
  iconCls?: string;
  component?: string;
  parentCode?: string;
}

export interface UserMenuTreeItem extends Omit<UserMenuItem, 'parentCode'> {
  selectable: boolean;
  leaf: boolean;
  children: UserMenuTreeItem[];
}

export interface UserBasic {
  id: string;
  name: string;
  account: string;
  organization: string;
  organizationName: string;
  position: string;
  positionName: string;
  military?: string;
  militaryName?: string;
  status: string;
  statusName: string;
  policeNumber?: string;
  phone?: string;
}

export interface LanhDao extends Omit<UserBasic, 'name' | 'account' | 'id' | 'military' | 'position'> {
  accountId: string;
  accountName: string;
  username: string;
  militaryCode: string;
  positionCode: string;
}

export interface ParamsSearchLanhDao {
  position?: string;
  org?: string;
}

export interface PasswordRule {
  key: string;
  text: string;
  description?: string;
  filter?: string;
}

export interface ChangePasswordParams {
  oldPassword: string;
  newPassword: string;
  newPasswordAgain: string;
}

export interface Role extends Model.BasicInfo {
  id: string;
  code: string;
  name: string;
  description: string;
}

export interface ParamsGetDanhSachTaiKhoanNguoiDung extends Partial<UserBasic> {
  keySearch?: string;
  organization?: string;
  organizationRank?: string;
  account?: string;
  name?: string;
  position?: string;
}

export interface GetDanhSachTaiKhoanProps {
  type?: FetchUsersStrategyEnums;
  size?: number;
  org?: string;
}

export interface PhanMemTruyCap {
  code: string;
  logo: string;
  name: string;
  order?: string;
  parentCode?: string;
  url?: string;
}
