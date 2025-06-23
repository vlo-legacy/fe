import { PolicyStatusEnums, PolicyTypeEnums } from '@/constants/enums';

export interface Policy {
  id: string;
  version: string;
  name: string;
  content: string;
  status: PolicyStatusEnums;
  type: PolicyTypeEnums;
}

export interface SearchPolicyParams extends Param.PageParams {
  keySearch?: string;
  version?: string;
  status?: PolicyStatusEnums;
  type?: PolicyTypeEnums;
}

export interface ChangeStatusPolicyParams {
  status: Omit<PolicyStatusEnums, 'DELETED'>;
}
