import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthForm({ title, fields, action }) {
  const { user } = useAuth();
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/" replace />;

  async function submit(e) {
    e.preventDefault();
    const found = {};
    for (const f of fields) if (!values[f]?.trim()) found[f] = 'Required';
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) found.email = 'Enter a valid email';
    if (values.password && values.password.length < 8) found.password = 'At least 8 characters';
    setErrors(found);
    setMessage('');
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await action(values);
    } catch (err) {
      setErrors(err.fields || {});
      setMessage(err.message);
      setBusy(false);
    }
  }

  return (
    <form className="card" onSubmit={submit} noValidate>
      <h1>{title}</h1>
      {message && <p className="error" role="alert">{message}</p>}
      {fields.map((f) => (
        <label key={f}>{f}
          <input type={f === 'name' ? 'text' : f} value={values[f] || ''}
            onChange={(e) => setValues({ ...values, [f]: e.target.value })} />
          {errors[f] && <small className="error">{errors[f]}</small>}
        </label>
      ))}
      <button disabled={busy}>{busy ? 'Please wait…' : title}</button>
    </form>
  );
}
