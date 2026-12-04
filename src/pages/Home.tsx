import { Link, Navigate } from 'react-router';

export default function Home() {
  if (!localStorage.getItem('onboarded')) return <Navigate to="/welcome" />;
  return (
    <main>
      <h1 className="mb-6 text-3xl font-bold">Dashboard </h1>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-4">
        <Link
          className="flex flex-col gap-1 rounded-xl border border-gray-500/30 p-4 hover:border-current"
          to="/calculator"
        >
          <strong>Calculator</strong>
          <span className="opacity-60">Quick math with history</span>
        </Link>
      </div>
    </main>
  );
}
