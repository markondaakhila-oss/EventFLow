export default function RequestDetail({ request }) {
  if (!request) return <p>Select a request to see its details.</p>;

  const bodyIsEmpty = request.body == null || request.body === '';

  return (
    <div className="request-detail">
      <header className="request-detail-header">
        <h3>{request.method} request</h3>
        <dl className="request-metadata">
          <div>
            <dt>IP address</dt>
            <dd>{request.ip || 'Unknown'}</dd>
          </div>
          <div>
            <dt>Content type</dt>
            <dd>{request.contentType || 'None'}</dd>
          </div>
        </dl>
      </header>

      <section className="request-detail-section" aria-labelledby="request-query-heading">
        <h4 id="request-query-heading">Query parameters</h4>
        <pre>{JSON.stringify(request.query ?? {}, null, 2)}</pre>
      </section>

      <section className="request-detail-section" aria-labelledby="request-headers-heading">
        <h4 id="request-headers-heading">Headers</h4>
        <pre>{JSON.stringify(request.headers ?? {}, null, 2)}</pre>
      </section>

      <section className="request-detail-section" aria-labelledby="request-body-heading">
        <h4 id="request-body-heading">Body</h4>
        {bodyIsEmpty ? (
          <p className="request-empty-body">This request has no body.</p>
        ) : (
          <pre>{request.body}</pre>
        )}
      </section>
    </div>
  );
}