import { useNavigate } from 'react-router';

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <main className="center">
      <h1>zenutils</h1>
      <p>Your playground for small day-to-day tools.</p>
      <button
        onClick={() => {
          localStorage.setItem('onboarded', '1');
          navigate('/');
        }}
      >
        Get started
      </button>
    </main>
  );
}
