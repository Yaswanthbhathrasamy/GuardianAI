import React from 'react';

export default function ExplainabilityPanel({ selectedAlert, isLoading, explanation }) {
    if (!selectedAlert) {
        return (
            <div className="glass-panel explain-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: 'var(--text-secondary)' }}>Select a threat to view the GuardianAI analysis.</p>
            </div>
        );
    }

    return (
        <div className="glass-panel explain-panel">
            <h2>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                Why is this risky?
            </h2>

            <div style={{ marginTop: '16px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '8px', borderLeft: `3px solid var(--${selectedAlert.risk_level.toLowerCase() === 'high' ? 'danger' : 'warning'})` }}>
                <div style={{ marginBottom: '16px' }}>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Source Content:</span>
                    <div style={{ marginTop: '4px', fontFamily: 'monospace', fontSize: '0.875rem', wordBreak: 'break-all', color: '#fff' }}>
                        {selectedAlert.source}
                    </div>
                </div>

                <div style={{ height: '1px', background: 'var(--glass-border)', margin: '16px 0' }}></div>

                <div>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                        GuardianAI Analysis:
                    </span>
                    <div className="markdown-body" style={{ marginTop: '8px' }}>
                        {isLoading ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-blue)' }}>
                                <div className="pulse" style={{ width: '8px', height: '8px', background: 'var(--accent-blue)', borderRadius: '50%' }}></div>
                                Analyzing threat vectors with local models...
                            </div>
                        ) : explanation ? (
                            <div dangerouslySetInnerHTML={{ __html: explanation }} />
                        ) : (
                            <p>No explanation available.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
