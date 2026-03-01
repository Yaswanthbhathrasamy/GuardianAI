import React from 'react';

export default function Topbar() {
    return (
        <div className="topbar glass-panel">
            <div>
                <h2 style={{ marginBottom: 0 }}>Dashboard Overview</h2>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Campus-wide Security Status</span>
            </div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 8px var(--success)' }} className="pulse"></div>
                    <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>System Online</span>
                </div>
                <div style={{ height: '32px', width: '32px', borderRadius: '50%', background: 'var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Y
                </div>
            </div>
        </div>
    );
}
