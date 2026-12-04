// Recursive-descent parser for + - * / ^ and parentheses. No eval().
export function evaluate(input: string): number {
  const src = input
    .replace(/\s+/g, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-');
  let i = 0;

  const fail = (): never => {
    throw new Error('Invalid expression');
  };

  const expr = (): number => {
    let v = term();
    while (src[i] === '+' || src[i] === '-')
      v = src[i++] === '+' ? v + term() : v - term();
    return v;
  };

  const term = (): number => {
    let v = unary();
    while (src[i] === '*' || src[i] === '/')
      v = src[i++] === '*' ? v * unary() : v / unary();
    return v;
  };

  const unary = (): number => {
    if (src[i] === '-') return (i++, -unary());
    if (src[i] === '+') return (i++, unary());
    return power();
  };

  // Right-associative; binds tighter than unary minus on the left (-2^2 = -4).
  const power = (): number => {
    const base = primary();
    if (src[i] === '^') return (i++, base ** unary());
    return base;
  };

  const primary = (): number => {
    if (src[i] === '(') {
      i++;
      const v = expr();
      if (src[i++] !== ')') fail();
      return v;
    }
    const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(src.slice(i));
    if (!m) return fail();
    i += m[0].length;
    return Number(m[0]);
  };

  if (!src) fail();
  const v = expr();
  if (i !== src.length || !Number.isFinite(v)) fail();
  return v;
}
