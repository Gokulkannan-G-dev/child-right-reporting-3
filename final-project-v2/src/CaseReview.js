import React, { useState } from 'react';
import './casereview.css';

const STATUS_OPTIONS = ['Pending', 'Under Review', 'Escalated', 'Resolved'];

function statusClass(status) {
  switch (status) {
    case 'Escalated':
      return 'badge badge-danger';
    case 'Under Review':
      return 'badge badge-warning';
    case 'Resolved':
      return 'badge badge-success';
    default:
      return 'badge badge-neutral';
  }
}

export default function CaseReview({ reports, onUpdateReport }) {
  const [selectedId, setSelectedId] = useState(
    reports.length > 0 ? reports[0].id : null
  );
  const [filter, setFilter] = useState('All');

  const selected = reports.find((r) => r.id === selectedId) || null;

  const visibleReports =
    filter === 'All' ? reports : reports.filter((r) => r.status === filter);

  function handleNotesChange(e) {
    onUpdateReport(selected.id, { notes: e.target.value });
  }

  function handleStatusChange(e) {
    onUpdateReport(selected.id, { status: e.target.value });
  }

  return (
    <div className="review-page">
      <div className="review-header">
        <h1>Case review queue</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="review-body">
        <div className="review-table-wrap">
          {visibleReports.length === 0 ? (
            <p className="empty-state">
              No cases yet. Submitted reports from the Report module will
              appear here automatically.
            </p>
          ) : (
            <table className="review-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Submitted</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {visibleReports.map((r) => (
                  <tr
                    key={r.id}
                    className={r.id === selectedId ? 'row-active' : ''}
                    onClick={() => setSelectedId(r.id)}
                  >
                    <td>{r.refCode}</td>
                    <td>{r.category}</td>
                    <td>{r.location || '—'}</td>
                    <td>{r.submittedAt}</td>
                    <td>
                      <span className={statusClass(r.status)}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {selected && (
          <div className="review-detail">
            <p className="detail-title">Case {selected.refCode}</p>

            <p className="detail-row">
              <span>Category</span>
              {selected.category}
            </p>
            <p className="detail-row">
              <span>Location</span>
              {selected.location || 'Not provided'}
            </p>
            <p className="detail-row">
              <span>Contact</span>
              {selected.contact || 'Anonymous'}
            </p>

            <div className="detail-divider" />

            <label>Description</label>
            <p className="detail-description">
              {selected.description || 'No description provided.'}
            </p>

            <label>Status</label>
            <select value={selected.status} onChange={handleStatusChange}>
              {STATUS_OPTIONS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <label>Internal notes</label>
            <textarea
              value={selected.notes || ''}
              onChange={handleNotesChange}
              placeholder="Add verification notes..."
            />
          </div>
        )}
      </div>
    </div>
  );
}
