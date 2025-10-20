import { StatusEnums } from '@/constants/enums';

export interface FamilyRelationship {
  id: string;
  name: string;
  description: string;
}

export interface FamilyRelationshipParams extends Param.PageParams {
  keyword?: string;
  status?: StatusEnums;
}
