// src/context/AppContext.js
import { createContext, useState } from 'react';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [selectedDishes, setSelectedDishes] = useState([]);

  return (
    <AppContext.Provider value={{ selectedDishes, setSelectedDishes }}>
      {children}
    </AppContext.Provider>
  );
}