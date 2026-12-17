import './App.css';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation
} from 'react-router-dom';

import {
  LayoutDashboard,
  Webhook,
  Activity,
  BookOpen,
  Zap,
  Settings
} from 'lucide-react';

import HomePage from './pages/HomePage';
import EndpointPage from './pages/EndpointPage';

function AppLayout() {
  const { pathname, hash } = useLocation();
  const dashboardActive = pathname === '/' && hash !== '#webhook-endpoints';
  const endpointsActive = pathname.startsWith('/endpoints/') ||
    (pathname === '/' && hash === '#webhook-endpoints');

  return (
    <div className="app-layout">

        {/* Sidebar */}
        <aside className="sidebar">

          <Link to="/" className="brand">
            <div className="brand-icon">
              <Zap size={23} />
            </div>

            <span>EventFlow</span>
          </Link>

          <p className="sidebar-label">WORKSPACE</p>

          <nav className="sidebar-nav">

            <Link
              to="/#dashboard-top"
              className={dashboardActive ? 'nav-link active' : 'nav-link'}
              aria-current={dashboardActive ? 'page' : undefined}
            >
              <LayoutDashboard size={19} />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/#webhook-endpoints"
              className={endpointsActive ? 'nav-link active' : 'nav-link'}
              aria-current={endpointsActive ? 'page' : undefined}
            >
              <Webhook size={19} />
              <span>Endpoints</span>
            </Link>

          </nav>

          <p className="sidebar-label">RESOURCES</p>

          <div className="sidebar-nav">

            <a href="#getting-started" className="nav-link">
              <BookOpen size={19} />
              <span>Getting Started</span>
            </a>

          </div>

          <div className="sidebar-bottom">
            <div className="help-card">
              <div className="help-icon">
                <Activity size={19} />
              </div>

              <strong>Need help?</strong>

              <p>
                Learn how to connect your application
                to EventFlow.
              </p>

              <a href="#getting-started">
                View quick guide →
              </a>
            </div>

            <div className="sidebar-footer">
              <Settings size={17} />
              <span>EventFlow Developer Tool</span>
            </div>
          </div>

        </aside>

        {/* Main content */}
        <div className="main-area">

          <header className="topbar">
            <div>
              <span className="topbar-label">
                DEVELOPER WORKSPACE
              </span>
              <p>Webhook testing made simple.</p>
            </div>

            <div className="topbar-status">
              <span className="status-dot"></span>
              Your workspace
            </div>
          </header>

          <main className="page-content">
            <Routes>
              <Route path="/" element={<HomePage />} />

              <Route
                path="/endpoints/:id"
                element={<EndpointPage />}
              />

              <Route
                path="*"
                element={<h2>Page not found</h2>}
              />
            </Routes>
          </main>

        </div>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
