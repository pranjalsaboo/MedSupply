export function Badge({ status, children }) {
  const map = {
    ok: 'badge-ok',
    low: 'badge-low',
    critical: 'badge-critical',
    available: 'badge-available',
    issued: 'badge-issued',
    'in-laundry': 'badge-in-laundry',
    online: 'badge-online',
    offline: 'badge-offline',
    warning: 'badge-warning',
    active: 'badge-active',
    inactive: 'badge-inactive',
  };

  const label =
    children ||
    String(status)
      .replace('-', ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase());

  return <span className={`badge ${map[status] || 'badge-muted'}`}>{label}</span>;
}

export function Modal({ title, onClose, children, footer }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

export function FlowStrip({ steps }) {
  return (
    <div className="flow-strip">
      {steps.map((step, i) => (
        <div key={step} style={{ display: 'contents' }}>
          {i > 0 && <span className="flow-arrow">→</span>}
          <div className="flow-step">
            <span>{i + 1}</span>
            {step}
          </div>
        </div>
      ))}
    </div>
  );
}
