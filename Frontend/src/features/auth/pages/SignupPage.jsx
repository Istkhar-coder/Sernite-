import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthFeedback from '../components/AuthFeedback';
import AuthFrame from '../components/AuthFrame';
import PasswordInput from '../components/PasswordInput';
import useAuth from '../context/useAuth';

export default function SignupPage() {
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState('error');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (formData.get('password') !== formData.get('confirmPassword')) {
      setFeedbackType('error');
      setFeedback('Those passwords do not match. Check both fields and try again.');
      return;
    }

    setFeedback('');
    setIsSubmitting(true);
    try {
      await signUp({
        name: formData.get('name'),
        email: formData.get('email'),
        password: formData.get('password'),
      });
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setFeedbackType('error');
      setFeedback(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthFrame
      description="Create an account to access your Sernite client workspace."
      eyebrow="Create account"
      heading="Get started"
    >
      <form className="auth-form" onSubmit={submit}>
        <label className="auth-field">
          <span>Full name</span>
          <input autoComplete="name" name="name" required />
        </label>
        <label className="auth-field">
          <span>Email address</span>
          <input autoComplete="email" name="email" required type="email" />
        </label>
        <PasswordInput autoComplete="new-password" label="Password" minLength={8} name="password" />
        <PasswordInput autoComplete="new-password" label="Confirm password" minLength={8} name="confirmPassword" />
        <p className="auth-form__hint">Use at least 8 characters and choose a password you do not use elsewhere.</p>
        <button className="home-button home-button--bright auth-form__submit" disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Creating account…' : 'Create account'} <span aria-hidden="true">&rarr;</span>
        </button>
        <AuthFeedback type={feedbackType}>{feedback}</AuthFeedback>
      </form>
      <p className="auth-card__switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </AuthFrame>
  );
}
