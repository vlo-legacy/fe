import { useCallback, useState } from 'react';

export const useAccountSettings = (initialBlockLevel: string = '', initialReason: string = '') => {
  const [blockLevel, setBlockLevel] = useState<string>(initialBlockLevel);
  const [reason, setReason] = useState<string>(initialReason);

  const updateBlockLevel = useCallback((level: string) => {
    setBlockLevel(level);
  }, []);

  const updateReason = useCallback((newReason: string) => {
    setReason(newReason);
  }, []);

  const resetSettings = useCallback(() => {
    setBlockLevel(initialBlockLevel);
    setReason(initialReason);
  }, [initialBlockLevel, initialReason]);

  return {
    blockLevel,
    reason,
    updateBlockLevel,
    updateReason,
    resetSettings
  };
};
