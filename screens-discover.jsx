/* BGA IRL Companion — screens-discover.jsx
   S1 Game page · S2 Ellipse ("a few moments later") · S3 Post-game.
   Each screen receives { go, toast, state, update }. */

/* shared scroll body */
function ScreenScroll({ children, pad = 20, style = {} }) {
  return (
    <div className="scroll" style={{
      flex: 1, overflowY: 'auto', overflowX: 'hidden',
      padding: pad, ...style,
    }}>{children}</div>
  );
}

/* compact top header (wordmark) */
function TopBar({ left, title, right, titleColor = 'var(--primary)' }) {
  return (
    <div style={{
      flex: 'none', display: 'flex', alignItems: 'center', gap: 10,
      padding: '14px 16px', borderBottom: '2px solid var(--ink)', background: 'var(--bg)',
    }}>
      <div style={{ width: 40, display: 'flex' }}>{left}</div>
      <div style={{
        flex: 1, fontFamily: 'var(--font-headline)', fontWeight: 800,
        fontStyle: 'italic', fontSize: 19, letterSpacing: '-0.02em',
        color: titleColor, textAlign: 'left',
      }}>{title}</div>
      <div style={{ width: 40, display: 'flex', justifyContent: 'flex-end' }}>{right}</div>
    </div>
  );
}

const plainIconBtn = {
  width: 40, height: 40, border: 'none', background: 'transparent',
  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
};

/* ============================== S1 — GAME PAGE ============================== */
const TTR_PHOTOS = [
  { src: 'images/ttr-3-back-cut.png', alt: 'Ticket to Ride box back' },
  { src: 'images/ttr-1-box-cut.png',   alt: 'Ticket to Ride box front' },
  { src: 'images/ttr-2-board-cut.png', alt: 'Ticket to Ride board and components' },
];

