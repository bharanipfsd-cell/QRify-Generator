import { useMemo, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import logo from "./assets/logo.png";

// ✅ Navbar with Searchable History
function Navbar({ history, onSelectHistory, onClearHistory }) {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter history based on search input
  const filteredHistory = history.filter((item) =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <nav className="navbar">
      <div className="nav-left">
        {/* ✅ Logo Section */}
        <div className="logo-container">
          <img src={logo} alt="QRify Logo" className="logo-img" />
          <span className="logo-text">QRify</span>
        </div>

        {/* ✅ History Section with Search */}
        <div className="history-box">
          <span>🕘 History</span>
          <input
            type="text"
            className="history-search"
            placeholder="Search history..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="history-tags">
            {filteredHistory.length === 0 ? (
              <span className="empty">{searchTerm ? "No matches" : ""}</span>
            ) : (
              filteredHistory.slice(0, 5).map((item, index) => (
                <button
                  key={index}
                  className="history-btn"
                  onClick={() => onSelectHistory(item)}
                >
                  {item}
                </button>
              ))
            )}

            {history.length > 0 && (
              <button className="clear-btn" onClick={() => { onClearHistory(); setSearchTerm(""); }}>
                ❌ Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ✅ Navigation Links */}
      <div className="nav-links">
        <Link to="/">
          <i className="bi bi-house"></i> Home
        </Link>
        <Link to="/about">
          <i className="bi bi-info-circle"></i> About
        </Link>
      </div>
    </nav>
  );
}

// ✅ Home Page
function HomePage({ setHistory, website, setWebsite }) {
  // Use a fallback for the QR code display if input is empty
  const qrData = website.trim() || "www.example.com";

  const qrUrl = useMemo(() => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
      qrData
    )}`;
  }, [qrData]);

  const addToHistory = () => {
    const value = website.trim();
    if (!value) return;

    setHistory((prev) => {
      // Prevent duplicates and keep newest at the top
      const filtered = prev.filter((item) => item !== value);
      return [value, ...filtered];
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addToHistory();
  };

  return (
    <main className="page">
      <div className="card">
        <h2>Generate QR Code</h2>
        <div className="input-group">
          <input
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter website URL..."
          />
          <button className="generate-btn" onClick={addToHistory}>
            Generate
          </button>
        </div>

        <div className="qr-box">
          <img src={qrUrl} alt="QR Code" />
          <p className="qr-label">{qrData}</p>
        </div>
      </div>
    </main>
  );
}

// ✅ About Page
function AboutPage() {
  const features = [
    "Generate QR codes instantly from any website URL.",
    "Simple and intuitive interface.",
    "Searchable history for quick access.",
    "Real-time QR generation.",
    "Ensures proper URL formatting.",
    "Modern responsive design.",
    "Lightweight and fast performance.",
    "Eliminates manual typing for frequent links."
  ];

  return (
    <div className="about">
      <h2>About QRify</h2>
      <ol className="about-list">
        {features.map((f, i) => <li key={i}>{f}</li>)}
      </ol>
    </div>
  );
}

// ✅ Main App
export default function App() {
  const [history, setHistory] = useState([]);
  const [website, setWebsite] = useState("");

  const handleHistoryClick = (item) => {
    setWebsite(item);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <Router>
      <Navbar
        history={history}
        onSelectHistory={handleHistoryClick}
        onClearHistory={handleClearHistory}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              setHistory={setHistory}
              website={website}
              setWebsite={setWebsite}
            />
          }
        />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </Router>
  );
}
