import { useEffect, useState } from 'react';
export function useLoad<T>(load: () => Promise<T[]>) {
  const [data, setData] = useState<T[]>([]);
  const [status, setStatus] = useState('Loading…');
  useEffect(() => { load().then(d => { setData(d); setStatus(''); }, e => setStatus(e.message)); }, [load]);
  return { data, status };
}
