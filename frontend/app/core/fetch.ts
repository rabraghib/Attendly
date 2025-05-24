import { useEffect, useRef, useState, useCallback } from 'react';
import api from './api';
import { AxiosError } from 'axios';
import { useLocation } from 'react-router';

type APIGetState<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
};

export function useAPIGet<T>(url: string): APIGetState<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const location = useLocation();
  useEffect(() => {
    fetchData();
  }, [location.key]);

  const fetchData = useCallback(async () => {
    if (abortRef.current) {
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const res = await api.get<T>(url, { signal: controller.signal });
      setData(res.data);
    } catch (err) {
      if (err instanceof AxiosError && err.name === 'AbortError') return;
      if (err instanceof Error) {
        setError(err);
      } else {
        setError(new Error('An unknown error occurred'));
      }
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
    return () => abortRef.current?.abort();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
