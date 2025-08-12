import { parseEnvExpression } from '@/utilities/common';

export const CACHE_CONFIG = {
  TTL: parseEnvExpression('VITE_DEFAULT_TTL'),
  MAX_CACHE_SIZE: parseEnvExpression('VITE_MAX_CACHE_SIZE'),
  CLEANUP_INTERVAL: parseEnvExpression('VITE_CLEANUP_INTERVAL')
};
