import { createContext, useContext, useMemo, useState } from "react";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [toast, setToast] = useState(null);
  const [checkout, setCheckout] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    window.clearTimeout(window.__movieMintToast);
    window.__movieMintToast = window.setTimeout(() => setToast(null), 3000);
  };

  const value = useMemo(
    () => ({
      toast,
      showToast,
      checkout,
      setCheckout,
    }),
    [toast, checkout]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
