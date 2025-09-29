import { LatLng } from 'leaflet';

export const findFirstMenu = (menu: any[]) => {
  for (const item of menu) {
    if (item.component) {
      return item;
    }
    if (item.children) {
      const found: any = findFirstMenu(item.children);
      if (found) return found;
    }
  }
  return null;
};

export const checkPermission = (clientRoles: string | any[], buttonRole: any) => {
  const arr = Array.isArray(clientRoles) ? clientRoles : [];
  return arr?.includes(buttonRole);
};

export const findMenuKeyByPath = (menus: any, path: string) => {
  return menus?.find((e: any) => e?.url === path)?.name;
};

export const findMenuKey = (menu: any, path: string) => {
  return findMenuKeyRecursive(menu, path);
};

const findMenuKeyRecursive = (menus: any, path: string) => {
  if (!menus) return undefined;
  const find = menus?.find((e: any) => e?.url === path);
  if (find && find?.name?.length > 0) {
    return find.name;
  }

  for (const e of menus) {
    const result: any = findMenuKeyRecursive(e?.children, path);
    if (result) return result;
  }

  return undefined;
};

export const isSkipAuth = (path: string) => {
  return ['/', '/logout', '/login'].includes(path);
};

export const convertLatLngArray = (coordinates: LatLng[]): [number, number][] => {
  const uniqueCoord = new Map<string, [number, number]>();

  coordinates.forEach((coord) => {
    const key = `${coord.lat},${coord.lng}`;
    if (!uniqueCoord.has(key)) {
      uniqueCoord.set(key, [coord.lat, coord.lng]);
    }
  });

  return Array.from(uniqueCoord.values());
};

export const toKebabCase = (str: string) => {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
};

export const upperFirstly = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const getNameCTPT = (nameType: string, km0: any) => {
  return upperFirstly(nameType) + ' - Km' + km0;
};

export const handleAfterDelete = async (
  totalRecordInPage: number | undefined,
  fetchData: (query: any) => Promise<void>,
  query: any,
  setQuery: any
) => {
  if (totalRecordInPage === 1 && query?.page !== 0) {
    setQuery({
      ...query,
      page: query?.page - 1
    });
    await fetchData({
      ...query,
      page: query?.page - 1
    });
  } else {
    await fetchData(query);
  }
};

export function parseEnvExpression(key: string): number {
  const raw = import.meta.env[key];
  if (!raw) throw new Error(`Env variable ${key} is missing`);

  try {
    // Sử dụng Function constructor để tính toán, an toàn hơn eval một chút
    // vì nó chỉ chạy trong scope riêng, không access biến bên ngoài
    const result = Function(`"use strict"; return (${raw})`)();
    if (typeof result !== 'number' || Number.isNaN(result)) {
      throw new Error(`Env variable ${key} is not a valid numeric expression`);
    }
    return result;
  } catch (err) {
    throw new Error(`Failed to parse ${key}: ${err}`);
  }
}
