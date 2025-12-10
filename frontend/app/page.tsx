import { redirect } from 'next/navigation';
import { checkAuth } from './utils/auth';
import { Login } from "./components/login/Login";

export default async function Home() {
  const user = await checkAuth();
  
  if (user) {
    redirect('/dashboard');
  }

  return (
    <div>
      <Login />
    </div>
  );
}
