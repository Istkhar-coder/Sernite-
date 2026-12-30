import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../context/useAuth';

export default function SignOutButton() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  async function handleSignOut() {
    setError('');
    try {
      await signOut();
      navigate('/login', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <div className="workspace-signout">
      <button onClick={handleSignOut} type="button">Sign out</button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
