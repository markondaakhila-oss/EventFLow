import { useState } from 'react';
import api, { errorText } from '../api/client';

export default function EndpointForm({ onCreated }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();               // stop the page from reloading
    if (!name.trim()) return setError('Please enter a name');
    try {
      await api.post('/api/endpoints', { name });
      setName('');
      setError('');
      onCreated();                    // tell the parent to refresh the list
    } catch (err) {
      setError(errorText(err));
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Endpoint name" maxLength={60} />
      <button type="submit">Create endpoint</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}