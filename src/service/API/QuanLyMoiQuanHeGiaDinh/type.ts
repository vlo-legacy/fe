import { StatusEnums } from '@/constants/enums';

export interface FamilyRelationship {
  id: string;
  name: string;
  code: string;
  description: string;
  status: StatusEnums;
}

export interface FamilyRelationshipParams extends Param.PageParams {
  keyword?: string;
  status?: StatusEnums;
}
