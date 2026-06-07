// ============================================================
// Bill — sections (part 1): hero, what/why, features, how, example
// ============================================================

const Hero: React.FC = () => (
  <section id="home" className="sec hero">
    <div className="wrap">
      <div className="hero-top">
        <span className="kicker"><span className="no">◉</span> an AI duck for your group chat <span className="ln" /></span>
        <span className="cap">fig.01 — bill, your group’s treasurer</span>
      </div>
      <h1 className="display-xl reveal">Split the bill by<br /><span className="uline">just texting</span> about it.</h1>

      <div className="hero-duck-wrap">
        <div className="hero-actions reveal d1">
          <p className="lede">Bill’s a little AI duck that lives in your iMessage group chat and keeps the tab. Say what you spent like a normal person — it sorts out the rest.</p>
          <div className="row">
            <AddBill lg />
            <button className="tlink" onClick={() => scrollToId('how')}>see how it works <Ico n="arrow" /></button>
          </div>
          <div className="addr-pill"><span className="live" />{ADDR}</div>
          <div className="hero-meta">
            <div className="m"><div className="k">$0</div><div className="v">to start</div></div>
            <div className="m"><div className="k">0</div><div className="v">apps to install</div></div>
            <div className="m"><div className="k">1</div><div className="v">contact to add</div></div>
          </div>
        </div>

        <div className="hero-stage reveal d2">
          <Duck name="duck-hero-large" className="hero-bigduck bob-s" r={6} alt="Bill the duck" />
          <IPhone meta={HERO_META} lines={HERO_CHAT} className="hero-phone" />
        </div>
      </div>
    </div>
  </section>
);

const WhatWhy: React.FC = () => (
  <section className="sec">
    <div className="wrap">
      <div className="kicker reveal"><span className="no">—</span> what is bill <span className="ln" /></div>
      <div className="statement reveal d1" style={{ marginTop: 22 }}>
        <p className="big">Bill is the organized friend in the chat. It <b>listens for expenses</b>, keeps a running tab, and shows everyone where they stand — <b>without anyone leaving the conversation.</b></p>
      </div>
    </div>

    <Peeks />

    <div className="wrap" style={{ marginTop: 'clamp(20px,4vw,40px)' }}>
      <div className="two">
        <div className="reveal">
          <div className="kicker"><span className="no">—</span> why imessage</div>
          <h2 className="display-m" style={{ marginTop: 16, maxWidth: '14ch' }}>Your friends are already in the group chat.</h2>
          <p className="body-lg" style={{ marginTop: 18 }}>The trip is already being planned there. The dinner is already being argued about there. So Bill doesn’t make anyone download, sign up, or learn a new place — it just joins the thread.</p>
          <ul className="whylist">
            {[
              ['zero friction', 'A blue-bubble contact, not a new install. Everyone already has Messages.'],
              ['everyone’s already there', 'No chasing people to join an app — the whole group is in the chat.'],
              ['it feels like texting', 'Because it is. You talk to Bill the way you talk to your friends.'],
            ].map(([t, b]) => (
              <li key={t}><span className="wb">+</span><span><b>{t}</b> — {b}</span></li>
            ))}
          </ul>
        </div>
        <div className="reveal d2 two-art">
          <Duck name="duck-rotate-01" bob="slow" r={-8} alt="Bill" />
          <span className="cap">fig.02 — duck-rotate-01.png</span>
        </div>
      </div>
    </div>
  </section>
);

const Features: React.FC = () => (
  <section className="sec sec-line">
    <div className="wrap">
      <div className="kicker reveal"><span className="no">—</span> what bill does <span className="ln" /></div>
      <h2 className="display-l reveal d1" style={{ marginTop: 18, maxWidth: '16ch' }}>Splitting money, minus the spreadsheet energy.</h2>
      <div className="edlist reveal d1">
        {FEATURES.map((f) => (
          <div key={f.no} className="edrow">
            <div className="en">{f.no}</div>
            <div className="ec">
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
            <div className="ar"><Ico n="arrowR" style={{ width: 24, height: 24 }} /></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HowSteps: React.FC = () => (
  <section id="how" className="sec sec-line">
    <div className="wrap">
      <div className="kicker reveal"><span className="no">02</span> how it works <span className="ln" /></div>
      <h2 className="display-l reveal d1" style={{ marginTop: 18, maxWidth: '15ch' }}>Add a contact. Send a text. That’s the setup.</h2>
      <div className="howgrid reveal d1">
        {HOW_STEPS.map((s, i) => (
          <div key={s.title} className="howrow">
            <div className="hn">{String(i + 1).padStart(2, '0')}</div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
            <div className="hd"><Duck name={s.duck} bob="slow" r={i % 2 ? 5 : -5} alt={s.title} /></div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Example: React.FC = () => (
  <section className="sec">
    <div className="wrap">
      <div className="example">
        <div className="ex-copy reveal">
          <div className="kicker"><span className="no">—</span> a real conversation</div>
          <h2 className="display-m" style={{ marginTop: 16, maxWidth: '13ch' }}>This is what it actually looks like.</h2>
          <p className="body-lg" style={{ marginTop: 18 }}>Bill on the left in gray, your group in blue. Anyone can throw in an expense — notice how Bill checks before it logs, then hands over the whole tab when asked.</p>
          <div className="row" style={{ marginTop: 26, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <AddBill ink />
            <span className="try-line">try the magic words: <span className="kbd">show the bill</span></span>
          </div>
        </div>
        <div className="ex-phone reveal d1"><IPhone meta={FULL_META} lines={FULL_CHAT} /></div>
      </div>
    </div>
  </section>
);
