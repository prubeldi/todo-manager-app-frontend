import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, checkBackendConnection } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [backendConnected, setBackendConnected] = useState(false);
  const [connectionError, setConnectionError] = useState('');

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    console.log('🔍 Inicializando autenticación...');
    
    // Verificar conexión con backend
    const connection = await checkBackendConnection();
    console.log('🔍 Resultado conexión backend:', connection);
    
    setBackendConnected(connection.connected);
    setConnectionError(connection.error || '');

    if (connection.connected) {
      await checkAuth();
    } else {
      setLoading(false);
    }
  };

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    console.log('🔍 Token encontrado:', !!token);
    
    if (token) {
      try {
        const response = await authAPI.getProfile();
        console.log('🔍 Perfil cargado:', response.data.user);
        setUser(response.data.user);
      } catch (error) {
        console.error('❌ Error verificando autenticación:', error);
        localStorage.removeItem('token');
      }
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    console.log('🔍 Intentando login para:', email);
    try {
      const response = await authAPI.login({ email, password });
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      setUser(user);
      console.log('✅ Login exitoso');
      
      return response.data;
    } catch (error) {
      console.error('❌ Error en login:', error);
      const errorMessage = error.response?.data?.error || 
                          error.message || 
                          'Error de conexión con el servidor';
      throw errorMessage;
    }
  };

  const register = async (userData) => {
    console.log('🔍 Intentando registro para:', userData.email);
    try {
      const response = await authAPI.register(userData);
      const { token, user } = response.data;
      
      localStorage.setItem('token', token);
      setUser(user);
      console.log('✅ Registro exitoso');
      
      return response.data;
    } catch (error) {
      console.error('❌ Error en registro:', error);
      const errorMessage = error.response?.data?.error || 
                          error.message || 
                          'Error de conexión con el servidor';
      throw errorMessage;
    }
  };

  const logout = () => {
    console.log('🔍 Cerrando sesión');
    localStorage.removeItem('token');
    setUser(null);
  };

  const value = {
    user,
    loading,
    backendConnected,
    connectionError,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};