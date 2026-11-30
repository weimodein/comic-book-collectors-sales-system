import { useEffect, useState } from 'react';

export default function App() {
  const [health, setHealth] = useState('checking…');

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setHealth(JSON.stringify(data)))
      .catch(() => setHealth('unreachable'));
  }, []);

  return (
    <main>
      <h1>Comic Book Collectors Sales System</h1>
      <p>API health: {health}</p>
    </main>
  );
}
