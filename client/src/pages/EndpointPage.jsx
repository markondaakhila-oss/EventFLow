import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import api, { API_URL, errorText } from '../api/client';
import RequestDetail from '../components/RequestDetail';

export default function EndpointPage() {
  const { id } = useParams();           // the :id from the URL
  const [endpoint, setEndpoint] = useState(null);
  const [requests, setRequests] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const loadRequests = useCallback(async () => {
    try {
      const { data } = await api.get(`/api/endpoints/${id}/requests`);
      setRequests(data);
      setError('');
    } catch (err) {
      setError(errorText(err));
    }
  }, [id]);

  useEffect(() => {
    api.get(`/api/endpoints/${id}`).then((r) => setEndpoint(r.data)).catch((e) => setError(errorText(e)));
    loadRequests();
    const timer = setInterval(loadRequests, 3000);   // poll every 3 seconds
    return () => clearInterval(timer);               // stop when leaving the page
  }, [id, loadRequests]);

  async function removeRequest(reqId) {
    try {
      await api.delete(`/api/requests/${reqId}`);
      if (selected?._id === reqId) setSelected(null);
      loadRequests();
    } catch (err) {
      setError(errorText(err));
    }
  }

  if (!endpoint) return error ? <p className="error">{error}</p> : <p>Loading...</p>;

  const hookUrl = `${API_URL}/hook/${endpoint.slug}`;

  return (
    <>
      <h2>{endpoint.name}</h2>
      <p>
        <code>{hookUrl}</code>
        <button onClick={() => { navigator.clipboard.writeText(hookUrl); setCopied(true); }}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </p>
      {error && <p className="error">{error}</p>}

      <div className="two-columns">
        <section>
          <h3>Requests ({requests.length})</h3>
          {requests.length === 0 && <p>No requests yet. Send one to the URL above.</p>}
          <ul>
            {requests.map((r) => (
              <li key={r._id} onClick={() => setSelected(r)}>
                <span className={`badge ${r.method}`}>{r.method}</span>{' '}
                {new Date(r.createdAt).toLocaleString()}
                <button onClick={(e) => { e.stopPropagation(); removeRequest(r._id); }}>Delete</button>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <RequestDetail request={selected} />
        </section>
      </div>
    </>
  );
}