import { RoleEnums } from '@/constants/enums';

export const ROLE_ACTIONS = {
  [RoleEnums.Admin]: ['*'],
  [RoleEnums.Reader]: [
    '01.01_VIEW',
    '01.02_VIEW',
    '01.02.01_VIEW',
    '01.02.02_VIEW',
    '01.02.03_VIEW',
    '01.02.04_VIEW',
    '01.02.05_VIEW',
    '01.03_VIEW',
    '01.03.01_VIEW',
    '01.03.02_VIEW',
    '01.04_VIEW',
    '01.04.01_VIEW',
    '01.04.02_VIEW',
    '01.05_VIEW',
    '01.06_VIEW',
    '01.06.01_VIEW',
    '01.06.02_VIEW',
    '01.07_VIEW',
    '01.08_VIEW',
    '01.09_VIEW',
    '01.10_VIEW'
  ]
};

export const getConfigActionByRole = (role: RoleEnums) => {
  return ROLE_ACTIONS[role as keyof typeof ROLE_ACTIONS] || [];
};
