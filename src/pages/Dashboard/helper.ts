/**
 * Helper to get className and icon for status badge
 * @param type - status type
 * @returns { className: string, icon: string }
 */
export function getStatusBadgeProps(type?: 'success' | 'danger' | 'warning' | 'neutral') {
  switch (type) {
    case 'success':
      return {
        className: 'bg-green-100 text-green-700',
        icon: '↑ '
      };
    case 'danger':
      return {
        className: 'bg-red-100 text-red-700',
        icon: '↓ '
      };
    case 'warning':
      return {
        className: 'bg-yellow-100 text-yellow-700',
        icon: ''
      };
    default:
      return {
        className: 'bg-gray-100 text-gray-700',
        icon: ''
      };
  }
}
