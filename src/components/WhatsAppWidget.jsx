'use client';

import { useState } from 'react';

// Replace with your official KOROL WhatsApp number (with country code, no + or spaces)
const WHATSAPP_NUMBER = '';

const QUICK_TOPICS = [
  'Install a KOROL EV Charger',
  'Fleet & B2B Partnership',
  '240 kW DC Fast Charging Info',
  'Technical Support'
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  const openWhatsApp = (text) => {
    const encoded = encodeURIComponent(text || 'Hi KOROL team, I would like to know more about your EV charging solutions.');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    openWhatsApp(message.trim());
    setMessage('');
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '12px',
        fontFamily: 'inherit'
      }}
    >
      {open && (
        <div
          style={{
            width: '320px',
            maxWidth: 'calc(100vw - 32px)',
            background: '#0d131a',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: '16px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.55)',
            overflow: 'hidden',
            color: '#f4f7fa'
          }}
          role="dialog"
          aria-label="KOROL WhatsApp Assistant"
        >
          <div
            style={{
              background: '#075e54',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: '15px' }}>KOROL EV Assistant</div>
              <div style={{ fontSize: '12px', opacity: 0.85 }}>Typically replies in minutes</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: '18px',
                cursor: 'pointer',
                lineHeight: 1
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '13px', color: '#b7c4d1', marginBottom: '4px' }}>
              Hi! How can we help you today? Pick a topic or send a message:
            </div>

            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => openWhatsApp(`Hi KOROL, I'm interested in: ${topic}`)}
                style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(37, 211, 102, 0.35)',
                  background: 'rgba(37, 211, 102, 0.08)',
                  color: '#e8fff1',
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                {topic} →
              </button>
            ))}

            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                style={{
                  flex: 1,
                  padding: '9px 12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  background: '#141c26',
                  color: '#fff',
                  fontSize: '13px',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '9px 14px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#25d366',
                  color: '#072412',
                  fontWeight: 600,
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                Send
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Chat on WhatsApp"
        style={{
          width: '58px',
          height: '58px',
          borderRadius: '50%',
          border: 'none',
          background: '#25d366',
          color: '#fff',
          boxShadow: '0 10px 28px rgba(37, 211, 102, 0.45)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.41zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.91 9.89zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
        </svg>
      </button>
    </div>
  );
}
