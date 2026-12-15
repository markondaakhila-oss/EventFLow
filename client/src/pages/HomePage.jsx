import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errorText } from '../api/client';
import EndpointForm from '../components/EndpointForm';

export default function HomePage() {
  const [endpoints, setEndpoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    try {
      const { data } = await api.get('/api/endpoints');
      setEndpoints(data);
      setError('');
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function remove(id) {
    if (!window.confirm('Delete this endpoint and all its requests?')) return;
    try {
      await api.delete(`/api/endpoints/${id}`);
      load();
    } catch (err) {
      setError(errorText(err));
    }
  }

  return (
    <>
      <EndpointForm onCreated={load} />
      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && endpoints.length === 0 && <p>No endpoints yet. Create one above.</p>}
      <ul>
        {endpoints.map((ep) => (
          <li key={ep._id}>
            <Link to={`/endpoints/${ep._id}`}>{ep.name}</Link>
            <button onClick={() => remove(ep._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}