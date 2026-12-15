import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav>
      <Link to="/"><strong>Job Tracker</strong></Link>
      {user ? (
        <span>{user.name} <button onClick={logout}>Log out</button></span>
      ) : (
        <span><Link to="/login">Log in</Link> <Link to="/signup">Sign up</Link></span>
      )}
    </nav>
  );
}
