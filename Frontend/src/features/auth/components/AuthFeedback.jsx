export default function AuthFeedback({ type, children }) {
  if (!children) return null;
  return <p className={`auth-feedback auth-feedback--${type}`} role={type === 'error' ? 'alert' : 'status'}>{children}</p>;
}
