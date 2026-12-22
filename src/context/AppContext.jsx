
import { createContext, useEffect, useState } from "react";
import { Doctor } from "./assets/assets.js";

export const AppContext = createContext();

const defaultUserData = {
  name: "Sana Saifi",
  email: "sanasaifi14@gmail.com",
  phone: "+91 8800364561",
  address: {
    line1: "57th Cross, Richward",
    line2: "Dundahera Ghaziabad",
  },
  gender: "Female",
  dob: "2005-09-20",
};

const AppContextProvider = ({ children }) => {
  const [userData, setUserData] = useState(() => {
    try {
      const savedData = localStorage.getItem("userData");

      if (savedData) {
        const parsedData = JSON.parse(savedData);

        return {
          ...defaultUserData,
          ...parsedData,
          address: {
            ...defaultUserData.address,
            ...parsedData.address,
          },
        };
      }

      return defaultUserData;
    } catch (error) {
      console.error("Error loading user data:", error);
      return defaultUserData;
    }
  });

  useEffect(() => {
    localStorage.setItem("userData", JSON.stringify(userData));
  }, [userData]);

  const value = {
    doctors: Doctor,
    userData,
    setUserData,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
