import AuthForm from '../components/AuthForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  return <AuthForm title="Log in" fields={['email', 'password']} action={useAuth().login} />;
}
