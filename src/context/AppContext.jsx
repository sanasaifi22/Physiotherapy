
import { createContext } from "react";
import { Doctor } from "../assets/assets";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {

  const value = {
    doctors: Doctor
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );

};

export default AppContextProvider;
