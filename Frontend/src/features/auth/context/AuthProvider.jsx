import { useEffect, useState } from 'react';
import AuthContext from './authContext';
import {
  getCurrentUser,
  loginAdmin,
  loginUser,
  logout,
  registerUser,
} from '../services/authApi';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sessionError, setSessionError] = useState('');

  useEffect(() => {
    let active = true;

    getCurrentUser()
      .then(({ user: currentUser }) => {
        if (active) setUser(currentUser);
      })
      .catch((error) => {
        if (!active) return;
        if (error.status !== 401) setSessionError(error.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function signIn(role, credentials) {
    const result = role === 'admin'
      ? await loginAdmin(credentials)
      : await loginUser(credentials);
    setUser(result.user);
    setSessionError('');
    return result.user;
  }

  async function signUp(details) {
    const result = await registerUser(details);
    setUser(result.user);
    setSessionError('');
    return result.user;
  }

  async function signOut() {
    await logout();
    setUser(null);
    setSessionError('');
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, sessionError, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
