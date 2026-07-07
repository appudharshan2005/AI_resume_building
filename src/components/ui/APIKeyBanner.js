import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Loader, ExternalLink, X } from 'lucide-react';
import { testAPIKey } from '../../utils/gemini';

export default function APIKeyBanner() {
  const [status, setStatus] = useState('idle'); // idle | testing | ok | error
  const [msg, setMsg]       = useState('');
  const [dismissed, setDismissed] = useState(false);

  // Read the key at render time
  const key = process.env.REACT_APP_GEMINI_API_KEY || '';
  const hasKey = key.trim() !== '' && key.trim() !== 'your_gemini_api_key_here';

  // If key is present and user hasn't triggered a test, show nothing
  if (hasKey && status === 'idle') return null;
  // If dismissed, show nothing
  if (dismissed) return null;

  const handleTest = async () => {
    setStatus('testing');
    setMsg('');
    try {
      const reply = await testAPIKey();
      setStatus('ok');
      setMsg(reply || 'Gemini AI is connected and working!');
    } catch (e) {
      setStatus('error');
      setMsg(e.message);
    }
  };

  const BG    = { idle:'#1c1400', testing:'#0f172a', ok:'#052e16', error:'#1c0808' };
  const BORD  = { idle:'#ca8a04', testing:'#334155', ok:'#16a34a', error:'#dc2626' };
  const ICON  = { idle:'#fbbf24', testing:'#94a3b8', ok:'#4ade80', error:'#f87171' };
  const TEXT  = { idle:'#fef3c7', testing:'#cbd5e1', ok:'#dcfce7', error:'#fee2e2' };

  return (
    <div style={{
      background: BG[status], border: `1px solid ${BORD[status]}`,
      borderRadius: 10, padding: '14px 16px', marginBottom: 20,
      display: 'flex', alignItems: 'flex-start', gap: 12,
    }}>
      {/* Icon */}
      <div style={{ flexShrink: 0, marginTop: 2, color: ICON[status] }}>
        {status === 'testing' ? <Loader size={16} className="spinner" /> :
         status === 'ok'      ? <CheckCircle size={16} /> :
                                <AlertTriangle size={16} />}
      </div>

      {/* Body */}
      <div style={{ flex: 1, minWidth: 0 }}>

        {/* No key detected */}
        {!hasKey && status === 'idle' && (
          <>
            <div style={{ fontWeight: 700, fontSize: 13, color: TEXT.idle, marginBottom: 6 }}>
              ⚠️ Gemini API Key Not Found — AI Features Disabled
            </div>
            <div style={{ fontSize: 12, color: TEXT.idle, opacity: 0.9, lineHeight: 1.7, marginBottom: 10 }}>
              To enable AI features, follow these steps:
            </div>
            <ol style={{ fontSize: 12, color: TEXT.idle, paddingLeft: 18, lineHeight: 2, marginBottom: 12 }}>
              <li>Go to <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer"
                style={{ color: '#fbbf24', fontWeight: 600 }}>aistudio.google.com/apikey</a> and create a free key</li>
              <li>In your project root, create a file named <code style={{ background: 'rgba(255,255,255,0.12)', padding: '1px 6px', borderRadius: 3 }}>.env</code></li>
              <li>Paste this line into it:<br />
                <code style={{ background: 'rgba(255,255,255,0.12)', padding: '3px 8px', borderRadius: 4, display: 'inline-block', marginTop: 4 }}>
                  REACT_APP_GEMINI_API_KEY=your_key_here
                </code>
              </li>
              <li>Stop the app and run <code style={{ background: 'rgba(255,255,255,0.12)', padding: '1px 6px', borderRadius: 3 }}>npm start</code> again</li>
            </ol>
            <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#ca8a04',
                color: '#fff', borderRadius: 6, padding: '7px 14px', fontSize: 12,
                fontWeight: 700, textDecoration: 'none' }}>
              Get Free API Key <ExternalLink size={11} />
            </a>
          </>
        )}

        {/* Key found, user clicked Test */}
        {hasKey && status === 'idle' && null}

        {/* Testing */}
        {status === 'testing' && (
          <div style={{ fontSize: 13, color: TEXT.testing }}>Testing Gemini connection…</div>
        )}

        {/* Success */}
        {status === 'ok' && (
          <div style={{ fontSize: 13, fontWeight: 600, color: TEXT.ok }}>✅ {msg}</div>
        )}

        {/* Error */}
        {status === 'error' && (
          <>
            <div style={{ fontWeight: 700, fontSize: 13, color: TEXT.error, marginBottom: 6 }}>
              AI Connection Failed
            </div>
            <pre style={{
              fontSize: 11, color: TEXT.error, whiteSpace: 'pre-wrap',
              margin: '0 0 10px', fontFamily: 'monospace', lineHeight: 1.6,
              background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: 6,
            }}>{msg}</pre>
            <div style={{ fontSize: 12, color: TEXT.error, marginBottom: 10, opacity: 0.85 }}>
              Make sure: .env file exists in project root → REACT_APP_GEMINI_API_KEY=your_key → then <code>npm start</code>
            </div>
            <button onClick={handleTest} disabled={status === 'testing'}
              style={{ background: '#dc2626', color: '#fff', border: 'none',
                borderRadius: 6, padding: '6px 14px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
              Retry
            </button>
          </>
        )}
      </div>

      {/* Dismiss */}
      <button onClick={() => setDismissed(true)}
        style={{ background: 'none', border: 'none', color: ICON[status], cursor: 'pointer', padding: 2, flexShrink: 0 }}>
        <X size={14} />
      </button>
    </div>
  );
}
