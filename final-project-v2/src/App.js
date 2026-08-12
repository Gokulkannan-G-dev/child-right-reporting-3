import React, { useState } from 'react';
import './style.css';
import './layout.css';
import Button from './Button';
import Report from './Report';
import CaseReview from './CaseReview';
import Sidebar from './Sidebar';

const SEED_REPORTS = [
  {
    id: 'CR-4821',
    refCode: 'CR-4821',
    category: 'Neglect',
    location: '11.0183, 76.9725',
    description: 'Child seen unattended near a construction site daily.',
    contact: '',
    fileName: '',
    status: 'Under Review',
    notes: '',
    submittedAt: '8/9/2026',
  },
  {
    id: 'CR-4796',
    refCode: 'CR-4796',
    category: 'Educational issue',
    location: 'Ward 6, Sector C',
    description: 'Child pulled out of school to work at a family shop.',
    contact: 'reporter@example.com',
    fileName: '',
    status: 'Pending',
    notes: '',
    submittedAt: '8/7/2026',
  },
];

export default function App() {
  const [view, setView] = useState('login'); // 'login' | 'app'
  const [activeTab, setActiveTab] = useState('report'); // 'report' | 'review'
  const [reports, setReports] = useState(SEED_REPORTS);

  function enterApp() {
    setView('app');
  }

  function handleSubmitReport(report) {
    // New reports flow straight into the shared list that
    // Case Review reads from — this is what keeps modules 2 & 3 in sync.
    setReports((prev) => [report, ...prev]);
  }

  function handleUpdateReport(id, updates) {
    setReports((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
  }

  if (view === 'login') {
    return (
      <div className="container">
        <div className="login-card">
          <h1>Welcome</h1>

          <p className="subtitle">Report a concern or sign in</p>

          <label>Phone or Email</label>

          <input type="email" placeholder="you@example.com" />

          <label>Password</label>

          <input type="password" placeholder="••••••••" />
          <Button text="Sign In" type="signin-btn" onClick={enterApp} />

          <Button
            text="Register as community member"
            type="register-btn"
            onClick={enterApp}
          />
          <hr />

          <div className="verified-card">
            <div className="checkbox-area">
              <input type="checkbox" id="verified" />

              <div>
                <h3>Verified Professional?</h3>

                <p>Submit credentials for reviewer access</p>
              </div>
            </div>
          </div>

          <Button
            text="Continue anonymously"
            type="anonymous-btn"
            onClick={enterApp}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        active={activeTab}
        onNavigate={setActiveTab}
        onLogout={() => setView('login')}
      />

      <div className="main-content">
        {activeTab === 'report' && (
          <Report onSubmitReport={handleSubmitReport} />
        )}

        {activeTab === 'review' && (
          <CaseReview reports={reports} onUpdateReport={handleUpdateReport} />
        )}
      </div>
    </div>
  );
}
