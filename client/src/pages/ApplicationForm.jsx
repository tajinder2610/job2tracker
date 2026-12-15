import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';

const empty = () => ({ company: '', role: '', status: 'Applied', appliedDate: new Date().toLocaleDateString('en-CA'), notes: '' });

export default function ApplicationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setValues(empty());
    setMessage('');
    if (!id) return;
    setLoading(true);
    api(`/applications/${id}`)
      .then((a) => setValues({ ...a, appliedDate: a.appliedDate.slice(0, 10) }))
      .catch((err) => setMessage(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    const found = {};
    for (const key of ['company', 'role', 'appliedDate']) if (!values[key].trim()) found[key] = 'Required';
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    setMessage('');
    try {
      await api(id ? `/applications/${id}` : '/applications', { method: id ? 'PUT' : 'POST', body: values });
      navigate('/');
    } catch (err) {
      setErrors(err.fields || {});
      setMessage(err.message);
      setBusy(false);
    }
  }

  const bind = (name) => ({ name, value: values[name], onChange: (e) => setValues({ ...values, [name]: e.target.value }) });
  const problem = (name) => errors[name] && <small className="error">{errors[name]}</small>;

  if (loading) return <p>Loading…</p>;
  return (
    <form className="card" onSubmit={submit} noValidate>
      <h1>{id ? 'Edit' : 'Add'} application</h1>
      {message && <p className="error" role="alert">{message}</p>}
      <label>Company <input {...bind('company')} maxLength={100} />{problem('company')}</label>
      <label>Role <input {...bind('role')} maxLength={100} />{problem('role')}</label>
      <label>Status
        <select {...bind('status')}>{['Applied', 'Interview', 'Offer', 'Rejected'].map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <label>Applied date <input type="date" {...bind('appliedDate')} />{problem('appliedDate')}</label>
      <label>Notes <textarea rows="4" {...bind('notes')} maxLength={1000} /></label>
      <button disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
    </form>
  );
}
