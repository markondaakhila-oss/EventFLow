import { useEffect, useState, useCallback, useRef } from 'react';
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
  const [copyError, setCopyError] = useState('');
  const copiedTimeout = useRef(null);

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

  useEffect(() => () => clearTimeout(copiedTimeout.current), []);

  async function copyHookUrl() {
    setCopyError('');
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable');
      }

      await navigator.clipboard.writeText(`${API_URL}/hook/${endpoint.slug}`);
      setCopied(true);
      clearTimeout(copiedTimeout.current);
      copiedTimeout.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyError('Could not copy the webhook URL. Check clipboard permissions and try again.');
    }
  }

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
      <div className="webhook-url-card">
        <div className="webhook-url-content">
          <span className="webhook-url-label">Webhook URL</span>
          <code className="webhook-url">{hookUrl}</code>
        </div>
        <button className="webhook-copy-button" type="button" onClick={copyHookUrl}>
          {copied ? 'Copied!' : 'Copy URL'}
        </button>
      </div>
      {copyError && <p className="webhook-copy-error" role="alert">{copyError}</p>}
      {error && <p className="error">{error}</p>}

      <div className="two-columns">
        <section>
          <h3>Requests ({requests.length})</h3>
          {requests.length === 0 && <p>No requests yet. Send one to the URL above.</p>}
          <ul className="request-list">
            {requests.map((r) => (
              <li className={`request-row${selected?._id === r._id ? ' selected' : ''}`} key={r._id}>
                <button
                  type="button"
                  className={`request-select${selected?._id === r._id ? ' selected' : ''}`}
                  onClick={() => setSelected(r)}
                  aria-pressed={selected?._id === r._id}
                  aria-label={`Select ${r.method || 'unknown'} request received ${new Date(r.createdAt).toLocaleString()}`}
                >
                  <span className={`badge badge-${['GET', 'POST', 'PUT', 'DELETE'].includes(r.method?.toUpperCase()) ? r.method.toLowerCase() : 'other'}`}>
                    {r.method || 'UNKNOWN'}
                  </span>
                  <time dateTime={r.createdAt}>{new Date(r.createdAt).toLocaleString()}</time>
                </button>
                <button
                  type="button"
                  className="request-delete"
                  onClick={() => removeRequest(r._id)}
                  aria-label={`Delete ${r.method || 'unknown'} request received ${new Date(r.createdAt).toLocaleString()}`}
                >
                  Delete
                </button>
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