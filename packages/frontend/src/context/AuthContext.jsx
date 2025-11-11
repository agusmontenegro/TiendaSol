import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext(null);

// eslint-disable-next-line react/prop-types
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem("usuario");
    if (token && usuarioGuardado) setUser(JSON.parse(usuarioGuardado));

    setLoadingAuth(false);
  }, [token]);

  const login = (userData, newToken) => {
    setUser(userData);
    setToken(newToken);
    localStorage.setItem("token", newToken);
    localStorage.setItem("usuario", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  };

  const tieneRol = (rolesPermitidos) => {
    if (!user) return false;
    return rolesPermitidos.includes(user.tipo);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, logout, hasRole: tieneRol, loadingAuth }}>
      {!loadingAuth && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
