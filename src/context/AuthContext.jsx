import { createContext, useContext, useState, useCallback } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9090';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authHeader, setAuthHeader] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authError, setAuthError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleRegister = useCallback(async (e) => {
    e.preventDefault();
    setAuthError('');
    setSuccessMessage('');
    try {
      const response = await fetch(`${API_URL}/api/users/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (response.ok) {
        setSuccessMessage('Registration successful! You can now log in.');
        setIsRegistering(false);
        setPassword('');
      } else {
        setAuthError('Registration failed. Username might be taken.');
      }
    } catch {
      setAuthError('Backend server unreachable. Make sure Spring Boot is running.');
    }
  }, [username, password]);

  const handleLogin = useCallback(async (e) => {
    e.preventDefault();
    setAuthError('');
    setSuccessMessage('');
    const encodedCredentials = btoa(`${username}:${password}`);
    const basicAuthString = `Basic ${encodedCredentials}`;
    try {
      const response = await fetch(`${API_URL}/api/transactions`, {
        method: 'GET',
        headers: { Authorization: basicAuthString },
      });
      if (response.ok) {
        setAuthHeader(basicAuthString);
        setIsLoggedIn(true);
      } else if (response.status === 401) {
        setAuthError('Invalid username or password.');
      } else {
        setAuthError('Server error occurred.');
      }
    } catch {
      setAuthError('Backend server unreachable. Make sure Spring Boot is running.');
    }
  }, [username, password]);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setAuthHeader('');
    setUsername('');
    setPassword('');
  }, []);

  return (
    <AuthContext.Provider
      value={{
        username, setUsername,
        password, setPassword,
        authHeader, setAuthHeader,
        isLoggedIn, setIsLoggedIn,
        authError, setAuthError,
        successMessage, setSuccessMessage,
        isRegistering, setIsRegistering,
        handleRegister, handleLogin, logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}