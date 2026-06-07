// ============================================================
// Bill — app root (single scrolling page)
// ============================================================

const PAL_ORANGE = ['#F2913D', '#C9691A', '#211608', '#FBE6CF'];
const PAL_MARIGOLD = ['#F4A93C', '#C8780F', '#241803', '#FCEAC9'];
const PAL_CORAL = ['#F47B5E', '#CF4C2C', '#2A1009', '#FBE0D6'];
const PAL_BUBBLE = ['#F07AA6', '#CC3F73', '#2A0E1A', '#FBE0EC'];

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": ["#F2913D", "#C9691A", "#211608", "#FBE6CF"],
  "motion": "Playful"
}/*EDITMODE-END*/;

const App: React.FC = () => {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  useReveal();

  React.useEffect(() => {
    const [a, deep, ink, soft] = t.accent;
    const r = document.documentElement.style;
    r.setProperty('--accent', a);
    r.setProperty('--accent-deep', deep);
    r.setProperty('--accent-ink', ink);
    r.setProperty('--accent-soft', soft);
  }, [t.accent]);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-motion', t.motion === 'Calm' ? 'calm' : 'lively');
  }, [t.motion]);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhatWhy />
        <Features />
        <HowSteps />
        <Example />
        <Faq />
        <Stories />
        <BeforeAfter />
        <Contact />
      </main>
      <Footer />
      <TweaksPanel title="Tweaks">
        <TweakSection label="Brand" />
        <TweakColor label="Accent" value={t.accent}
          options={[PAL_ORANGE, PAL_MARIGOLD, PAL_CORAL, PAL_BUBBLE]}
          onChange={(v: string[]) => setTweak('accent', v)} />
        <TweakSection label="Motion" />
        <TweakRadio label="Duck energy" value={t.motion}
          options={['Playful', 'Calm']}
          onChange={(v: string) => setTweak('motion', v)} />
      </TweaksPanel>
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
