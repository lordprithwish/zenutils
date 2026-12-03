import { Navigate } from 'react-router';

export default function Home() {
  if (!localStorage.getItem('onboarded')) return <Navigate to="/welcome" />;
  return (
    <main>
      <h1>Dashboard</h1>
    </main>
  );
}
