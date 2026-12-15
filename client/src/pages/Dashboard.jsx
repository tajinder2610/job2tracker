import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [version, setVersion] = useState(0);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const [term, setTerm] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setTerm(search), 350);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let ignore = false; // drop out-of-date responses
    setLoading(true);
    setError('');
    const path = `/applications?${new URLSearchParams({ status, search: term })}`;
    api(path)
      .then((data) => !ignore && setItems(data))
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));
    return () => { ignore = true; };
  }, [version, status, term]);

  useEffect(() => {
    api('/applications/stats').then(setStats).catch((err) => setError(err.message));
  }, [version]);

  async function remove(item) {
    if (!window.confirm(`Delete the ${item.company} application?`)) return;
    setDeleting(item._id);
    setError('');
    try {
      await api(`/applications/${item._id}`, { method: 'DELETE' });
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeleting(null);
    }
  }

  return (
    <>
      <h1>My applications</h1>
      <Link className="button" to="/new">Add application</Link>
      {stats ? (
        <ul className="stats">
          {STATUSES.map((s) => <li key={s} className={s}><b>{stats[s]}</b> {s}</li>)}
        </ul>
      ) : !error && <p>Loading counts…</p>}
      <div className="filters">
        <input aria-label="Search by company" placeholder="Search company" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {loading && <p>Loading…</p>}
      {!loading && !error && !items.length && <p>No applications found.</p>}
      <ul className="list">
        {items.map((a) => (
          <li key={a._id} className="card">
            <h2>{a.company}</h2>
            <p>{a.role}</p>
            <span className={`badge ${a.status}`}>{a.status}</span>
            <p><small>Applied {a.appliedDate.slice(0, 10)}</small></p>
            {a.notes && <p>{a.notes}</p>}
            <Link to={`/edit/${a._id}`}>Edit</Link>
            <button disabled={deleting === a._id} onClick={() => remove(a)}>{deleting === a._id ? 'Deleting…' : 'Delete'}</button>
          </li>
        ))}
      </ul>
    </>
  );
}
