import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { granjaData as fallbackGranjaData } from '../data/granjaData';
import { fetchHybridGranjaData } from '../lib/granjaApi';

const GranjaContext = createContext({
  granjaData: fallbackGranjaData,
  configRow: null,
  itemsRows: [],
  loading: false,
  source: 'local',
  refreshGranjaData: async () => {},
});

export function GranjaProvider({ children }) {
  const [state, setState] = useState({
    granjaData: fallbackGranjaData,
    configRow: null,
    itemsRows: [],
    loading: true,
    source: 'local',
  });

  const refreshGranjaData = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true }));
    const result = await fetchHybridGranjaData();
    setState({
      granjaData: result.data,
      configRow: result.configRow,
      itemsRows: result.itemsRows,
      loading: false,
      source: result.source,
    });
    return result;
  }, []);

  useEffect(() => {
    let active = true;
    fetchHybridGranjaData().then((result) => {
      if (!active) return;
      setState({
        granjaData: result.data,
        configRow: result.configRow,
        itemsRows: result.itemsRows,
        loading: false,
        source: result.source,
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      refreshGranjaData,
    }),
    [state, refreshGranjaData]
  );

  return <GranjaContext.Provider value={value}>{children}</GranjaContext.Provider>;
}

export function useGranja() {
  return useContext(GranjaContext);
}
