import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthFeedback from '../components/AuthFeedback';
import AuthFrame from '../components/AuthFrame';
import PasswordInput from '../components/PasswordInput';
import useAuth from '../context/useAuth';

export default function LoginPage({ role = 'user' }) {
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedbackType, setFeedbackType] = useState('error');
  const { signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = role === 'admin';

  async function submit(event) {
    event.preventDefault();
    setFeedback('');
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);

    try {
      await signIn(role, {
        email: formData.get('email'),
        password: formData.get('password'),
      });

      const requestedPath = location.state?.from;
      const isAdminPath = requestedPath === '/admin' || requestedPath?.startsWith('/admin/');
      const isAllowedPath = typeof requestedPath === 'string'
        && requestedPath.startsWith('/')
        && !requestedPath.startsWith('//')
        && (isAdmin ? isAdminPath : !isAdminPath);
      navigate(isAllowedPath ? requestedPath : isAdmin ? '/admin' : '/dashboard', { replace: true });
    } catch (error) {
      setFeedbackType('error');
      setFeedback(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthFrame
      description={isAdmin ? 'Sign in to manage the Sernite platform.' : 'Sign in to continue to your Sernite workspace.'}
      eyebrow={isAdmin ? 'Admin portal' : 'Client portal'}
      heading={isAdmin ? 'Admin sign in' : 'Welcome back'}
    >
      <form className="auth-form" onSubmit={submit}>
        <label className="auth-field">
          <span>Email address</span>
          <input autoComplete="email" name="email" required type="email" />
        </label>
        <PasswordInput autoComplete="current-password" label="Password" name="password" />
        <div className="auth-form__support">
          <Link to="/">Back to home</Link>
        </div>
        <button className="home-button home-button--bright auth-form__submit" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Signing in…' : 'Sign in'} <span aria-hidden="true">&rarr;</span>
        </button>
        <AuthFeedback type={feedbackType}>{feedback}</AuthFeedback>
      </form>
      {isAdmin ? (
        <p className="auth-card__switch"><Link to="/login">Client sign in</Link></p>
      ) : (
        <>
          <p className="auth-card__switch">New to Sernite? <Link to="/register">Create an account</Link></p>
          <p className="auth-card__switch"><Link to="/admin/login">Admin sign in</Link></p>
        </>
      )}
    </AuthFrame>
  );
}
