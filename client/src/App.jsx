import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import EndpointPage from './pages/EndpointPage';

function App() {
  return (
    <BrowserRouter>
      <header>
        <Link to="/">
          <h1>EventFlow</h1>
        </Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/endpoints/:id" element={<EndpointPage />} />
          <Route path="*" element={<p>Page not found</p>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;