function PhotoCarousel({ photos, height = 230 }) {
  const [i, setI] = useState(0);
  const startX = useRef(null);
  const n = photos.length;
  const go = (next) => setI((c) => (c + next + n) % n);
  const onDown = (e) => { startX.current = (e.touches ? e.touches[0].clientX : e.clientX); };
  const onUp = (e) => {
    if (startX.current == null) return;
    const x = (e.changedTouches ? e.changedTouches[0].clientX : e.clientX);
    const dx = x - startX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    startX.current = null;
  };
  return (
    <div>
      <div
        onPointerDown={onDown} onPointerUp={onUp}
        style={{
          position: 'relative', height, borderRadius: 'var(--radius-lg)', overflow: 'hidden',
          background: 'transparent',
          touchAction: 'pan-y',
        }}>
        {/* track */}
        <div style={{ display: 'flex', height: '100%', width: `${n * 100}%`,
          transform: `translateX(-${i * (100 / n)}%)`, transition: 'transform 320ms cubic-bezier(.4,1,.4,1)' }}>
          {photos.map((p, idx) => (
            <div key={p.src} style={{ width: `${100 / n}%`, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14, position: 'relative' }}>
              <div style={{
                position: 'absolute', bottom: 18, left: '50%', transform: 'translateX(-62%)',
                width: '56%', height: 26, borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(28,24,21,0.42) 0%, rgba(28,24,21,0.22) 50%, rgba(28,24,21,0) 76%)',
                filter: 'blur(4px)', pointerEvents: 'none', zIndex: 0,
              }} />
              <img src={p.src} alt={p.alt} draggable={false}
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', userSelect: 'none', pointerEvents: 'none', position: 'relative', zIndex: 1 }} />
            </div>
          ))}
        </div>
        {/* arrows */}
        <button onClick={() => go(-1)} aria-label="Previous photo" style={{ ...carouselArrow, left: 10 }}>
          <Icon name="chevron-left" size={22} stroke="var(--ink)" strokeWidth={2.6} />
        </button>
        <button onClick={() => go(1)} aria-label="Next photo" style={{ ...carouselArrow, right: 10 }}>
          <Icon name="chevron-right" size={22} stroke="var(--ink)" strokeWidth={2.6} />
        </button>
      </div>
      {/* dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12 }}>
        {photos.map((p, d) => (
          <button key={p.src} onClick={() => setI(d)} aria-label={`Go to photo ${d + 1}`} style={{
            width: d === i ? 22 : 10, height: 10, padding: 0, cursor: 'pointer',
            background: d === i ? 'var(--primary)' : 'var(--neutral-300)',
            border: '2px solid var(--ink)', borderRadius: 999, transition: 'width 200ms ease, background 200ms ease',
          }} />
        ))}
      </div>
    </div>
  );
}

const carouselArrow = {
  position: 'absolute', top: '50%', transform: 'translateY(-50%)',
  width: 38, height: 38, cursor: 'pointer',
  background: 'transparent', border: 'none', boxShadow: 'none',
  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
};

const QUOTES = [
  { initials: 'MM', user: '@MeepleMaster', bg: 'var(--primary)',
    quote: 'The routes get tense fast, every card you draw feels like a tiny gamble.' },
  { initials: 'RB', user: '@RailBaron', bg: 'var(--tertiary)',
    quote: 'Easiest game to teach newcomers. We played three rounds back to back.' },
  { initials: 'CB', user: '@CardsOrBust', bg: 'var(--session-blue)',
    quote: 'Perfect gateway game. Light enough for family, sharp enough for me.' },
];

function GamePageScreen({ go, toast }) {
  return (
    <ScreenScroll pad={0}>
      {/* back to catalog + brand wordmark */}
      <div style={{
        flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 20px 0',
      }}>
        <BackButton onClick={() => go('feed')} label="Back to catalog" />
        <BgaLogo height={24} />
      </div>
      {/* hero */}
      <div style={{ padding: '12px 20px 0' }}>
        <PhotoCarousel photos={TTR_PHOTOS} height={230} />
      </div>

      <div style={{ padding: '18px 20px 28px' }}>
        <div style={{ marginBottom: 12 }}>
          <Badge tone="red" tilt>Try before you buy!</Badge>
        </div>
        <h1 style={{ margin: '0 0 14px', fontSize: 38, lineHeight: 0.98 }}>Ticket to Ride</h1>

        {/* stats row */}
        <div style={{
          display: 'flex', alignItems: 'stretch',
          border: 'var(--border-sketch)', borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-sticker-sm)', background: 'var(--surface)',
          overflow: 'hidden',
        }}>
          {[
            { icon: 'users', v: '2–5', l: 'Players' },
            { icon: 'clock', v: '45–90', l: 'Minutes' },
            { icon: 'gauge', v: 'Easy–Mid', l: 'Difficulty' },
          ].map((s, i) => (
            <div key={s.l} style={{
              flex: 1, padding: '14px 6px', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 5,
              borderLeft: i ? '2px solid var(--ink)' : 'none',
            }}>
              <Icon name={s.icon} size={20} stroke="var(--tertiary)" strokeWidth={2.2} />
              <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 16, color: 'var(--fg1)' }}>{s.v}</span>
              <span style={{ fontFamily: 'var(--font-label)', fontSize: 9.5, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg3)' }}>{s.l}</span>
            </div>
          ))}
        </div>

        {/* primary CTA */}
        <div style={{ marginTop: 18 }}>
          <SketchButton variant="blue" size="lg" full iconRight="arrow-right" onClick={() => go('ellipse')}>
            Try online for free
          </SketchButton>
        </div>
      </div>

      {/* ===== Dark torn section: reviews + FAQ ===== */}
      <div style={{
        position: 'relative', background: 'var(--ink)', color: '#fff',
        padding: '44px 20px 48px',
        clipPath: 'polygon(0 17px, 6% 4px, 13% 18px, 20% 6px, 27% 20px, 35% 5px, 43% 17px, 52% 3px, 60% 19px, 68% 7px, 76% 18px, 84% 4px, 92% 16px, 100% 9px, 100% 100%, 0 100%)',
      }}>
        {/* quotes */}
        <h2 style={{ fontSize: 19, margin: '6px 0 14px', color: '#fff' }}>What our star players say</h2>
        <div className="scroll" style={{
          display: 'flex', gap: 14, overflowX: 'auto',
          margin: '0 -20px', padding: '6px 20px 10px',
        }}>
          {QUOTES.map((q) => (
            <div key={q.user} style={{
              flex: 'none', width: 244, background: 'var(--surface)',
              border: 'var(--border-sketch)', boxShadow: 'var(--shadow-sticker-sm)',
              borderRadius: 'var(--radius-md)', padding: 15,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <Avatar initials={q.initials} size={36} bg={q.bg} />
                <span style={{ fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 13, color: 'var(--fg1)' }}>{q.user}</span>
              </div>
              <p style={{ margin: 0, fontStyle: 'italic', fontSize: 14.5, lineHeight: 1.5, color: 'var(--fg2)' }}>“{q.quote}”</p>
            </div>
          ))}
        </div>

        {/* frequent questions link */}
        <button onClick={() => toast('Opening forum…', 'message-circle')} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: '14px 2px 4px',
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 14, color: 'var(--secondary)',
        }}>
          Frequent questions
          <Icon name="arrow-right" size={16} stroke="var(--secondary)" strokeWidth={2.4} />
        </button>
      </div>
    </ScreenScroll>
  );
}

