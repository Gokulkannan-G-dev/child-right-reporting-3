import React, { useState } from 'react';
import './report.css';
import Button from './Button';

export default function Report({ onSubmitReport }) {
  const [category, setCategory] = useState('Neglect');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState('');

  function handleTagLocation() {
    if (!navigator.geolocation) {
      setLocation('Location not supported on this device');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
      },
      () => setLocation('Unable to fetch location')
    );
  }

  function handleFileChange(e) {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    }
  }

  function generateRefCode() {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `CR-${random}`;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const code = generateRefCode();

    onSubmitReport({
      id: code,
      refCode: code,
      category,
      location,
      description,
      contact,
      fileName,
      status: 'Pending',
      notes: '',
      submittedAt: new Date().toLocaleDateString(),
    });

    setRefCode(code);
    setSubmitted(true);
  }

  function handleNewReport() {
    setCategory('Neglect');
    setLocation('');
    setDescription('');
    setFileName('');
    setContact('');
    setSubmitted(false);
    setRefCode('');
  }

  if (submitted) {
    return (
      <div className="report-container">
        <div className="report-card confirm-card">
          <h1>Report submitted</h1>
          <p className="subtitle">
            Thank you for speaking up. Your report has been received.
          </p>

          <div className="ref-box">
            <p className="ref-label">Your reference code</p>
            <p className="ref-code">{refCode}</p>
            <p className="ref-hint">
              Save this code to track the status of your report. It does
              not reveal your identity.
            </p>
          </div>

          <Button
            text="Submit another report"
            type="register-btn"
            onClick={handleNewReport}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="report-container">
      <div className="report-card">
        <h1>Report a concern</h1>
        <p className="subtitle">Your identity stays private</p>

        <form onSubmit={handleSubmit}>
          <div className="report-grid">
            <div className="form-col">
              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Neglect</option>
                <option>Abuse</option>
                <option>Child labor</option>
                <option>Educational issue</option>
                <option>Other</option>
              </select>

              <label>Location</label>
              <div className="location-row" onClick={handleTagLocation}>
                <span className="location-icon">📍</span>
                <span className="location-text">
                  {location || 'Tap to tag current location'}
                </span>
              </div>

              <label>Description</label>
              <textarea
                placeholder="Describe what you observed..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="form-col">
              <label>Attachments</label>
              <label className="dropzone" htmlFor="report-file">
                <span className="dropzone-icon">⬆</span>
                <span className="dropzone-text">
                  {fileName || 'Click to upload photo or document'}
                </span>
              </label>
              <input
                id="report-file"
                type="file"
                accept="image/*,.pdf,.doc,.docx"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />

              <label>Contact (optional)</label>
              <input
                type="text"
                placeholder="Email or phone for status updates"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />

              <div className="privacy-note">
                We remove identifying file metadata automatically. Contact
                info is only used to send you status updates.
              </div>

              <Button text="Submit report" type="signin-btn" htmlType="submit" />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
