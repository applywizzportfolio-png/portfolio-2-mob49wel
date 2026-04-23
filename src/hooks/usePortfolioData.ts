import { useState, useEffect } from 'react';

export function usePortfolioData() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/portfolioData.json');
        if (response.ok) {
          const json = await response.json();
          setData(json);
        }
      } catch (err) {
        console.error('Error fetching dynamic data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
    window.addEventListener('portfolio-refresh', fetchData);
    return () => window.removeEventListener('portfolio-refresh', fetchData);
  }, []);

  return { data, loading };
}
