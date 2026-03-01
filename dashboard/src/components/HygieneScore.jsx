import React from 'react';

export default function HygieneScore({ scoreData }) {
    const score = scoreData?.hygiene_score || 0;
    // Calculate dynamic color based on score
    let scoreColor = 'var(--success)';
    if (score < 60) scoreColor = 'var(--danger)';
    else if (score < 80) scoreColor = 'var(--warning)';

    return (
        <div className="glass-panel" style={{ height: '100%' }}>
            <h2>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                Digital Hygiene Score
            </h2>

            <div className="score-container" style={{ '--score': score, '--success': scoreColor }}>
                <div className="score-circle">
                    <div className="score-value">{score}</div>
                </div>
                <div className="score-label">Campus Average: 78</div>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Emails Scanned:</span>
                    <span style={{ fontWeight: '600' }}>{scoreData?.metrics?.emails_scanned || 0}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Phishing Prevented:</span>
                    <span style={{ fontWeight: '600', color: 'var(--success)' }}>{scoreData?.metrics?.phishing_prevented || 0}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>URLs Scanned:</span>
                    <span style={{ fontWeight: '600' }}>{scoreData?.metrics?.urls_scanned || 0}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Malicious URLs Blocked:</span>
                    <span style={{ fontWeight: '600', color: 'var(--danger)' }}>{scoreData?.metrics?.malicious_urls_blocked || 0}</span>
                </div>
            </div>
        </div>
    );
}
