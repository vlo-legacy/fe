import { useCallback, useEffect, useState } from 'react';
import { uniq } from 'lodash';
import { PAGE_SIZE } from '@/utilities/pagination';

interface UsePaginationOptions<T> {
  fetchPageAsync: (params: any) => Promise<{ data: T[]; nextToken: string | null }>;
}

export const useKratosPagination = <T = any>({ fetchPageAsync }: UsePaginationOptions<T>) => {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentToken, setCurrentToken] = useState<string | null>(null);
  const [nextToken, setNextToken] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  const fetchPage = useCallback(
    async (params: any) => {
      const newParams = {
        page_size: PAGE_SIZE,
        ...params
      };

      setLoading(true);

      try {
        const res = await fetchPageAsync(newParams);
        setData(res.data);
        setNextToken(res.nextToken || null);
        setCurrentToken(newParams.page_token || null);
      } catch (err) {
        //
      } finally {
        setLoading(false);
      }
    },
    [fetchPageAsync]
  );

  useEffect(() => {
    if (currentToken && currentToken !== nextToken) {
      setHistory((prev) => uniq([...prev, currentToken]));
    }
  }, [currentToken, nextToken]);

  const goNext = useCallback(() => {
    if (nextToken) {
      fetchPage({ page_token: nextToken });
    }
  }, [nextToken, fetchPage]);

  const goPrev = useCallback(() => {
    const previousToken = history.slice(0, -1);
    fetchPage({ page_token: previousToken.at(-1) || null });
    setHistory(previousToken);
  }, [history, fetchPage]);

  const reset = useCallback(() => {
    setData([]);
    setCurrentToken(null);
    setNextToken(null);
    setHistory([]);
  }, [fetchPage]);

  return {
    data,
    loading,
    goNext,
    goPrev,
    reset,
    hasNext: !!nextToken,
    hasPrev: history.length > 0,
    fetchPage
  };
};
