// npm installs
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { BrowserRouter as Router, Routes, Route } from 'react-router';

// project imports
import { Header }                     from './components/__index.js';
import { Dashboard, Login, Register } from './pages/__index.js';


/**
 * Root Application Component
 * Configures client-side routing, global layout structure, and toast notifications.
 */
function App() {
  return (
    <>
      {/* Enable client-side routing across the application */}
      <Router>
        <div className="container">
          {/* Persistent top navigation bar */}
          <Header />

          {/* Route definitions mapping URL paths to page components */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </Router>

      {/* Global container for rendering popup toast alerts */}
      <ToastContainer />
    </>
  );
}

export default App;