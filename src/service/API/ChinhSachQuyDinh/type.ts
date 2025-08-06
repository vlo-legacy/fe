import { PolicyStatusEnums, PolicyTypeEnums } from '@/constants/enums';

export interface Policy {
  id: string;
  version: string;
  name: string;
  contents: Content[];
  status?: PolicyStatusEnums;
  type: PolicyTypeEnums;
}

export interface Content {
  languageCode: string;
  content: string;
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
