import { useState } from 'react';
import { Link } from 'react-router';
import { evaluate } from './evaluate';

const KEYS = [...'C⌫()789÷456×123−0.^+'];

export default function Calculator() {
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState<string[]>([]);

  const run = () => {
    try {
      // toPrecision trims float noise like 0.1+0.2 = 0.30000000000000004
      const value = String(Number(evaluate(expr).toPrecision(12)));
      setHistory((h) => [`${expr} = ${value}`, ...h].slice(0, 10));
      setResult(value);
      setExpr(value);
    } catch {
      setResult('Error');
    }
  };

  const press = (k: string) => {
    if (k === 'C') return (setExpr(''), setResult(''));
    if (k === '⌫') return setExpr((e) => e.slice(0, -1));
    setExpr((e) => e + k);
  };

  return (
    <main>
      <Link to="/" className="opacity-60 hover:opacity-100">
        ← Back
      </Link>
      <h1 className="my-4 text-3xl font-bold">Calculator</h1>
      <form
        className="flex max-w-xs flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
      >
        <input
          autoFocus
          className="rounded-lg border border-gray-500/30 p-2 text-right text-2xl"
          aria-label="Expression"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && press('C')}
        />
        <output aria-live="polite" className="text-right text-xl">
          {result || ' '}
        </output>
        <div className="grid grid-cols-4 gap-1.5">
          {KEYS.map((k) => (
            <button
              type="button"
              key={k}
              className="cursor-pointer rounded-lg border border-current py-3"
              onClick={() => press(k)}
            >
              {k}
            </button>
          ))}
          <button
            type="submit"
            className="col-span-4 cursor-pointer rounded-lg border border-current py-3"
          >
            =
          </button>
        </div>
      </form>
      {history.length > 0 && (
        <ul className="mt-4 opacity-60">
          {history.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
