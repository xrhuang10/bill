// ============================================================
// Bill — faithful iMessage recreation (blue is used ONLY here)
// ============================================================

// ---- small iOS icons ----
const IMChevron = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>);
const IMVideo = () => (<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2.5" y="6.5" width="13" height="11" rx="3.2" /><path d="M17 10.2l4.2-2.6c.5-.3 1.3 0 1.3.7v7.4c0 .7-.8 1-1.3.7L17 13.8z" /></svg>);
const IMMic = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></svg>);
const IMPlus = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 6v12M6 12h12" /></svg>);
const IMArrowUp = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V6M6.5 11.5L12 6l5.5 5.5" /></svg>);

// status-bar glyphs
const StatusGlyphs = () => (
  <div className="im-status-r">
    <svg className="im-cell" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
      <rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" />
      <rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0.5" width="3" height="11.5" rx="1" />
    </svg>
    <svg className="im-wifi" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true">
      <path d="M8 2.6c2.5 0 4.8 1 6.5 2.6l-1.4 1.5A7.3 7.3 0 0 0 8 5.6 7.3 7.3 0 0 0 2.9 6.7L1.5 5.2A9.4 9.4 0 0 1 8 2.6z" />
      <path d="M8 6.4c1.4 0 2.7.5 3.6 1.4l-1.5 1.5A3 3 0 0 0 8 8.4a3 3 0 0 0-2.1.9L4.4 7.8A5.1 5.1 0 0 1 8 6.4z" />
      <circle cx="8" cy="10.6" r="1.4" />
    </svg>
    <span className="im-batt"><i /></span>
  </div>
);

const Initial: React.FC<{ p: Person; size?: number }> = ({ p, size = 28 }) => {
  if (p.duck) return (
    <span className="im-ava im-ava-duck" style={{ width: size, height: size }}>
      <img src="assets/img/duck-logo.png" alt="Bill" />
    </span>
  );
  return (
    <span className="im-ava" style={{ width: size, height: size, background: p.color }}>
      {p.name.charAt(0)}
    </span>
  );
};

// ---- thread ----
const Thread: React.FC<{ lines: ChatLine[] }> = ({ lines }) => {
  const isMsg = (l?: ChatLine) => l && (l.kind === 'msg' || l.kind === 'receipt');
  const sameSender = (a?: ChatLine, b?: ChatLine) =>
    isMsg(a) && isMsg(b) && a!.side === b!.side &&
    (a!.side === 'out' || (a!.from?.name === b!.from?.name));

  return (
    <div className="im-thread">
      {lines.map((l, i) => {
        if (l.kind === 'date') {
          const [day, ...rest] = (l.text || '').split(' ');
          return <div key={i} className="im-date"><b>{day}</b> {rest.join(' ')}</div>;
        }
        const prev = lines[i - 1], next = lines[i + 1];
        const firstOfRun = !sameSender(l, prev);
        const lastOfRun = !sameSender(l, next);
        const showName = l.side === 'in' && firstOfRun && !!l.from;
        const fresh = firstOfRun && i > 1;

        if (l.kind === 'typing') return (
          <div key={i} className={`im-row in ${fresh ? 'fresh' : ''}`}>
            <div className="im-line">
              <div className="im-avaslot">{lastOfRun && l.from && <Initial p={l.from} />}</div>
              <div className="im-bubble in tail typing"><i /><i /><i /></div>
            </div>
          </div>
        );

        if (l.kind === 'receipt' && l.receipt) return (
          <div key={i} className={`im-row in ${fresh ? 'fresh' : ''}`}>
            {showName && l.from && <div className="im-name">{l.from.name}</div>}
            <div className="im-line">
              <div className="im-avaslot">{lastOfRun && l.from && <Initial p={l.from} />}</div>
              <div className="im-bubble in receipt">
                <div className="im-rc-h">{l.receipt.title}</div>
                {l.receipt.rows.map((r, j) => (
                  <div key={j} className="im-rc-row">
                    <span>{r.name}</span>
                    <span className={r.sign === 'pos' ? 'pos' : r.sign === 'neg' ? 'neg' : ''}>{r.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

        // regular message
        if (l.side === 'out') return (
          <div key={i} className={`im-row out ${fresh ? 'fresh' : ''}`}>
            <div className={`im-bubble out ${lastOfRun ? 'tail' : ''}`}>{l.text}</div>
          </div>
        );
        return (
          <div key={i} className={`im-row in ${fresh ? 'fresh' : ''}`}>
            {showName && l.from && <div className="im-name">{l.from.name}</div>}
            <div className="im-line">
              <div className="im-avaslot">{lastOfRun && l.from && <Initial p={l.from} />}</div>
              <div className={`im-bubble in ${lastOfRun ? 'tail' : ''}`}>{l.text}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---- whole phone ----
const IPhone: React.FC<{ meta: ChatMeta; lines: ChatLine[]; className?: string }> = ({ meta, lines, className = '' }) => (
  <div className={`iphone ${className}`}>
    <div className="iphone-screen">
      <div className="im-island" />
      <div className="im-status">
        <span className="im-time">9:41</span>
        <StatusGlyphs />
      </div>

      <div className="im-header">
        <div className="im-back"><IMChevron /><span className="im-badge">3</span></div>
        <div className="im-who">
          <div className="im-avacluster">
            {meta.avatars.map((p, i) => (
              <span key={i} className="im-clusterav" style={{ zIndex: 10 - i, marginLeft: i ? -10 : 0 }}>
                <Initial p={p} size={30} />
              </span>
            ))}
          </div>
          <div className="im-title">{meta.name} <span className="im-tchev">›</span></div>
        </div>
        <div className="im-ft"><IMVideo /></div>
      </div>

      <Thread lines={lines} />

      <div className="im-composer">
        <button className="im-plus" aria-label="Apps"><IMPlus /></button>
        <div className="im-field">
          <span className="im-ph">iMessage</span>
          <span className="im-micbtn"><IMMic /></span>
        </div>
      </div>
      <div className="im-homebar" />
    </div>
  </div>
);
