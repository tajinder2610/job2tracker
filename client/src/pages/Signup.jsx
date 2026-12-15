import AuthForm from '../components/AuthForm.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Signup() {
  return <AuthForm title="Sign up" fields={['name', 'email', 'password']} action={useAuth().signup} />;
}
