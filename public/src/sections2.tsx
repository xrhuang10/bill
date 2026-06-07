// ============================================================
// Bill — sections (part 2): faq, stories, before/after, contact
// ============================================================

const Faq: React.FC = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="sec sec-line">
      <div className="wrap">
        <div className="kicker reveal"><span className="no">—</span> good questions <span className="ln" /></div>
        <h2 className="display-l reveal d1" style={{ marginTop: 18, maxWidth: '15ch' }}>The stuff people ask before adding Bill.</h2>
        <div className="faq reveal d1">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`fitem ${isOpen ? 'open' : ''}`}>
                <div className="fq" role="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span className="fno">{String(i + 1).padStart(2, '0')}</span>
                  <span>{f.q}</span>
                  <span className="fpm" />
                </div>
                <div className="fa" style={{ maxHeight: isOpen ? 260 : 0 }}><p>{f.a}</p></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const markQuote = (quote: string, hi: string): React.ReactNode => {
  const idx = quote.indexOf(hi);
  if (idx < 0) return quote;
  return (<>{quote.slice(0, idx)}<span className="mk">{hi}</span>{quote.slice(idx + hi.length)}</>);
};

const Stories: React.FC = () => (
  <section id="stories" className="sec sec-line">
    <div className="wrap">
      <div className="kicker reveal"><span className="no">03</span> stories <span className="ln" /></div>
      <h2 className="display-l reveal d1" style={{ marginTop: 18, maxWidth: '16ch' }}>Real groups. Zero spreadsheets.</h2>
      <div className="storywrap reveal d1">
        {STORIES.map((s) => (
          <div key={s.group} className="story">
            <Duck name={s.react} className="sduck" bob="slow" alt={`${s.group} reaction`} />
            <div>
              <p className="sq">“{markQuote(s.quote, s.highlight)}”</p>
              <div className="smeta">
                <Stars n={s.stars} />
                <span className="gname">{s.group}</span>
                <span className="gsub">{s.meta}</span>
              </div>
            </div>
            <div className="metric">
              <div className="mv">{s.metric}</div>
              <div className="ml">{s.metricLabel}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BeforeAfter: React.FC = () => {
  const before = ['One person fronts the cash and quietly resents it', 'A notes-app list of “Tom $14, Dani $9” nobody trusts', 'The “hey did you ever Venmo me?” text two weeks later', 'Somebody has to open an app and type it all in'];
  const after = ['Expenses logged in the chat the moment they happen', 'One shared tab everyone can see and trust', '“Show the bill” settles every debate instantly', 'Nobody installs anything — it’s just in the chat'];
  return (
    <section className="sec">
      <div className="wrap">
        <div className="kicker reveal"><span className="no">—</span> before bill / after bill <span className="ln" /></div>
        <h2 className="display-m reveal d1" style={{ marginTop: 16, maxWidth: '18ch' }}>The same trip, two very different group chats.</h2>
        <div className="ba reveal d1">
          <div className="before">
            <h4>Before Bill</h4>
            <ul>{before.map((t) => <li key={t}><span className="b">×</span>{t}</li>)}</ul>
          </div>
          <div className="after">
            <h4>After Bill</h4>
            <ul>{after.map((t) => <li key={t}><span className="b">→</span>{t}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact: React.FC = () => {
  const [sent, setSent] = React.useState(false);
  const [f, setF] = React.useState({ name: '', email: '', message: '', heard: '' });
  const on = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF((p) => ({ ...p, [k]: e.target.value }));
  return (
    <section id="say-hi" className="sec sec-line">
      <div className="wrap">
        <div className="contact">
          <div className="cside reveal">
            <div className="kicker"><span className="no">04</span> say hi</div>
            <div className="big" style={{ marginTop: 16 }}>Questions, feedback, or want early access?</div>
            <p className="body-lg">Bill’s a good listener. Drop a note and a real human (plus one duck) will get back to you.</p>
            <a className="cmail" href="mailto:hello@bill.com">hello@bill.com</a>
            <div className="cnote"><span className="n">→</span><span>Want in early? Mention your friend group in the note — trips and roommates get first dibs.</span></div>
            <Duck name="duck-wave-goodbye" bob r={-4} alt="Bill waving" style={{ width: 150, marginTop: 28 }} />
          </div>

          {sent ? (
            <div className="cform reveal d1">
              <div className="cok">
                <Duck name="duck-celebrate" bob alt="Happy duck" />
                <h3>Quack received! 🎉</h3>
                <p className="body-lg">Thanks {f.name ? f.name.split(' ')[0] : 'friend'} — Bill will waddle back to you at <b style={{ color: 'var(--ink)' }}>{f.email || 'your inbox'}</b> soon.</p>
                <button className="tlink" onClick={() => { setSent(false); setF({ name: '', email: '', message: '', heard: '' }); }}>send another <Ico n="arrowR" /></button>
              </div>
            </div>
          ) : (
            <form className="cform reveal d1" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <div className="ffield"><label htmlFor="nm">Name</label><input id="nm" required value={f.name} onChange={on('name')} placeholder="your name" /></div>
              <div className="ffield"><label htmlFor="em">Email</label><input id="em" type="email" required value={f.email} onChange={on('email')} placeholder="you@example.com" /></div>
              <div className="ffield"><label htmlFor="ms">Message</label><textarea id="ms" required value={f.message} onChange={on('message')} placeholder="tell Bill everything" /></div>
              <div className="ffield"><label htmlFor="hd">How’d you hear about us? <span className="opt">(optional)</span></label>
                <select id="hd" value={f.heard} onChange={on('heard')}>
                  <option value="">pick one…</option>
                  <option>A friend’s group chat</option><option>Social media</option><option>Search</option><option>A trip that went sideways</option><option>Somewhere else</option>
                </select>
              </div>
              <button className="cta cta-lg" type="submit"><Ico n="mail" style={{ width: 18, height: 18 }} />Send to Bill</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
