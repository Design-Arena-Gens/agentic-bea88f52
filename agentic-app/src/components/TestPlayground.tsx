'use client';

import { useMemo, useState } from 'react';

const prompts = [
  'Write an assertion that verifies a list renders exactly five items.',
  'Sketch test steps to confirm optimistic UI updates work offline.',
  'List the hooks you would mock when testing a custom React context.',
  'Design a property-based test for URL slug generators.',
  'Propose a regression test to capture a historical accessibility bug.'
];

export function TestPlayground() {
  const [index, setIndex] = useState(0);
  const [totalClicks, setTotalClicks] = useState(0);

  const activePrompt = useMemo(() => prompts[index], [index]);

  const handleNext = () => {
    setTotalClicks((prev) => prev + 1);
    setIndex((prev) => (prev + 1) % prompts.length);
  };

  return (
    <section>
      <h1>Rapid Test Prompter</h1>
      <p>{activePrompt}</p>
      <button type="button" onClick={handleNext}>
        Try another
      </button>
      <small>
        You have explored {totalClicks.toString()} prompt{totalClicks === 1 ? '' : 's'}.
      </small>
    </section>
  );
}
