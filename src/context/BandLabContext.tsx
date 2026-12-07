import { createContext, useContext, type ReactNode } from 'react';
import { STATIC_CATALOG, type BandLabCatalogData } from '../data/artist';

interface BandLabContextValue {
  catalog: BandLabCatalogData;
}

const BandLabContext = createContext<BandLabContextValue | null>(null);

export function BandLabProvider({ children }: { children: ReactNode }) {
  return (
    <BandLabContext.Provider value={{ catalog: STATIC_CATALOG }}>
      {children}
    </BandLabContext.Provider>
  );
}

export function useBandLabCatalog() {
  const ctx = useContext(BandLabContext);
  if (!ctx) {
    throw new Error('useBandLabCatalog must be used inside BandLabProvider');
  }
  return ctx;
}
