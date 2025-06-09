export interface Policy {
  id: string;
  version: string;
  policyName: string;
  content: string;
  satus: string;
}

export interface SearchPolicyParams extends Param.PageParams {
  keySearch?: string;
  version?: string;
  startDate?: string;
  endDate?: string;
}
