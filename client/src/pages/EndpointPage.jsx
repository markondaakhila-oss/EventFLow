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

  const fetchRequests = useCallback(async () => {
    const { data } = await api.get(`/api/endpoints/${id}/requests`);
    return data;
  }, [id]);

  const loadRequests = useCallback(async () => {
    try {
      setRequests(await fetchRequests());
      setError('');
    } catch (err) {
      setError(errorText(err));
    }
  }, [fetchRequests]);

  useEffect(() => {
    let ignore = false;

    const loadEndpoint = async () => {
      try {
        const { data } = await api.get(`/api/endpoints/${id}`);
        if (!ignore) setEndpoint(data);
      } catch (err) {
        if (!ignore) setError(errorText(err));
      }
    };

    const pollRequests = async () => {
      try {
        const data = await fetchRequests();
        if (ignore) return;
        setRequests(data);
        setError('');
      } catch (err) {
        if (!ignore) setError(errorText(err));
      }
    };

    Promise.resolve().then(() => {
      if (ignore) return;
      loadEndpoint();
      pollRequests();
    });
    const timer = setInterval(pollRequests, 3000);
    return () => {
      ignore = true;
      clearInterval(timer);
    };
  }, [id, fetchRequests]);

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