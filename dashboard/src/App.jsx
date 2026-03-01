import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import ThreatAlerts from './components/ThreatAlerts';
import ExplainabilityPanel from './components/ExplainabilityPanel';
import HygieneScore from './components/HygieneScore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [alerts, setAlerts] = useState([]);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [scoreData, setScoreData] = useState(null);
  const [explanation, setExplanation] = useState(null);
  const [isExplaining, setIsExplaining] = useState(false);

  // Fetch initial hygiene score
  useEffect(() => {
    fetchScore();
    // In a real app we would use WebSockets, but we'll poll for the hackathon
    const interval = setInterval(() => {
      fetchScore();
      // Mock fetching latest alerts from local storage or backend
      // Normally extension sends to backend, which broadcasts to UI
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchScore = async () => {
    try {
      const res = await fetch(`${API_URL}/hygiene-score`);
      const data = await res.json();
      setScoreData(data);
    } catch (e) {
      console.error("Failed to fetch score", e);
    }
  };

  const handleSelectAlert = async (alert) => {
    setSelectedAlert(alert);
    setExplanation(null);
    setIsExplaining(true);

    try {
      const res = await fetch(`${API_URL}/explain-threat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          flags: alert.flags,
          context: alert.source
        })
      });
      const data = await res.json();
      setExplanation(data.explanation);
    } catch (e) {
      console.error("Failed to explain", e);
      setExplanation("Could not contact the local LLM reasoning engine.");
    } finally {
      setIsExplaining(false);
    }
  };

  // Listen to messages from extension to simulate real-time alerting
  useEffect(() => {
    const handleMessage = (event) => {
      // Simulate real-time add trigger for demo
      if (event.data && event.data.type === 'NEW_ALERT') {
        const newAlert = event.data.payload;
        setAlerts(prev => [newAlert, ...prev]);
        fetchScore();
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // For testing UI without extension
  const injectTestAlerts = () => {
    const mockAlerts = [
      {
        id: '1',
        type: 'email',
        source: 'URGENT: Verify your student account password immediately via http://login-secure-campus.ngrok.io or face suspension.',
        risk_level: 'High',
        flags: [
          "Urgency/Phishing keyword detected: 'urgent'",
          "Urgency/Phishing keyword detected: 'password'",
          "Urgency/Phishing keyword detected: 'verify'",
          "Contains 1 external links.",
          "Suspicious link domain detected: http://login-secure-campus.ngrok.io",
          "AI Model flagged structural anomalies (Score: 0.94)"
        ],
        timestamp: new Date().getTime()
      },
      {
        id: '2',
        type: 'url',
        source: 'http://bit.ly/student-deals-89',
        risk_level: 'Medium',
        flags: [
          "Domain 'http://bit.ly/student-deals-89' is known for URL shortening or obfuscation."
        ],
        timestamp: new Date().getTime() - 100000
      }
    ];
    setAlerts(mockAlerts);
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="main-content">
        <Topbar />

        {activeTab === 'dashboard' && (
          <div className="dashboard-grid">
            <div className="col-left">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Active Threat Landscape</h3>
                <button
                  onClick={injectTestAlerts}
                  style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: '#fff', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.75rem' }}
                >
                  Inject Test Data
                </button>
              </div>
              <ThreatAlerts
                alerts={alerts}
                selectedAlertId={selectedAlert?.id}
                onSelectAlert={handleSelectAlert}
              />
              <ExplainabilityPanel
                selectedAlert={selectedAlert}
                isLoading={isExplaining}
                explanation={explanation}
              />
            </div>

            <div className="col-right">
              <HygieneScore scoreData={scoreData} />

              <div className="glass-panel" style={{ flex: 1 }}>
                <h2>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
                  Behavioral Anomalies
                </h2>
                <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '150px', color: 'var(--text-secondary)' }}>
                  Monitoring baseline...
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'dashboard' && (
          <div className="glass-panel" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h2>Module coming soon</h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
