import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const saved = sessionStorage.getItem("auth");
    return saved ? JSON.parse(saved) : { user: null, token: null };
  });
  
  useEffect(() => {
    sessionStorage.setItem("auth", JSON.stringify(auth));
  }, [auth]);

  const login = (username, password) => {
    const token = "Basic " + btoa(username + ":" + password);
    setAuth({ user: { username }, token });
  };

  const logout = () => setAuth({ user: null, token: null });

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
