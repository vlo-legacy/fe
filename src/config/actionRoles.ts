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
    '01.09_VIEW'
  ],
  [RoleEnums.Operator]: [
    '01.01_VIEW',
    '01.02_VIEW', '01.02.02_ADD', '01.02.02_EDIT', '01.02.02_DELETE',
    '01.02.01_VIEW', '01.02.01_ADD', '01.02.01_EDIT', '01.02.01_DELETE',
    '01.02.02_VIEW', '01.02.02_ADD', '01.02.02_EDIT', '01.02.02_DELETE',
    '01.02.03_VIEW', '01.02.03_ADD', '01.02.03_EDIT', '01.02.03_DELETE',
    '01.02.04_VIEW', '01.02.04_ADD', '01.02.04_EDIT', '01.02.04_DELETE',
    '01.02.05_VIEW', '01.02.05_ADD', '01.02.05_EDIT', '01.02.05_DELETE',
    '01.03_VIEW', '01.03_ADD', '01.03_EDIT', '01.03_DELETE',
    '01.03.01_VIEW', '01.03.01_ADD', '01.03.01_EDIT', '01.03.01_DELETE',
    '01.03.02_VIEW', '01.03.02_ADD', '01.03.02_EDIT', '01.03.02_DELETE',
    '01.05_VIEW', '01.05_ADD', '01.05_EDIT', '01.05_DELETE',
    '01.06_VIEW', '01.06_ADD', '01.06_EDIT', '01.06_DELETE',
    '01.06.01_VIEW', '01.06.01_ADD', '01.06.01_EDIT', '01.06.01_DELETE',
    '01.06.02_VIEW', '01.06.02_ADD', '01.06.02_EDIT', '01.06.02_DELETE',
    '01.07_VIEW', '01.07_ADD', '01.07_EDIT', '01.07_DELETE',
    '01.08_VIEW', '01.08_ADD', '01.08_EDIT', '01.08_DELETE',
    '01.09_VIEW', '01.09_ADD', '01.09_EDIT', '01.09_DELETE'
  ],
  [RoleEnums.Marketing]: [
    '01.01_VIEW',
    '01.07_VIEW', '01.07_ADD', '01.07_EDIT', '01.07_DELETE',
    '01.08_VIEW', '01.08_ADD', '01.08_EDIT', '01.08_DELETE',
  ]
};

export const getConfigActionByRole = (role: RoleEnums) => {
  return ROLE_ACTIONS[role as keyof typeof ROLE_ACTIONS] || [];
};
