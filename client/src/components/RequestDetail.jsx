export default function RequestDetail({ request }) {
  if (!request) return <p>Select a request to see its details.</p>;

  return (
    <div>
      <h3>{request.method} request</h3>
      <p>From IP: {request.ip} | Type: {request.contentType || 'none'}</p>
      <h4>Query parameters</h4>
      <pre>{JSON.stringify(request.query, null, 2)}</pre>
      <h4>Headers</h4>
      <pre>{JSON.stringify(request.headers, null, 2)}</pre>
      <h4>Body</h4>
      <pre>{request.body || '(empty)'}</pre>
    </div>
  );
}