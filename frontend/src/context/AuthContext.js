import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 1,
    nombre: 'Juan Pérez',
    correo: 'cliente@ejemplo.com',
    direccion: 'Av. Ejemplo 123',
    telefono: '+51 987 654 321',
    departamento: 'Lima',
    provincia: 'Lima', 
    distrito: 'Miraflores',
    referencia: ''
  });

  const logout = () => {
    // No hace nada ahora, pero mantengo la función por si acaso
    console.log('Logout disabled');
  };

  const updateUser = (userData) => {
    setUser(prev => ({ ...prev, ...userData }));
  };

  const value = {
    user,
    logout,
    updateUser,
    loading: false
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};