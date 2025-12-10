'use client'
import { useEffect } from 'react';
import useContentStore from '@/app/stores/contentStore';

export function DataLoader() {
  const loadAll = useContentStore((state) => state.loadAll);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  return null;
}
