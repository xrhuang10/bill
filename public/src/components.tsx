// ============================================================
// Bill — shared components (single page, editorial)
// ============================================================

type IcoName = 'arrow' | 'arrowR' | 'star' | 'mail' | 'ig' | 'x' | 'chat' | 'check';
const ICO: Record<IcoName, React.ReactNode> = {
  arrow: <path d="M7 17 17 7M9 7h8v8" />,
  arrowR: <path d="M5 12h14M13 6l6 6-6 6" />,
  star: <path d="m12 2.6 2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.2 6.2 20.4l1.2-6.5-4.8-4.5 6.5-.8L12 2.6Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2.6" /><path d="m3.5 6.5 8.5 6 8.5-6" /></>,
  ig: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" /></>,
  x: <path d="M4 4l16 16M20 4 4 20" />,
  chat: <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4 9 9 0 0 1-3.9-.9L3 20l1.1-3.4A8.4 8.4 0 1 1 21 11.5Z" />,
  check: <path d="m20 6-11 11-5-5" />,
};
const Ico: React.FC<{ n: IcoName; fill?: boolean } & Omit<React.SVGProps<SVGSVGElement>, 'fill'>> = ({ n, fill, ...r }) => (
  <svg viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'}
       strokeWidth={fill ? 0 : 1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...r}>{ICO[n]}</svg>
);

const prefersReduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const target = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 56);
  const start = window.scrollY;
  const dist = target - start;
  if (prefersReduced() || Math.abs(dist) < 4) { window.scrollTo(0, target); return; }
  const dur = Math.min(900, Math.max(380, Math.abs(dist) * 0.42));
  const ease = (p: number) => 1 - Math.pow(1 - p, 3);
  let t0 = 0;
  const step = (ts: number) => {
    if (!t0) t0 = ts;
    const p = Math.min(1, (ts - t0) / dur);
    window.scrollTo(0, start + dist * ease(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  // safety: if rAF is throttled (offscreen/headless), still land on target
  window.setTimeout(() => { if (Math.abs(window.scrollY - target) > 2) window.scrollTo(0, target); }, dur + 80);
}

// ---- duck image ----
const Duck: React.FC<{ name: string; alt?: string; bob?: boolean | 'slow'; r?: number; className?: string; style?: React.CSSProperties }> =
({ name, alt, bob, r, className = '', style }) => {
  const b = bob === 'slow' ? 'bob-s' : bob ? 'bob' : '';
  const st: React.CSSProperties = { ...(style || {}) };
  if (r) (st as Record<string, string>)['--r'] = `${r}deg`;
  return <img src={`assets/img/${name}.png`} alt={alt || 'Bill the duck'} loading="lazy" className={`${b} ${className}`} style={st} />;
};

// ---- CTA ----
const AddBill: React.FC<{ lg?: boolean; ink?: boolean; label?: string }> = ({ lg, ink, label = 'Add Bill to iMessage' }) => (
  <button className={`cta ${ink ? 'cta-ink' : ''} ${lg ? 'cta-lg' : ''}`} onClick={() => scrollToId('how')}>
    <Ico n="chat" fill style={{ width: 17, height: 17 }} />{label}
  </button>
);

// ---- nav ----
const SECTIONS: { id: string; label: string; no: string }[] = [
  { id: 'home', label: 'Home', no: '01' },
  { id: 'how', label: 'How it works', no: '02' },
  { id: 'stories', label: 'Stories', no: '03' },
  { id: 'say-hi', label: 'Say hi', no: '04' },
];

const Nav: React.FC = () => {
  const [active, setActive] = React.useState('home');
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mid = window.scrollY + window.innerHeight * 0.34;
        let cur = 'home';
        for (const s of SECTIONS) {
          const el = document.getElementById(s.id);
          if (el && el.offsetTop <= mid) cur = s.id;
        }
        setActive(cur);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  React.useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const go = (id: string) => { setOpen(false); scrollToId(id); };
  return (
    <>
      <nav className="nav">
        <div className="nav-in">
          <button className="brand" onClick={() => go('home')}>
            <Duck name="duck-logo" alt="Bill" />Bill<span className="dot">.</span>
          </button>
          <div className="nav-links">
            {SECTIONS.map((s) => (
              <a key={s.id} className={active === s.id ? 'on' : ''} onClick={() => go(s.id)}>{s.label}</a>
            ))}
          </div>
          <div className="nav-cta"><AddBill /></div>
          <button className={`burger ${open ? 'x' : ''}`} aria-label="Menu" onClick={() => setOpen((v) => !v)}><span /></button>
        </div>
      </nav>
      <div className={`mnav ${open ? 'open' : ''}`}>
        {SECTIONS.map((s) => (
          <a key={s.id} onClick={() => go(s.id)}><span className="mno">{s.no}</span>{s.label}</a>
        ))}
        <button className="cta cta-lg" onClick={() => go('how')}><Ico n="chat" fill style={{ width: 18, height: 18 }} />Add Bill to iMessage</button>
      </div>
    </>
  );
};

// ---- duck-head peek strip ----
const Peeks: React.FC = () => (
  <div className="peeks reveal" aria-hidden="true">
    {[1, 2, 1, 2, 1].map((v, i) => (
      <img key={i} className="ph" src={`assets/img/duck-peek-0${v}.png`} alt="" />
    ))}
  </div>
);

const Stars: React.FC<{ n: number }> = ({ n }) => (
  <div className="stars" aria-label={`${n} of 5`}>{Array.from({ length: 5 }).map((_, i) => <Ico key={i} n="star" fill={i < n} />)}</div>
);

// ---- footer ----
const Footer: React.FC = () => (
  <footer className="foot">
    <div className="foot-in">
      <div className="foot-top">
        <div className="foot-brandcol">
          <button className="brand" onClick={() => scrollToId('home')}><Duck name="duck-logo" alt="Bill" />Bill<span className="dot">.</span></button>
          <p className="foot-blurb">The friendly little duck that splits expenses right in your group chat. No app, no sign-up — just add and go.</p>
        </div>
        <div className="foot-col">
          <h5>The site</h5>
          <a onClick={() => scrollToId('home')}>What is Bill</a>
          <a onClick={() => scrollToId('how')}>How it works</a>
          <a onClick={() => scrollToId('stories')}>Stories</a>
          <a onClick={() => scrollToId('say-hi')}>Say hi</a>
        </div>
        <div className="foot-col">
          <h5>Get Bill</h5>
          <a onClick={() => scrollToId('how')}>Add to iMessage</a>
          <a onClick={() => scrollToId('say-hi')}>Early access</a>
          <a href="mailto:hello@bill.com">hello@bill.com</a>
        </div>
      </div>
      <div className="foot-word">
        <div className="giant">bill<span className="dot">.</span></div>
        <Duck name="duck-wave-goodbye" bob="slow" r={4} alt="Bill waving goodbye" />
      </div>
      <div className="foot-base">
        <span>© 2026 Bill — made for friends who hate doing math at dinner.</span>
        <div className="socials">
          <a onClick={() => scrollToId('say-hi')} aria-label="Instagram"><Ico n="ig" /></a>
          <a onClick={() => scrollToId('say-hi')} aria-label="X"><Ico n="x" /></a>
          <a href="mailto:hello@bill.com" aria-label="Email"><Ico n="mail" /></a>
        </div>
      </div>
    </div>
  </footer>
);

// ---- reveal-on-scroll (transitions can freeze in some capture contexts;
//      failsafe force-finalizes inline) ----
function useReveal() {
  React.useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.in)'));
    if (!els.length) return;
    let raf = 0;
    const check = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      for (let i = els.length - 1; i >= 0; i--) {
        const r = els[i].getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > -60) { els[i].classList.add('in'); els.splice(i, 1); }
      }
      if (!els.length) cleanup();
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(check); };
    const cleanup = () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
    const failsafe = window.setTimeout(() => {
      els.forEach((e) => { e.classList.add('in'); e.style.transition = 'none'; e.style.opacity = '1'; e.style.transform = 'none'; });
    }, 2600);
    return () => { cleanup(); clearTimeout(failsafe); cancelAnimationFrame(raf); };
  }, []);
}
