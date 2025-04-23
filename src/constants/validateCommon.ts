import { Rule } from 'antd/es/form';

export const validateCoordinates = (value: string, name: string) => {
  if (!value) {
    return Promise.resolve();
  } else {
    try {
      const coordinates = JSON.parse(value);
      // Kiểm tra xem mảng có đúng định dạng tọa độ (mảng chứa các mảng 2 giá trị)
      if (!Array.isArray(coordinates) || coordinates.length === 0) {
        return Promise.reject(new Error(`${name} không hợp lệ`));
      }
      // Kiểm tra từng cặp tọa độ
      for (let i = 0; i < coordinates.length; i++) {
        const coord = coordinates[i];
        // Kiểm tra xem mỗi phần tử có phải là mảng 2 phần tử và mỗi phần tử là số không
        if (
          !Array.isArray(coord) ||
          coord.length !== 2 ||
          typeof coord[0] !== 'number' ||
          typeof coord[1] !== 'number'
        ) {
          return Promise.reject(new Error(`${name} không hợp lệ`));
        }
        // Làm tròn vĩ độ và kinh độ đến 5 chữ số sau dấu chấm
        coord[0] = parseFloat(coord[0].toFixed(5));
        coord[1] = parseFloat(coord[1].toFixed(5));
      }
      // Kiểm tra lại giá trị sau khi làm tròn
      const formattedValue = JSON.stringify(coordinates);
      return Promise.resolve(formattedValue);
    } catch (error) {
      return Promise.reject(new Error(`${name} không hợp lệ`));
    }
  }
};

// Validator tùy chỉnh để kiểm tra số thập phân
export const validateDecimal = (value: number, name: string, min: number) => {
  const valueStr = value.toString();
  const regex = /^(?:\d{1,14}|\d{1,9}(\.\d{1,2})?)$/; // Số nguyên max 14 số, số thập phân 9 trước dấu chấm. 2 sau dấu chấm
  if (value < min) {
    return Promise.reject(new Error(`Giá trị ${name} phải lớn hơn hoặc bằng ${min}`));
  }
  if (value > 99999999999999) {
    return Promise.reject(new Error(`${name} phải nhỏ hơn 99999999999999`));
  }
  if (valueStr.indexOf('.') != -1) {
    if (!regex.test(valueStr)) {
      return Promise.reject(new Error(`${name} phải là số thập phân hợp lệ `));
    }
  }
  return Promise.resolve();
};

// Validator min max
export const validateMinMax = (value: number, name: string, min: number | null, max?: number | null) => {
  if (min !== null && value < min) {
    return Promise.reject(new Error(`Giá trị ${name} phải lớn hơn hoặc bằng ${min}`));
  }
  if (max !== null && max !== undefined && value > max) {
    return Promise.reject(new Error(` Giá trị ${name} phải nhỏ hơn hoặc bằng ${max}`));
  }
  return Promise.resolve();
};

export const validateDistanceToKm0 = (distanceKm0: number, length: number) => {
  return (_: any, value: any) => {
    if (!distanceKm0 || !length) {
      return Promise.reject(new Error('Vui lòng chọn đoạn mắt cắt trước'));
    }
    const minDistance = distanceKm0;
    const maxDistance = distanceKm0 + length;
    if (value < minDistance || value > maxDistance) {
      return Promise.reject(new Error(`Khoảng cách phải nằm trong khoảng ${minDistance}m đến ${maxDistance}m`));
    }
    return Promise.resolve();
  };
};

export const ruleDecimalNumber: Rule = {
  validator: (_, value) => {
    if (!value) return Promise.resolve();
    if (!/^(?:\d{1,14}|\d{1,9}(\.\d{1,2})?)$/.test(value)) {
      return Promise.reject(new Error('Vui lòng nhập số hoặc thập phân hợp lệ'));
    }
    const numValue = parseFloat(value);
    if (numValue >= 99999999999999) {
      return Promise.reject(new Error('Giá trị phải nhỏ hơn 99,999,999,999,999'));
    }
    return Promise.resolve();
  }
};

export const validateBigger = (name: string, min: number) => {
  return (_: any, value: any) => {
    if (!value) return Promise.resolve();
    const numValue = parseFloat(value);
    if (min !== null && numValue <= min) {
      return Promise.reject(new Error(`${name} phải lớn hơn ${min}`));
    }
    return Promise.resolve();
  };
};

