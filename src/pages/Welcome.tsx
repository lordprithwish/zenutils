import { useNavigate } from 'react-router';

export default function Welcome() {
  const navigate = useNavigate();
  return (
    <main className="mt-[20vh] text-center">
      <h1 className="mb-4 text-3xl font-bold">zenutils</h1>
      <p className="mb-6">Your playground for small day-to-day tools.</p>
      <button
        className="rounded-lg border border-current px-6 py-2.5 cursor-pointer"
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
