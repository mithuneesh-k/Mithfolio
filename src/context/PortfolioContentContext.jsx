'use client';

import { createContext, useContext } from 'react';

const PortfolioContentContext = createContext(null);

export const PortfolioContentProvider = ({ value, children }) => (
  <PortfolioContentContext.Provider value={value}>{children}</PortfolioContentContext.Provider>
);

export const usePortfolioContent = () => {
  const content = useContext(PortfolioContentContext);
  if (!content) throw new Error('Portfolio content is missing. Render this component inside PortfolioContentProvider.');
  return content;
};
