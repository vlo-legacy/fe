import { useState } from 'react';
import { useAppDispatch } from './useAppDispatch';
import { useAsyncEffect } from './useAsyncEffect';
import { StaticConfig } from '@/service/API/category/types';
import { store } from '@/store';
import { getStaticConfig } from '@/store/slices/staticConfig/services';

export interface BaseDanhMucConfig extends Partial<StaticConfig> {}

export function useStaticConfig(configArr: any) {
  const [isFetched, setIsFetched] = useState(false);
  const dispatch = useAppDispatch();
  useAsyncEffect(async () => {
    try {
      await fetchStaticConfig();
    } catch (_) {
      //
    } finally {
      setIsFetched(true);
    }
  }, []);

  async function fetchStaticConfig() {
    for (const config of configArr) {
      switch (config) {
        default:
          await dispatch(getStaticConfig(config));
          break;
      }
    }
  }

  if (!isFetched) return configArr.map((_item: any) => []);

  const state: any = store.getState().staticConfigManager;

  return configArr.map((item: string | number) => (state[item]?.data as BaseDanhMucConfig[]) || []);
}
