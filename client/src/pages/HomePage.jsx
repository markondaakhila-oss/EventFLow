
import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
  Webhook,
  Plus,
  ArrowUpRight,
  Trash2,
  Clock,
  Code2,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

import api, { errorText } from '../api/client';
import EndpointForm from '../components/EndpointForm';

export default function HomePage() {

  const { hash } = useLocation();
  const [endpoints, setEndpoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchEndpoints = useCallback(async () => {
    const { data } = await api.get('/api/endpoints');
    return data;
  }, []);

  // Fetch endpoints for manual refreshes and form updates
  const load = useCallback(async () => {
    try {
      setEndpoints(await fetchEndpoints());
      setError('');
    } catch (err) {
      setError(errorText(err));
    } finally {
      setLoading(false);
    }
  }, [fetchEndpoints]);

  // Load endpoints when the page opens
  useEffect(() => {
    let ignore = false;

    const loadInitialEndpoints = async () => {
      try {
        const data = await fetchEndpoints();
        if (ignore) return;
        setEndpoints(data);
        setError('');
      } catch (err) {
        if (!ignore) setError(errorText(err));
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    Promise.resolve().then(loadInitialEndpoints);
    return () => {
      ignore = true;
    };
  }, [fetchEndpoints]);

  useEffect(() => {
    if (!hash) return;
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  // Delete an endpoint
  async function remove(id) {

    const confirmed = window.confirm(
      'Delete this endpoint and all its requests?'
    );

    if (!confirmed) return;

    try {
      await api.delete(`/api/endpoints/${id}`);
      await load();

    } catch (err) {
      setError(errorText(err));
    }
  }

  return (
    <div className="dashboard" id="dashboard-top">

      {/* Welcome section */}
      <section className="welcome-section">

        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>

          <h1>Welcome to EventFlow 👋</h1>

          <p className="welcome-description">
            Catch, inspect and understand webhook requests
            from your application — all in one place.
          </p>
        </div>

        <a href="#create-endpoint" className="primary-button">
          <Plus size={17} />
          Create endpoint
        </a>

      </section>

      {/* Error message */}
      {error && (
        <div className="dashboard-error">
          <p>{error}</p>

          <button onClick={load}>
            <RefreshCw size={15} />
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <section className="stats-grid">

        <div className="stat-card">

          <div className="stat-icon purple">
            <Webhook size={21} />
          </div>

          <p>Total endpoints</p>

          <h2>
            {loading ? '...' : endpoints.length}
          </h2>

          <span>Endpoints created in your workspace</span>

        </div>

        <div className="stat-card">

          <div className="stat-icon blue">
            <Code2 size={21} />
          </div>

          <p>Webhook testing</p>

          <h2>Simple</h2>

          <span>Test requests without building a receiver</span>

        </div>

        <div className="stat-card">

          <div className="stat-icon green">
            <ShieldCheck size={21} />
          </div>

          <p>Request inspection</p>

          <h2>Ready</h2>

          <span>Inspect headers, parameters and body</span>

        </div>

      </section>

      {/* Main endpoint section */}
      <section className="dashboard-section" id="webhook-endpoints">

        <div className="section-heading">

          <div>
            <h2>Your webhook endpoints</h2>

            <p>
              Create and manage endpoints for your projects.
            </p>
          </div>

          <span className="endpoint-count">
            {loading ? 'Loading...' : `${endpoints.length} endpoints`}
          </span>

        </div>

        {/* Create endpoint */}
        <div
          className="create-endpoint-card"
          id="create-endpoint"
        >

          <div className="create-heading">

            <div className="create-icon">
              <Plus size={20} />
            </div>

            <div>
              <h3>Create a new endpoint</h3>

              <p>
                Give your endpoint a name to generate
                a unique webhook URL.
              </p>
            </div>

          </div>

          <div className="endpoint-form-wrapper">
            <EndpointForm onCreated={load} />
          </div>

        </div>

        {/* Endpoint list */}
        <div className="endpoint-list">

          {loading && (
            <div className="empty-state">
              Loading your endpoints...
            </div>
          )}

          {!loading && endpoints.length === 0 && (

            <div className="empty-state">

              <div className="empty-icon">
                <Webhook size={30} />
              </div>

              <h3>No endpoints yet</h3>

              <p>
                Create your first webhook endpoint to
                start receiving requests from your application.
              </p>

              <a
                href="#create-endpoint"
                className="primary-button"
              >
                <Plus size={16} />
                Create your first endpoint
              </a>

            </div>

          )}

          {!loading && endpoints.length > 0 && (

            <div className="endpoint-grid">

              {endpoints.map((ep) => (

                <div className="endpoint-card" key={ep._id}>

                  <div className="endpoint-card-top">

                    <div className="endpoint-icon">
                      <Webhook size={20} />
                    </div>

                    <button
                      className="delete-button"
                      title="Delete endpoint"
                      onClick={() => remove(ep._id)}
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                  <h3>{ep.name}</h3>

                  <p className="endpoint-subtitle">
                    Webhook endpoint
                  </p>

                  <div className="endpoint-card-footer">

                    <Link
                      to={`/endpoints/${ep._id}`}
                      className="view-endpoint"
                    >
                      View requests
                      <ArrowUpRight size={16} />
                    </Link>

                    <span className="endpoint-type">
                      <Clock size={13} />
                      Open
                    </span>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </section>

      {/* Getting started section */}
      <section
        className="getting-started"
        id="getting-started"
      >

        <div className="guide-icon">
          <Code2 size={23} />
        </div>

        <div className="guide-content">

          <h2>New to webhook testing?</h2>

          <p>
            Create an endpoint, copy its webhook URL,
            and send requests from your application.
            EventFlow will capture them so you can
            inspect what your application sends.
          </p>

          <ol>
            <li>Create a webhook endpoint above.</li>
            <li>Open the endpoint to view its URL.</li>
            <li>Send a test request from your application.</li>
            <li>Inspect the captured request.</li>
          </ol>

        </div>

      </section>

    </div>
  );
}
