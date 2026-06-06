import { useState, useEffect } from 'react';

export const useApi = (simulatedData) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(simulatedData);
      setLoading(false);
    }, 800); // Simulate network latency
    return () => clearTimeout(timer);
  }, [simulatedData]);

  return { data, loading };
};