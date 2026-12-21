'use client';

import { useState } from 'react';
import Link from 'next/link';

const TABS = [
  { id: 'hero', label: 'Brand & Hero' },
  { id: 'stats', label: 'Stats & Partners' },
  { id: 'chargers', label: 'Chargers' },
  { id: 'vehicles', label: 'Vehicles' },
  { id: 'app', label: 'Features & App' },
  { id: 'testimonials', label: 'Testimonials & CTA' },
  { id: 'about', label: 'About & Business' },
  { id: 'footer', label: 'Footer' }
];

function normalizeImgSrc(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/')) {
    return url;
  }
  return `/${url}`;
}

function setAtPath(obj, pathArr, value) {
  const clone = structuredClone(obj);
  let cur = clone;
  for (let i = 0; i < pathArr.length - 1; i++) {
    cur = cur[pathArr[i]];
  }
  cur[pathArr[pathArr.length - 1]] = value;
  return clone;
}

function Field({ label, value = '', onChange, multiline = false, placeholder = '' }) {
  return (
    <label className="cms-field">
      <span className="cms-field__label">{label}</span>
      {multiline ? (
        <textarea
          className="cms-input cms-textarea"
          rows={3}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="cms-input"
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}

function ImageField({ label, value = '', onChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const preview = normalizeImgSrc(value);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Upload failed');
      }
      onChange(data.url);
    } catch (err) {
      setError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="cms-image-field">
      <span className="cms-field__label">{label}</span>
      <div className="cms-image-field__row">
        <div className="cms-image-field__preview">
          {preview ? (
            <img src={preview} alt={label} />
          ) : (
            <span>No image</span>
          )}
        </div>
        <div className="cms-image-field__controls">
          <input
            className="cms-input"
            type="text"
            value={value}
            placeholder="/assets/images/..."
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="cms-image-field__actions">
            <label className="btn btn--sm btn--outline cms-upload-btn">
              {uploading ? 'Uploading...' : 'Upload Image'}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
                onChange={handleFile}
                disabled={uploading}
                hidden
              />
            </label>
            {value && (
              <button
                type="button"
                className="btn btn--sm btn--outline"
                onClick={() => onChange('')}
              >
                Clear
              </button>
            )}
          </div>
          {error && <p className="cms-error">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export function CmsEditor({ initialContent }) {
  const [data, setData] = useState(initialContent);
  const [savedSnapshot, setSavedSnapshot] = useState(() => JSON.stringify(initialContent));
  const [activeTab, setActiveTab] = useState('hero');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const isDirty = JSON.stringify(data) !== savedSnapshot;

  function update(pathArr, value) {
    setData((prev) => setAtPath(prev, pathArr, value));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  }

  async function handleSave() {
    setSaving(true);
    setStatus({ type: 'idle', message: '' });
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      if (!res.ok || !result.ok) {
        throw new Error(result.error || 'Failed to save changes.');
      }
      setSavedSnapshot(JSON.stringify(data));
      setStatus({ type: 'success', message: 'Saved! Changes are now live.' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Save failed.' });
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setData(JSON.parse(savedSnapshot));
    setStatus({ type: 'idle', message: '' });
  }

  return (
    <div className="cms-shell">
      <header className="cms-topbar">
        <div className="container cms-topbar__inner">
          <div className="cms-topbar__brand">
            <span className="eyebrow">Content Manager</span>
            <h1>KOROL CMS</h1>
          </div>

          <div className="cms-topbar__actions">
            {status.message && (
              <span className={`cms-status cms-status--${status.type}`}>
                {status.message}
              </span>
            )}
            {!status.message && isDirty && (
              <span className="cms-status cms-status--dirty">Unsaved changes</span>
            )}
            <Link href="/" className="btn btn--sm btn--outline" target="_blank">
              View Site ↗
            </Link>
            <button
              type="button"
              className="btn btn--sm btn--outline"
              onClick={handleReset}
              disabled={!isDirty || saving}
            >
              Reset
            </button>
            <button
              type="button"
              className="btn btn--sm"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </header>

      <div className="container cms-layout">
        <nav className="cms-tabs" aria-label="CMS Sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`cms-tab${activeTab === tab.id ? ' is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <main className="cms-panel">
          {activeTab === 'hero' && (
            <div className="cms-section">
              <h2>Brand Identity</h2>
              <div className="cms-grid">
                <Field
                  label="Brand Name"
                  value={data.site.brandName}
                  onChange={(v) => update(['site', 'brandName'], v)}
                />
                <Field
                  label="Brand Tagline"
                  value={data.site.brandTagline}
                  onChange={(v) => update(['site', 'brandTagline'], v)}
                />
              </div>
              <ImageField
                label="Custom Logo Image (optional — leave empty for default KOROL SVG)"
                value={data.site.logoUrl}
                onChange={(v) => update(['site', 'logoUrl'], v)}
              />

              <h2>Home Hero</h2>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.home.hero.eyebrow}
                  onChange={(v) => update(['home', 'hero', 'eyebrow'], v)}
                />
                <Field
                  label="Headline"
                  value={data.home.hero.title}
                  onChange={(v) => update(['home', 'hero', 'title'], v)}
                />
              </div>
              <Field
                label="Subtitle"
                value={data.home.hero.subtitle}
                onChange={(v) => update(['home', 'hero', 'subtitle'], v)}
                multiline
              />
              <div className="cms-grid">
                <Field
                  label="Primary Button Label"
                  value={data.home.hero.button1Label}
                  onChange={(v) => update(['home', 'hero', 'button1Label'], v)}
                />
                <Field
                  label="Secondary Button Label"
                  value={data.home.hero.button2Label}
                  onChange={(v) => update(['home', 'hero', 'button2Label'], v)}
                />
              </div>
              <ImageField
                label="Hero Fallback Background Image"
                value={data.home.hero.bgImage}
                onChange={(v) => update(['home', 'hero', 'bgImage'], v)}
              />
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="cms-section">
              <h2>Network Stats</h2>
              <div className="cms-cards">
                {data.home.stats.map((stat, idx) => (
                  <div className="cms-card" key={idx}>
                    <h3>Stat 0{idx + 1}</h3>
                    <div className="cms-grid">
                      <Field
                        label="Value"
                        value={stat.value}
                        onChange={(v) => update(['home', 'stats', idx, 'value'], v)}
                      />
                      <Field
                        label="Label"
                        value={stat.label}
                        onChange={(v) => update(['home', 'stats', idx, 'label'], v)}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="cms-section-head">
                <h2>Partners Wheel</h2>
                <button
                  type="button"
                  className="btn btn--sm btn--outline"
                  onClick={() =>
                    update(
                      ['home', 'partners', 'items'],
                      [...data.home.partners.items, { name: 'New Partner', logoUrl: '', url: '' }]
                    )
                  }
                >
                  + Add Partner
                </button>
              </div>
              <div className="cms-grid">
                <Field
                  label="Partners Eyebrow"
                  value={data.home.partners.eyebrow}
                  onChange={(v) => update(['home', 'partners', 'eyebrow'], v)}
                />
                <Field
                  label="Partners Title"
                  value={data.home.partners.title}
                  onChange={(v) => update(['home', 'partners', 'title'], v)}
                />
              </div>
              <div className="cms-cards">
                {data.home.partners.items.map((partner, idx) => (
                  <div className="cms-card" key={idx}>
                    <div className="cms-card__head">
                      <h3>Partner {idx + 1}</h3>
                      <button
                        type="button"
                        className="cms-remove-btn"
                        onClick={() =>
                          update(
                            ['home', 'partners', 'items'],
                            data.home.partners.items.filter((_, i) => i !== idx)
                          )
                        }
                      >
                        Remove
                      </button>
                    </div>
                    <div className="cms-grid">
                      <Field
                        label="Name"
                        value={partner.name}
                        onChange={(v) => update(['home', 'partners', 'items', idx, 'name'], v)}
                      />
                      <Field
                        label="Website URL (optional)"
                        value={partner.url}
                        onChange={(v) => update(['home', 'partners', 'items', idx, 'url'], v)}
                      />
                    </div>
                    <ImageField
                      label="Partner Logo"
                      value={partner.logoUrl}
                      onChange={(v) => update(['home', 'partners', 'items', idx, 'logoUrl'], v)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'chargers' && (
            <div className="cms-section">
              <h2>Charging Stations Showcase</h2>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.home.chargingStations.eyebrow}
                  onChange={(v) => update(['home', 'chargingStations', 'eyebrow'], v)}
                />
                <Field
                  label="Title"
                  value={data.home.chargingStations.title}
                  onChange={(v) => update(['home', 'chargingStations', 'title'], v)}
                />
              </div>
              <Field
                label="Subtitle"
                value={data.home.chargingStations.subtitle}
                onChange={(v) => update(['home', 'chargingStations', 'subtitle'], v)}
                multiline
              />
              <div className="cms-cards">
                {data.home.chargingStations.items.map((item, idx) => (
                  <div className="cms-card" key={idx}>
                    <h3>Charger {idx + 1}</h3>
                    <div className="cms-grid">
                      <Field
                        label="Power (e.g. 240 kW)"
                        value={item.power}
                        onChange={(v) => update(['home', 'chargingStations', 'items', idx, 'power'], v)}
                      />
                      <Field
                        label="Title"
                        value={item.title}
                        onChange={(v) => update(['home', 'chargingStations', 'items', idx, 'title'], v)}
                      />
                    </div>
                    <Field
                      label="Description"
                      value={item.desc}
                      onChange={(v) => update(['home', 'chargingStations', 'items', idx, 'desc'], v)}
                      multiline
                    />
                    <ImageField
                      label="Charger Image"
                      value={item.imageUrl}
                      onChange={(v) => update(['home', 'chargingStations', 'items', idx, 'imageUrl'], v)}
                    />
                  </div>
                ))}
              </div>

              <h2>AC / DC Charging Solutions</h2>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.home.charging.eyebrow}
                  onChange={(v) => update(['home', 'charging', 'eyebrow'], v)}
                />
                <Field
                  label="Title"
                  value={data.home.charging.title}
                  onChange={(v) => update(['home', 'charging', 'title'], v)}
                />
              </div>
              <Field
                label="Subtitle"
                value={data.home.charging.subtitle}
                onChange={(v) => update(['home', 'charging', 'subtitle'], v)}
              />
              <div className="cms-cards">
                {data.home.charging.items.map((item, idx) => (
                  <div className="cms-card" key={idx}>
                    <h3>Solution {idx + 1}</h3>
                    <div className="cms-grid">
                      <Field
                        label="Title"
                        value={item.title}
                        onChange={(v) => update(['home', 'charging', 'items', idx, 'title'], v)}
                      />
                      <Field
                        label="Link Label"
                        value={item.linkLabel}
                        onChange={(v) => update(['home', 'charging', 'items', idx, 'linkLabel'], v)}
                      />
                    </div>
                    <Field
                      label="Description"
                      value={item.text}
                      onChange={(v) => update(['home', 'charging', 'items', idx, 'text'], v)}
                      multiline
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'vehicles' && (
            <div className="cms-section">
              <h2>EV Lineup</h2>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.vehicles.hero.eyebrow}
                  onChange={(v) => update(['vehicles', 'hero', 'eyebrow'], v)}
                />
                <Field
                  label="Title"
                  value={data.vehicles.hero.title}
                  onChange={(v) => update(['vehicles', 'hero', 'title'], v)}
                />
              </div>
              <Field
                label="Subtitle"
                value={data.vehicles.hero.subtitle}
                onChange={(v) => update(['vehicles', 'hero', 'subtitle'], v)}
                multiline
              />
              <div className="cms-cards">
                {data.vehicles.hero.items.map((vItem, idx) => (
                  <div className="cms-card" key={idx}>
                    <h3>Vehicle {idx + 1}: {vItem.name}</h3>
                    <div className="cms-grid">
                      <Field
                        label="Model Name"
                        value={vItem.name}
                        onChange={(v) => update(['vehicles', 'hero', 'items', idx, 'name'], v)}
                      />
                      <Field
                        label="Tag"
                        value={vItem.tag}
                        onChange={(v) => update(['vehicles', 'hero', 'items', idx, 'tag'], v)}
                      />
                    </div>
                    <Field
                      label="Description"
                      value={vItem.desc}
                      onChange={(v) => update(['vehicles', 'hero', 'items', idx, 'desc'], v)}
                      multiline
                    />
                    <ImageField
                      label="Vehicle Image"
                      value={vItem.imageUrl}
                      onChange={(v) => update(['vehicles', 'hero', 'items', idx, 'imageUrl'], v)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'app' && (
            <div className="cms-section">
              <h2>Why KOROL (Features)</h2>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.home.features.eyebrow}
                  onChange={(v) => update(['home', 'features', 'eyebrow'], v)}
                />
                <Field
                  label="Title"
                  value={data.home.features.title}
                  onChange={(v) => update(['home', 'features', 'title'], v)}
                />
              </div>
              <Field
                label="Subtitle"
                value={data.home.features.subtitle}
                onChange={(v) => update(['home', 'features', 'subtitle'], v)}
                multiline
              />
              <div className="cms-cards">
                {data.home.features.items.map((f, idx) => (
                  <div className="cms-card" key={idx}>
                    <h3>Feature 0{idx + 1}</h3>
                    <Field
                      label="Title"
                      value={f.title}
                      onChange={(v) => update(['home', 'features', 'items', idx, 'title'], v)}
                    />
                    <Field
                      label="Text"
                      value={f.text}
                      onChange={(v) => update(['home', 'features', 'items', idx, 'text'], v)}
                      multiline
                    />
                  </div>
                ))}
              </div>

              <h2>Korol App Showcase</h2>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.home.app.eyebrow}
                  onChange={(v) => update(['home', 'app', 'eyebrow'], v)}
                />
                <Field
                  label="Title"
                  value={data.home.app.title}
                  onChange={(v) => update(['home', 'app', 'title'], v)}
                />
              </div>
              <Field
                label="Subtitle"
                value={data.home.app.subtitle}
                onChange={(v) => update(['home', 'app', 'subtitle'], v)}
                multiline
              />
              <div className="cms-grid">
                <Field
                  label="Phone Card Eyebrow"
                  value={data.home.app.phoneEyebrow}
                  onChange={(v) => update(['home', 'app', 'phoneEyebrow'], v)}
                />
                <Field
                  label="Phone Card Title"
                  value={data.home.app.phoneTitle}
                  onChange={(v) => update(['home', 'app', 'phoneTitle'], v)}
                />
                <Field
                  label="Phone Station 1"
                  value={data.home.app.phoneDesc}
                  onChange={(v) => update(['home', 'app', 'phoneDesc'], v)}
                />
                <Field
                  label="Phone Station 2"
                  value={data.home.app.phoneStation}
                  onChange={(v) => update(['home', 'app', 'phoneStation'], v)}
                />
                <Field
                  label="Phone Station 3"
                  value={data.home.app.phoneStationType}
                  onChange={(v) => update(['home', 'app', 'phoneStationType'], v)}
                />
                <Field
                  label="Phone Button Label"
                  value={data.home.app.phoneButton}
                  onChange={(v) => update(['home', 'app', 'phoneButton'], v)}
                />
              </div>
            </div>
          )}

          {activeTab === 'testimonials' && (
            <div className="cms-section">
              <div className="cms-section-head">
                <h2>Testimonials</h2>
                <button
                  type="button"
                  className="btn btn--sm btn--outline"
                  onClick={() =>
                    update(
                      ['home', 'testimonials', 'items'],
                      [
                        ...data.home.testimonials.items,
                        { quote: 'New review...', initials: 'K', name: 'Customer', role: 'City', avatarUrl: '' }
                      ]
                    )
                  }
                >
                  + Add Testimonial
                </button>
              </div>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.home.testimonials.eyebrow}
                  onChange={(v) => update(['home', 'testimonials', 'eyebrow'], v)}
                />
                <Field
                  label="Title"
                  value={data.home.testimonials.title}
                  onChange={(v) => update(['home', 'testimonials', 'title'], v)}
                />
              </div>
              <div className="cms-cards">
                {data.home.testimonials.items.map((t, idx) => (
                  <div className="cms-card" key={idx}>
                    <div className="cms-card__head">
                      <h3>Review {idx + 1}</h3>
                      <button
                        type="button"
                        className="cms-remove-btn"
                        onClick={() =>
                          update(
                            ['home', 'testimonials', 'items'],
                            data.home.testimonials.items.filter((_, i) => i !== idx)
                          )
                        }
                      >
                        Remove
                      </button>
                    </div>
                    <Field
                      label="Quote"
                      value={t.quote}
                      onChange={(v) => update(['home', 'testimonials', 'items', idx, 'quote'], v)}
                      multiline
                    />
                    <div className="cms-grid">
                      <Field
                        label="Name"
                        value={t.name}
                        onChange={(v) => update(['home', 'testimonials', 'items', idx, 'name'], v)}
                      />
                      <Field
                        label="Role / City"
                        value={t.role}
                        onChange={(v) => update(['home', 'testimonials', 'items', idx, 'role'], v)}
                      />
                      <Field
                        label="Initials"
                        value={t.initials}
                        onChange={(v) => update(['home', 'testimonials', 'items', idx, 'initials'], v)}
                      />
                    </div>
                    <ImageField
                      label="Avatar Image (optional)"
                      value={t.avatarUrl}
                      onChange={(v) => update(['home', 'testimonials', 'items', idx, 'avatarUrl'], v)}
                    />
                  </div>
                ))}
              </div>

              <h2>Bottom CTA Section</h2>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.home.cta.eyebrow}
                  onChange={(v) => update(['home', 'cta', 'eyebrow'], v)}
                />
                <Field
                  label="Title"
                  value={data.home.cta.title}
                  onChange={(v) => update(['home', 'cta', 'title'], v)}
                />
              </div>
              <Field
                label="Subtitle"
                value={data.home.cta.subtitle}
                onChange={(v) => update(['home', 'cta', 'subtitle'], v)}
                multiline
              />
            </div>
          )}

          {activeTab === 'about' && (
            <div className="cms-section">
              <h2>About KOROL</h2>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.about.hero.eyebrow}
                  onChange={(v) => update(['about', 'hero', 'eyebrow'], v)}
                />
                <Field
                  label="Title"
                  value={data.about.hero.title}
                  onChange={(v) => update(['about', 'hero', 'title'], v)}
                />
              </div>
              <Field
                label="Subtitle"
                value={data.about.hero.subtitle}
                onChange={(v) => update(['about', 'hero', 'subtitle'], v)}
                multiline
              />
              <div className="cms-grid">
                <Field
                  label="Mission Eyebrow"
                  value={data.about.mission.eyebrow}
                  onChange={(v) => update(['about', 'mission', 'eyebrow'], v)}
                />
                <Field
                  label="Mission Title"
                  value={data.about.mission.title}
                  onChange={(v) => update(['about', 'mission', 'title'], v)}
                />
              </div>
              <Field
                label="Mission Text"
                value={data.about.mission.text}
                onChange={(v) => update(['about', 'mission', 'text'], v)}
                multiline
              />

              <h2>Business Partnerships</h2>
              <div className="cms-grid">
                <Field
                  label="Eyebrow"
                  value={data.business.hero.eyebrow}
                  onChange={(v) => update(['business', 'hero', 'eyebrow'], v)}
                />
                <Field
                  label="Title"
                  value={data.business.hero.title}
                  onChange={(v) => update(['business', 'hero', 'title'], v)}
                />
              </div>
              <Field
                label="Subtitle"
                value={data.business.hero.subtitle}
                onChange={(v) => update(['business', 'hero', 'subtitle'], v)}
                multiline
              />
            </div>
          )}

          {activeTab === 'footer' && (
            <div className="cms-section">
              <h2>Footer</h2>
              <div className="cms-grid">
                <Field
                  label="Brand Name"
                  value={data.footer.brand.name}
                  onChange={(v) => update(['footer', 'brand', 'name'], v)}
                />
                <Field
                  label="Tagline"
                  value={data.footer.brand.tagline}
                  onChange={(v) => update(['footer', 'brand', 'tagline'], v)}
                />
                <Field
                  label="Copyright Name"
                  value={data.footer.copyright.name}
                  onChange={(v) => update(['footer', 'copyright', 'name'], v)}
                />
                <Field
                  label="Legal / Location Line"
                  value={data.footer.copyright.legal}
                  onChange={(v) => update(['footer', 'copyright', 'legal'], v)}
                />
              </div>
              <ImageField
                label="Footer Logo Image (optional)"
                value={data.footer.brand.logoUrl}
                onChange={(v) => update(['footer', 'brand', 'logoUrl'], v)}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
