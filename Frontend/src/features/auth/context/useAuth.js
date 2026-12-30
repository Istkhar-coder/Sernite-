import { useContext } from 'react';
import AuthContext from './authContext';

export default function useAuth() {
  const session = useContext(AuthContext);
  if (!session) throw new Error('useAuth must be used within AuthProvider');
  return session;
}
