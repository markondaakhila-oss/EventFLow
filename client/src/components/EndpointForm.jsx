import { useRef, useState } from 'react';
import api, { errorText } from '../api/client';

export default function EndpointForm({ onCreated }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submissionInProgress = useRef(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (submissionInProgress.current) return;

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Please enter a name');
      return;
    }

    submissionInProgress.current = true;
    setIsSubmitting(true);
    setError('');
    try {
      await api.post('/api/endpoints', { name: trimmedName });
      setName('');
      setError('');
      await onCreated();
    } catch (err) {
      setError(errorText(err));
    } finally {
      submissionInProgress.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="endpoint-name">Endpoint name</label>
      <input
        id="endpoint-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Endpoint name"
        maxLength={60}
        disabled={isSubmitting}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? 'endpoint-form-error' : undefined}
      />
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating...' : 'Create endpoint'}
      </button>
      {error && <p className="error" id="endpoint-form-error" role="alert">{error}</p>}
    </form>
  );
}