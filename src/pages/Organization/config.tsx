export const actionCode: { [key: string]: string } = {
  CREATE: 'CREATE',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE'
};

export const isSave = (a: string) => {
  return a === actionCode.CREATE || a === actionCode.UPDATE;
};