export const ruleInteger: Rule = {
  validator: (_, value) => {
    if (!value) return Promise.resolve();
    if (!/^[0-9]\d*$/.test(value)) {
      return Promise.reject(new Error('Nhập số nguyên dương'));
    }
    return Promise.resolve();
  }
};

export const ruleVnd: Rule = {
  validator: (_, value) => {
    if (!value && value != 0) return Promise.resolve();
    const numValue = parseInt(value, 15);
    if (!/^\d+$/.test(value) || numValue >= 99999999999999) {
      return Promise.reject('Nhập số nguyên nhỏ hơn 99,999,999,999,999');
    }
    return Promise.resolve();
  }
};

export const rulesCoordinatesPoint = {
  validator(_: any, value: any) {
    if (!value) {
      return Promise.resolve();
    }

    const regex = /^\[\[(-?\d+(\.\d+)?),(-?\d+(\.\d+)?)\]\]$/;
    if (!regex.test(value)) {
      return Promise.reject('Tọa độ không hợp lệ (ví dụ: [[18.16765,20.67001]])');
    }
    const coordinates = JSON.parse(value);
    const [x, y] = coordinates;

    if (!Array.isArray(coordinates) || coordinates.length !== 1) {
      return Promise.reject('Tọa độ không hợp lệ (ví dụ: [[18.16765,20.67001]])');
    }

    if (x < -180 || x > 180) {
      return Promise.reject('Kinh độ phải trong khoảng -180 đến 180');
    }

    if (y < -90 || y > 90) {
      return Promise.reject('Vĩ độ phải trong khoảng -90 đến 90');
    }

    return Promise.resolve();
  }
};

export const rulesCoordinatesLineString = {
  validator(_: any, value: any) {
    if (!value) {
      return Promise.resolve();
    }

    const regex = /^\[\[(\-?\d+(\.\d+)?),(-?\d+(\.\d+)?)\](,\[(-?\d+(\.\d+)?),(-?\d+(\.\d+)?)\])*\]$/;
    if (!regex.test(value)) {
      return Promise.reject('Tọa độ không hợp lệ (ví dụ: [[18.16765,20.67001],[30.16765,35.67001]])');
    }
    const coordinates = JSON.parse(value);

    if (!Array.isArray(coordinates) || coordinates.length < 2) {
      return Promise.reject('Tọa độ không hợp lệ (ví dụ: [[18.16765,20.67001],[30.16765,35.67001]])');
    }
    for (let i = 0; i < coordinates.length; i++) {
      const [x, y] = coordinates[i];
      if (x < -180 || x > 180) {
        return Promise.reject('Kinh độ phải trong khoảng -180 đến 180');
      }

      if (y < -90 || y > 90) {
        return Promise.reject('Vĩ độ phải trong khoảng -90 đến 90');
      }
    }

    return Promise.resolve();
  }
};

export const rulesCoordinatesPolygon = {
  validator(_: any, value: any) {
    if (!value) {
      return Promise.resolve();
    }

    const regex = /^\[\[(\-?\d+(\.\d+)?),(-?\d+(\.\d+)?)\](,\[(-?\d+(\.\d+)?),(-?\d+(\.\d+)?)\])*\]$/;
    if (!regex.test(value)) {
      return Promise.reject(
        'Tọa độ không hợp lệ (ví dụ: [[18.16765,20.67001],[20.16765,25.67001],[25.16765,32.67001],[18.16765,20.67001]])'
      );
    }
    const coordinates = JSON.parse(value);
    if (!Array.isArray(coordinates) || coordinates.length < 4) {
      return Promise.reject(
        'Tọa độ không hợp lệ (ví dụ: [[18.16765,20.67001],[20.16765,25.67001],[25.16765,32.67001],[18.16765,20.67001]])'
      );
    }

    for (let i = 0; i < coordinates.length; i++) {
      const [x, y] = coordinates[i];
      if (x < -180 || x > 180) {
        return Promise.reject('Kinh độ phải trong khoảng -180 đến 180');
      }

      if (y < -90 || y > 90) {
        return Promise.reject('Vĩ độ phải trong khoảng -90 đến 90');
      }
    }

    const first = coordinates[0];
    const last = coordinates[coordinates.length - 1];
    if (first[0] !== last[0] || first[1] !== last[1]) {
      return Promise.reject('Tọa độ điểm đầu và điểm cuối phải giống nhau');
    }
    return Promise.resolve();
  }
};
