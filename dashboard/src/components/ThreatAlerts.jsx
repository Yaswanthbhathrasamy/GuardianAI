import React from 'react';

export default function ThreatAlerts({ alerts, selectedAlertId, onSelectAlert }) {
    if (!alerts || alerts.length === 0) {
        return (
            <div className="glass-panel" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentcolor" strokeWidth="1" style={{ marginBottom: '16px', opacity: 0.5 }}>
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                    <p>No active threats detected.</p>
                    <p style={{ fontSize: '0.875rem' }}>Your digital environment is secure.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="glass-panel" style={{ flex: 1 }}>
            <h2>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                Recent Threats
            </h2>

            <div className="threat-list">
                {alerts.map((alert) => (
                    <div
                        key={alert.id}
                        className={`threat-card ${selectedAlertId === alert.id ? 'selected' : ''}`}
                        onClick={() => onSelectAlert(alert)}
                    >
                        <div className="threat-info">
                            <h3>{alert.type === 'email' ? 'Phishing Email Attempt' : 'Malicious URL Blocked'}</h3>
                            <p>{alert.source}</p>
                            <div style={{ marginTop: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                {new Date(alert.timestamp).toLocaleTimeString()}
                            </div>
                        </div>
                        <span className={`badge ${alert.risk_level.toLowerCase()}`}>
                            {alert.risk_level} Risk
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
