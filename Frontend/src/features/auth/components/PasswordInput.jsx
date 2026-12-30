import { useState } from 'react';

export default function PasswordInput({ label, name, autoComplete, minLength, required = true }) {
  const [visible, setVisible] = useState(false);

  return (
    <label className="auth-field">
      <span>{label}</span>
      <span className="auth-field__password">
        <input
          autoComplete={autoComplete}
          minLength={minLength}
          name={name}
          required={required}
          type={visible ? 'text' : 'password'}
        />
        <button
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          onClick={() => setVisible(current => !current)}
          type="button"
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </span>
    </label>
  );
}