/* ============================== S2 — ELLIPSE ============================== */
function EllipseScreen({ go }) {
  const [showCta, setShowCta] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShowCta(true), 2000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="speckle" style={{
      flex: 1, background: 'var(--session-blue)', position: 'relative',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 32, gap: 26, textAlign: 'center',
    }}>
      {/* shared back arrow — quit the test session */}
      <BackButton onClick={() => go('game-page')} label="Quit test session"
        style={{ position: 'absolute', top: 16, left: 16 }} />
      <Badge tone="red" tilt style={{ fontSize: 12 }}>Test Session</Badge>
      <h1 style={{ color: '#fff', fontSize: 38, lineHeight: 1.05, margin: 0, maxWidth: 280 }}>
        A few moments later…
      </h1>
      <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{
            width: 16, height: 16, borderRadius: '50%', background: '#fff',
            animation: 'pulseDot 1.4s ease-in-out infinite',
            animationDelay: `${i * 0.2}s`,
          }} />
        ))}
      </div>
      <div style={{ height: 70, display: 'flex', alignItems: 'center' }}>
        {showCta && (
          <div style={{ animation: 'springPop 420ms cubic-bezier(.22,1.3,.4,1)' }}>
            <SketchButton variant="outline" size="lg" iconRight="arrow-right" onClick={() => go('post-game')}>
              I'm done playing
            </SketchButton>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================== S3 — POST-GAME ============================== */
function PostGameScreen({ go, toast }) {
  return (
    <div className="speckle" style={{
      flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column',
      background: 'var(--session-blue)', position: 'relative',
    }}>
      {/* shared back arrow — quit the test session */}
      <BackButton onClick={() => go('game-page')} label="Quit test session"
        style={{ position: 'absolute', top: 16, left: 16, zIndex: 4 }} />
     <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '32px 24px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: 6 }}>
        <Badge tone="white" pill style={{ fontSize: 11 }}>Test session complete</Badge>
      </div>
      <h1 style={{ color: '#fff', fontSize: 46, textAlign: 'center', margin: '14px 0 24px', lineHeight: 0.95 }}>
        Well played!
      </h1>

      {/* score card */}
      <div style={{
        background: '#fff', border: 'var(--border-sketch)', boxShadow: 'var(--shadow-sticker)',
        borderRadius: 'var(--radius-lg)', padding: '24px 20px', textAlign: 'center', marginBottom: 22,
      }}>
        <div style={{ fontFamily: 'var(--font-label)', fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--fg3)' }}>Final score</div>
        <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 64, color: 'var(--primary)', lineHeight: 1, margin: '4px 0 10px', letterSpacing: '-0.02em' }}>2450</div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--fg2)', fontSize: 14.5 }}>
          <Icon name="star" size={17} stroke="var(--ink)" fill="var(--ink)" strokeWidth={1.5} />
          Top 5% of testers this week
        </div>
      </div>

      {/* premium discount banner */}
      <div style={{
        background: 'var(--secondary)', border: 'var(--border-sketch)', boxShadow: 'var(--shadow-sticker-sm)',
        borderRadius: 'var(--radius-md)', padding: '14px 16px', marginBottom: 22,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <Icon name="lock" size={20} stroke="var(--ink)" strokeWidth={2.2} />
        <span style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 12.5, color: 'var(--ink)', letterSpacing: '0.02em', lineHeight: 1.4 }}>
          Get −20% on our top games with Premium.
        </span>
      </div>

      {/* CTAs */}
      <SketchButton variant="ink" size="lg" full iconRight="arrow-right"
        onClick={() => go('unboxing')}>
        Buy the boardgame
      </SketchButton>
      <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.92)', fontFamily: 'var(--font-label)', fontSize: 12.5, marginTop: 8 }}>
        16,99€ at our partners
      </div>
     </div>

      {/* pinned bottom mention */}
      <div style={{ flex: 'none', padding: '12px 24px 18px', textAlign: 'center' }}>
        <button onClick={() => go('irl-setup')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 13.5, color: 'rgba(255,255,255,0.92)',
          textDecoration: 'underline', textUnderlineOffset: 4, padding: '4px 8px',
        }}>Create an account</button>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenScroll, TopBar, plainIconBtn, GamePageScreen, EllipseScreen, PostGameScreen });
