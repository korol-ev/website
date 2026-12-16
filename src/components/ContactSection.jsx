'use client';

import { useState } from 'react';

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  workEmail: '',
  organisation: '',
  partnerType: 'Fleet Operator',
  projectDetails: ''
};

export function ContactSection({ cta, vehiclesCtaSubtitle, formCopy }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ state: 'submitting', message: '' });

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const payload = await res.json();
      if (!res.ok || !payload.ok) {
        throw new Error(payload.error || 'Unable to submit enquiry.');
      }
      setStatus({
        state: 'success',
        message: 'Thank you for your enquiry. Our partnership team will respond shortly.'
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        state: 'error',
        message: err.message || 'Something went wrong. Please try again.'
      });
    }
  }

  return (
    <section className="section section--band" id="contact">
      <div className="container business-grid">
        <div className="reveal">
          <span className="eyebrow">{cta.eyebrow}</span>
          <h2>{cta.title}</h2>
          <p className="sub">{cta.subtitle}</p>
          <div style={{ marginTop: '28px', color: 'var(--txt-2)', fontSize: '.94rem', lineHeight: 1.75 }}>
            <p>{vehiclesCtaSubtitle}</p>
          </div>
        </div>

        <div className="enquiry-card reveal">
          <span className="eyebrow">{formCopy.eyebrow}</span>
          <h3 style={{ marginBottom: '22px' }}>{formCopy.title}</h3>
          <form id="businessForm" onSubmit={handleSubmit}>
            <div className="form-row">
              <div>
                <label className="sr-only" htmlFor="firstName">First name</label>
                <input
                  className="form-field"
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="sr-only" htmlFor="lastName">Last name</label>
                <input
                  className="form-field"
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <label className="sr-only" htmlFor="workEmail">Work email</label>
            <input
              className="form-field"
              id="workEmail"
              name="workEmail"
              type="email"
              placeholder="Work email"
              value={form.workEmail}
              onChange={handleChange}
              required
            />

            <label className="sr-only" htmlFor="organisation">Company / Organisation</label>
            <input
              className="form-field"
              id="organisation"
              name="organisation"
              type="text"
              placeholder="Company / Organisation"
              value={form.organisation}
              onChange={handleChange}
            />

            <label className="sr-only" htmlFor="partnerType">Partnership type</label>
            <select
              className="form-field"
              id="partnerType"
              name="partnerType"
              value={form.partnerType}
              onChange={handleChange}
            >
              <option value="Fleet Operator">Fleet Operator</option>
              <option value="Site Owner">Site Owner</option>
              <option value="Distributor">Distributor</option>
              <option value="Deployment Partner">Deployment Partner</option>
              <option value="Other">Other</option>
            </select>

            <label className="sr-only" htmlFor="projectDetails">Project details</label>
            <textarea
              className="form-field"
              id="projectDetails"
              name="projectDetails"
              placeholder="Project details..."
              value={form.projectDetails}
              onChange={handleChange}
            />

            <button type="submit" className="btn btn--block" disabled={status.state === 'submitting'}>
              {status.state === 'submitting'
                ? 'Sending…'
                : status.state === 'success'
                ? "✓ Received — we'll be in touch"
                : 'Submit Enquiry'}
            </button>

            <div
              className="form-status"
              role="status"
              aria-live="polite"
              style={status.state === 'error' ? { color: '#ff6b6b' } : undefined}
            >
              {status.message}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
