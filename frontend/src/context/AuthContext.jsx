import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProfile, login, register } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("movie-auth");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user?.token && !user?.role) {
      getProfile()
        .then((profile) => {
          const nextUser = { ...user, ...profile };
          setUser(nextUser);
          localStorage.setItem("movie-auth", JSON.stringify(nextUser));
        })
        .catch(() => {
          localStorage.removeItem("movie-auth");
          setUser(null);
        });
    }
  }, []);

  const handleAuth = async (service, payload) => {
    setLoading(true);
    try {
      const data = await service(payload);
      setUser(data);
      localStorage.setItem("movie-auth", JSON.stringify(data));
      return data;
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      loginUser: (payload) => handleAuth(login, payload),
      registerUser: (payload) => handleAuth(register, payload),
      logout: () => {
        localStorage.removeItem("movie-auth");
        setUser(null);
      },
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
