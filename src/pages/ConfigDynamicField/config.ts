export const convertToCamelCase = (text: string) => {
  if (!text) return '';
  const cleanedText = text
    .trim()
    .normalize('NFKD') // Loại bỏ dấu (nếu có)
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .split(/\s+/)
    .map((word, index) => {
      if (index === 0) {
        return word;
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join('');
  return cleanedText;
};
