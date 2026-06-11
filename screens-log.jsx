/* BGA IRL Companion — screens-log.jsx
   S7 Premium wall · S8a Success · S8b Log form · S9 Feed.
   Props: { go, toast, state, update }. */

/* ============================== S7 — PREMIUM WALL ============================== */
function PremiumScreen({ go, toast }) {
  const benefits = [
  { icon: 'clapperboard', color: 'var(--secondary)', label: 'Game Review', sub: 'replay your game move by move' },
  { icon: 'target', color: 'var(--session-blue)', label: 'Best Move analysis', sub: 'see what you could have played' },
  { icon: 'award', color: 'var(--primary)', label: 'Expert insights', sub: 'from top contributors & AI coach' }];

  return (
    <div className="scroll" style={{
      flex: 1, overflowY: 'auto', background: 'var(--premium-amber)',
      display: 'flex', flexDirection: 'column', padding: '18px 24px 30px'
    }}>
      <button onClick={() => go('guide')} style={{ ...plainIconBtn, alignSelf: 'flex-start', marginLeft: -8 }}>
        <Icon name="x" size={28} stroke="var(--ink)" strokeWidth={2.4} />
      </button>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 8, padding: '20px 0' }}>
        <div style={{
          width: 88, height: 88, borderRadius: 'var(--radius-lg)', background: 'rgba(28,24,21,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10
        }}>
          <Icon name="lock" size={46} stroke="var(--ink)" strokeWidth={2} />
        </div>
        <h1 style={{ fontSize: 34, margin: '4px 0 0', lineHeight: 1.02, maxWidth: 260 }}>Take your game to the next level.</h1>
        <p style={{ margin: '8px 0 0', color: 'var(--ink)', fontSize: 16 }}>Review your games. Master your strategy.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
        {benefits.map((b) =>
        <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
            width: 44, height: 44, flex: 'none', borderRadius: 'var(--radius-sm)', background: b.color,
            border: '2px solid var(--ink)', boxShadow: 'var(--shadow-sticker-sm)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
              <Icon name={b.icon} size={22} stroke={b.color === 'var(--secondary)' ? 'var(--ink)' : '#fff'} strokeWidth={2.2} />
            </div>
            <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, color: 'var(--ink)', lineHeight: 1.12 }}>
              {b.label}
              <span style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 14, color: 'var(--ink-soft)' }}> · {b.sub}</span>
            </span>
          </div>
        )}
      </div>

      {/* included note + divider */}
      <p style={{ margin: '0 0 12px', textAlign: 'center', fontFamily: 'var(--font-label)', fontSize: 12, color: 'var(--ink-soft)' }}>Setup sessions & strategy tips also included.</p>
      <div style={{ height: 2, background: 'var(--ink)', marginBottom: 20 }} />

      <SketchButton variant="ink" size="lg" full onClick={() => {toast('Welcome to Premium!', 'sparkles');go('guide');}}>
        Try 1 month of Premium
      </SketchButton>
      <button onClick={() => go('guide')} style={{
        background: 'none', border: 'none', cursor: 'pointer', margin: '16px auto 0',
        fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 14, color: 'var(--ink)'
      }}>Not now</button>
    </div>);

}

/* ============================== S8a — SUCCESS ============================== */
function SuccessScreen({ go, toast, state }) {
  const paused = state && state.sessionEndType === 'paused';
  const [confetti, setConfetti] = useState(false);
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (paused) return undefined;
    const r = requestAnimationFrame(() => setConfetti(true));
    const t = setTimeout(() => setConfetti(false), 2600);
    return () => {cancelAnimationFrame(r);clearTimeout(t);};
  }, [paused]);
  return (
    <div style={{ flex: 1, position: 'relative', background: 'var(--surface)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center' }}>
      {!paused && <Confetti run={confetti} />}
      {/* BGA logo, centered at top */}
      <div style={{ position: 'absolute', top: 24, left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 3 }}>
        <BgaLogo height={28} />
      </div>
      <div style={{ position: 'relative', zIndex: 2, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {paused ?
        <React.Fragment>
            <div aria-hidden="true" style={{
            width: 76, height: 76, borderRadius: '50%', marginBottom: 4,
            background: 'var(--secondary)', border: '2.5px solid var(--ink)', boxShadow: 'var(--shadow-sticker-sm)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'softPulse 1.8s ease-in-out infinite'
          }}>
              <Icon name="pause" size={36} stroke="var(--ink)" strokeWidth={2.4} fill="var(--ink)" />
            </div>
            <h1 style={{ fontSize: 44, margin: '20px 0 0', lineHeight: 1.0, maxWidth: 280 }}>You paused your game</h1>
            <p style={{ margin: '14px 0 36px', color: 'var(--fg2)', maxWidth: 260 }}>Log your game to pick up where you left off later.

          </p>
          </React.Fragment> :

        <React.Fragment>
            <Badge tone="ghost" pill style={{ color: 'var(--fg2)' }}>Well played!</Badge>
            <h1 style={{ fontSize: 44, margin: '20px 0 0', lineHeight: 1.0, maxWidth: 280 }}>Bravo on your first game!</h1>
            <p style={{ margin: '14px 0 36px', color: 'var(--fg2)', maxWidth: 260 }}>
              Save it to your BGA timeline or stash it in your library for next time.
            </p>
          </React.Fragment>
        }
        <div style={{ width: '100%', maxWidth: 300, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <SketchButton variant="blue" size="lg" full iconRight="arrow-right" onClick={() => go('log')}>
            Log this game on BGA
          </SketchButton>
          <SketchButton variant="outline" size="lg" full
          icon={added ? 'check' : 'plus'}
          onClick={() => {setAdded(true);toast('Added to your library!', 'check');}}>
            {added ? 'Added to library' : 'Add game to my library'}
          </SketchButton>
        </div>
      </div>
    </div>);

}

/* ============================== S8b — LOG FORM ============================== */
const FUNNY_TITLES = [
'The Great Train Robbery of June',
"Sophie's Unlikely Comeback",
'All Tracks Lead to Nowhere',
"The Tunnel That Wasn't",
'Mare Nostrum, Mare Nostrum'];


const PAUSED_TITLES = [
'To be continued…',
'The Unfinished Business',
'Halftime in Paris',
'Strategic Intermission',
'The Cliffhanger of June'];


function FieldLabel({ children }) {
  return <div style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg2)', marginBottom: 7 }}>{children}</div>;
}

function LogFormScreen({ go, toast, state, update }) {
  const [seg, setSeg] = useState(state.sessionEndType === 'paused' ? 'paused' : 'ended');
  const paused = seg === 'paused';
  const [titleIdx, setTitleIdx] = useState(0);
  const [duration, setDuration] = useState(state.sessionTime === '1h' ? '1h' : state.sessionTime || '');
  // confirmed/named players become log rows
  const roster = state.players.filter((p) => p.confirmed || p.name);
  const players = roster.length ? roster : [{ name: 'Alex Rivers', initials: 'AR', isBGA: true }];
  const [scores, setScores] = useState({});
  const [bgaFlags, setBgaFlags] = useState(() => {
    const o = {};
    players.forEach((p, i) => { if (p.isBGA) o[i] = true; });
    return o;
  });
  const [nextTurn, setNextTurn] = useState(0);
  const [drafts, setDrafts] = useState([]); // in-progress add-player rows

  const addDraft = () => setDrafts((d) => [...d, { id: 'd' + Date.now(), name: '' }]);
  const setDraftName = (id, v) => setDrafts((d) => d.map((x) => x.id === id ? { ...x, name: v } : x));
  const confirmDraft = (id) => {
    const t = drafts.find((x) => x.id === id);
    if (!t || !t.name.trim()) return;
    const parts = t.name.trim().split(/\s+/);
    const initials = (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
    const palette = ['var(--tertiary)', 'var(--primary)', 'var(--secondary)'];
    const taken = state.players.filter((p) => p.confirmed).length;
    update({ players: [...state.players, { id: t.id, name: t.name.trim(), initials, confirmed: true, bg: palette[taken % palette.length] }] });
    setDrafts((d) => d.filter((x) => x.id !== id));
    toast(parts[0] + ' added', 'check');
  };

  const titlePool = paused ? PAUSED_TITLES : FUNNY_TITLES;
  const cycleTitle = () => setTitleIdx((i) => (i + 1) % 1000);
  const toggleBga = (i) => setBgaFlags((f) => ({ ...f, [i]: !f[i] }));

  const SEGMENTS = [
  { id: 'paused', label: 'Game Paused' },
  { id: 'ended', label: 'Game Ended' }];


  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', background: 'var(--bg)' }}>
      {/* top bar */}
      <div style={{
        flex: 'none', display: 'flex', alignItems: 'center', gap: 12,
        padding: '14px 18px', borderBottom: '2px solid var(--ink)', background: 'var(--bg)'
      }}>
        <button onClick={() => go('success')} aria-label="Close" style={{ ...plainIconBtn, width: 40, height: 40, marginLeft: -8 }}>
          <Icon name="x" size={24} stroke="var(--fg1)" strokeWidth={2.4} />
        </button>
        <div style={{ flex: 1, textAlign: 'center', fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, letterSpacing: '0.02em', color: 'var(--fg1)' }}>LOG YOUR GAME</div>
        <div style={{ width: 40 }} />
      </div>

      {/* segmented control: paused / ended */}
      <div style={{ flex: 'none', display: 'flex', gap: 0, padding: '12px 20px 0', background: 'var(--bg)' }}>
        <div style={{ display: 'flex', width: '100%', border: 'var(--border-sketch)', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow-sticker-sm)' }}>
          {SEGMENTS.map((s, i) => {
            const active = seg === s.id;
            return (
              <button key={s.id} onClick={() => setSeg(s.id)} style={{
                flex: 1, cursor: 'pointer', padding: '12px 8px',
                border: 'none', borderLeft: i ? '2px solid var(--ink)' : 'none',
                background: active ? 'var(--ink)' : 'var(--surface)',
                color: active ? '#fff' : 'var(--fg2)',
                fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 12.5, letterSpacing: '0.07em', textTransform: 'uppercase',
                transition: 'background 140ms ease, color 140ms ease'
              }}>{s.label}</button>);

          })}
        </div>
      </div>

      <div key={seg} className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '18px 20px 110px', animation: 'fadeUp 240ms ease' }}>
        {/* Game (locked) */}
        <FieldLabel>Game</FieldLabel>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '13px 14px', background: 'var(--surface-inset)', border: '2px solid var(--neutral-300)', borderRadius: 'var(--radius-md)', marginBottom: 18 }}>
          <span style={{ flex: 1, fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 600, color: 'var(--fg3)' }}>Ticket to Ride</span>
          <Icon name="lock" size={18} stroke="var(--neutral-400)" />
        </div>

        {/* Name / Session name (teal italic + dice) */}
        <FieldLabel>{paused ? 'Session name' : 'Give this game a name'}</FieldLabel>
        <TextField value={titlePool[titleIdx % titlePool.length]} onChange={() => {}}
        inputStyle={{ fontStyle: 'italic', color: 'var(--accent-link)', fontWeight: 500 }}
        rightSlot={
        <button onClick={cycleTitle} style={{ ...plainIconBtn, width: 34, height: 34 }}>
              <Icon name="dices" size={22} stroke="var(--accent-link)" strokeWidth={2.2} />
            </button>
        }
        style={{ marginBottom: 18 }} />

        {/* Date + Duration */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 22 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <FieldLabel>Date</FieldLabel>
            <TextField value="Jun 3, 2026" onChange={() => {}} inputStyle={{ fontWeight: 600, fontSize: 15 }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <FieldLabel>Duration</FieldLabel>
            <TextField value={duration} onChange={setDuration} placeholder="How long?" inputStyle={{ fontWeight: 600, fontSize: 15 }} />
          </div>
        </div>

        {/* Players & scores */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '4px 0 12px' }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--secondary)', border: '2px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="users" size={17} stroke="var(--ink)" strokeWidth={2.2} />
          </div>
          <h2 style={{ fontSize: 21, margin: 0 }}>{paused ? 'Players & current score' : 'Players & scores'}</h2>
        </div>

        <div style={{ background: 'var(--surface)', border: 'var(--border-sketch)', boxShadow: 'var(--shadow-sticker)', borderRadius: 'var(--radius-md)', padding: '6px 14px' }}>
          {players.map((p, i) =>
          <div key={i} style={{
            display: 'flex', alignItems: paused ? 'flex-start' : 'center', gap: 11, padding: '13px 0',
            borderBottom: i < players.length - 1 ? '2px dashed var(--neutral-300)' : 'none'
          }}>
              <Avatar initials={p.initials || (p.name ? p.name.slice(0, 2).toUpperCase() : 'P' + (i + 1))} size={36} bg={p.bg || (i % 2 ? 'var(--primary)' : 'var(--tertiary)')} />
              <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 16, color: 'var(--fg1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', paddingTop: paused ? 8 : 0 }}>{p.name || `Player ${i + 1}`}</span>
              <div style={{ flex: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                <input value={scores[i] || ''} onChange={(e) => { const val = e.target.value.replace(/[^0-9]/g, ''); setScores((s) => ({ ...s, [i]: val })); }}
              placeholder="0" inputMode="numeric"
              style={{ width: 52, textAlign: 'center', padding: '8px 4px', border: '2px solid var(--neutral-300)', borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 16, color: 'var(--fg1)', outline: 'none', background: 'var(--bg)' }} />
                {paused && <span style={{ fontFamily: 'var(--font-body)', fontStyle: 'italic', fontSize: 10, color: 'var(--fg3)', whiteSpace: 'nowrap' }}>Score so far</span>}
              </div>
              <button onClick={() => toggleBga(i)} style={{ flex: 'none', cursor: 'pointer', padding: 0, background: 'none', border: 'none', marginTop: paused ? 8 : 0 }}>
                <Badge tone={bgaFlags[i] ? 'blue' : 'ghost'} pill style={{ fontSize: 9.5, padding: '4px 9px' }}>{bgaFlags[i] ? 'BGA' : 'Guest'}</Badge>
              </button>
            </div>
          )}
        </div>

        {/* in-progress add-player rows (same mechanic as setup) */}
        {drafts.length > 0 &&
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          {drafts.map((d) =>
          <div key={d.id} style={{ display: 'flex', gap: 10 }}>
              <TextField value={d.name} onChange={(v) => setDraftName(d.id, v)} placeholder="Enter name or username" autoFocus style={{ flex: 1 }} onSubmit={() => confirmDraft(d.id)} />
              <button onClick={() => confirmDraft(d.id)} aria-label="Confirm player" style={{
              width: 52, flex: 'none', background: 'var(--session-blue)',
              border: '2px solid var(--ink)', borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-sticker-sm)', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
                <Icon name="check" size={24} stroke="#fff" strokeWidth={3} />
              </button>
            </div>
          )}
        </div>
        }

        <button onClick={addDraft} style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: '14px 2px 8px',
          display: 'inline-flex', alignItems: 'center', gap: 7,
          fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 14, color: 'var(--accent-link)'
        }}>
          <Icon name="plus" size={18} stroke="var(--accent-link)" strokeWidth={2.6} /> Add player
        </button>

        {/* Whose turn is it next? (paused only) */}
        {paused &&
        <div style={{ marginTop: 14 }}>
            <FieldLabel>Whose turn is it next?</FieldLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {players.map((p, i) => {
              const sel = nextTurn === i;
              return (
                <button key={i} onClick={() => setNextTurn(i)} style={{
                  cursor: 'pointer', padding: '9px 15px', borderRadius: 'var(--radius-pill)',
                  border: '2px solid var(--ink)',
                  background: sel ? 'var(--ink)' : 'var(--surface)',
                  color: sel ? '#fff' : 'var(--fg1)',
                  fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 14,
                  boxShadow: sel ? 'none' : 'var(--shadow-sticker-sm)',
                  transition: 'background 130ms ease, color 130ms ease'
                }}>{p.name || `Player ${i + 1}`}</button>);

            })}
            </div>
          </div>
        }

        {/* photo dropzone */}
        <button onClick={() => toast('Photo attached', 'camera')} style={{
          width: '100%', marginTop: 18, cursor: 'pointer', background: 'var(--surface-inset)',
          border: '2.5px dashed var(--neutral-400)', borderRadius: 'var(--radius-md)',
          padding: '22px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8
        }}>
          <Icon name="camera" size={26} stroke="var(--fg2)" strokeWidth={2} />
          <span style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 15, color: 'var(--fg2)' }}>Add a photo of your game</span>
        </button>
      </div>

      {/* sticky save */}
      <div style={{ flex: 'none', padding: '12px 20px calc(14px + env(safe-area-inset-bottom))', borderTop: '2px solid var(--ink)', background: 'var(--bg)' }}>
        <SketchButton variant="blue" size="lg" full iconRight="arrow-right" onClick={() => go('feed')}>
          {paused ? 'Save & pause' : 'Save & see my feed'}
        </SketchButton>
      </div>
    </div>);

}

/* ============================== S9 — FEED ============================== */
const FEED = [
{ avatar: 'AR', bg: 'var(--tertiary)', person: 'You', title: 'The Great Train Robbery of June',
  game: 'Ticket to Ride', type: 'ONLINE', time: 'Just now', duration: '1h', players: 2, score: 'Alex wins', isNew: true, isOwn: true,
  event: { icon: '🔥', label: '3rd win in a row against Sophie' } },
{ avatar: 'AG', bg: 'var(--session-blue)', person: 'Alex Green', title: 'Quick Skirmish',
  game: 'Terraforming Mars', type: 'ONLINE', time: '2h ago', duration: '60 min', players: 3, score: '45 pts', likes: 9, comments: 2,
  event: { icon: '🏆', label: 'Personal best score on Terraforming Mars' } },
{ avatar: 'SP', bg: 'var(--secondary)', person: 'Sarah Park', title: 'Hexagonal Mayhem',
  game: 'Catan', type: 'IRL', time: 'Yesterday', duration: '2h', players: 4, score: 'Sarah wins', isTopContributor: true, likes: 14, comments: 5,
  event: { icon: '⚡', label: 'First IRL session logged on BGA' } }];


const PAUSED_SESSION = {
  avatar: 'AR', bg: 'var(--tertiary)', person: 'You', title: 'The Cliffhanger of June',
  game: 'Ticket to Ride', type: 'IRL', time: 'Today', status: 'paused', image: 'images/covers/ttr-gameplay.webp',
  nextPlayer: 'Alex Rivers', duration: '45 min', players: 2
};

function FeedCard({ c, toast, go }) {
  const [liked, setLiked] = useState(false);
  const likeCount = (c.likes || 0) + (liked ? 1 : 0);
  const isPaused = c.status === 'paused';
  const openDetail = c.isOwn && go ? () => go('session-detail') : undefined;
  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };
  const stats = isPaused ?
  [{ l: 'Time', v: c.duration }, { l: 'Players', v: c.players }, { l: 'Next up', v: c.nextPlayer }] :
  [{ l: 'Time', v: c.duration }, { l: 'Players', v: c.players }, { l: 'Score', v: c.score }];
  return (
    <div onClick={openDetail} style={{
      background: 'var(--surface)', borderRadius: 'var(--radius-md)',
      border: c.isNew ? 'var(--border-sketch)' : '2px solid var(--neutral-200)',
      boxShadow: c.isNew ? 'var(--shadow-sticker)' : 'var(--shadow-soft)',
      overflow: 'hidden', position: 'relative',
      cursor: openDetail ? 'pointer' : 'default'
    }}>
      {c.isNew && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 7, background: 'var(--tertiary)', zIndex: 3 }} />}

      {/* header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11, padding: '14px 14px 12px' }}>
        <Avatar initials={c.avatar} size={42} bg={c.bg}
        ring={c.isTopContributor ? 'var(--session-blue)' : undefined} star={c.isTopContributor} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 12, color: 'var(--fg2)' }}>{c.person}</div>
          <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, color: 'var(--fg1)', lineHeight: 1.1, marginTop: 1 }}>{c.title}</div>
          <div style={{ fontFamily: 'var(--font-label)', fontSize: 11, color: 'var(--fg3)', marginTop: 3 }}>{c.game} · {c.time}</div>
          {isPaused &&
          <span style={{ display: 'inline-flex', marginTop: 7 }}>
              <Badge tone="amber" pill sketch style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.08em' }}>Paused</Badge>
            </span>
          }
        </div>
        {isPaused ?
        null :
        c.isNew ?
        <Badge tone="ink" style={{ fontSize: 9.5 }}><Icon name="check" size={12} stroke="#fff" strokeWidth={3} />Just played</Badge> :
        <Badge tone="ghost" style={{ fontSize: 9.5 }}>Followed</Badge>}
      </div>

      {/* image */}
      <div style={{ position: 'relative', margin: '0 14px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '2px solid var(--ink)' }}>
        {c.image
          ? <img src={c.image} alt={c.game} draggable={false} style={{ display: 'block', width: '100%', height: 150, objectFit: 'cover' }} />
          : <HeroPlaceholder label={c.game} height={150} framed={false} radius={0} immersive />}
        {isPaused ?
        <React.Fragment>
            {/* soft gradient so the live board stays visible */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,17,13,0.04) 0%, rgba(20,17,13,0.10) 46%, rgba(20,17,13,0.62) 100%)' }} />
            {/* resume affordance */}
            <button onClick={stop(() => toast('Resuming your game…', 'play'))} aria-label="Resume game" style={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'transparent', border: 'none', cursor: 'pointer', padding: 0,
            }}>
              <span style={{
                width: 58, height: 58, borderRadius: '50%', background: 'var(--tertiary)',
                border: '2.5px solid var(--ink)', boxShadow: 'var(--shadow-sticker)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="play" size={26} stroke="#fff" fill="#fff" strokeWidth={2} style={{ marginLeft: 3 }} />
              </span>
            </button>
            {/* status caption */}
            <div style={{ position: 'absolute', left: 12, bottom: 11, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Badge tone={c.type === 'IRL' ? 'red' : 'blue'} style={{ fontSize: 10 }}>{c.type}</Badge>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Icon name="pause" size={14} stroke="#fff" fill="#fff" strokeWidth={2} />
                <span style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 11, letterSpacing: '0.04em', color: '#fff', textShadow: '0 1px 3px rgba(0,0,0,0.5)' }}>Resume where you left off</span>
              </span>
            </div>
          </React.Fragment> :

        <div style={{ position: 'absolute', left: 10, bottom: 10 }}>
            <Badge tone={c.type === 'IRL' ? 'red' : 'blue'} style={{ fontSize: 10 }}>{c.type}</Badge>
          </div>
        }
      </div>

      {/* stats */}
      <div style={{ display: 'flex', padding: '14px 14px 12px' }}>
        {stats.map((s, i) =>
        <div key={s.l} style={{ flex: 1, paddingLeft: i ? 12 : 0, borderLeft: i ? '1px solid var(--neutral-200)' : 'none' }}>
            <div style={{ fontFamily: 'var(--font-label)', fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg3)' }}>{s.l}</div>
            <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 15, color: 'var(--fg1)', marginTop: 2 }}>{s.v}</div>
          </div>
        )}
      </div>

      {/* milestone event strip */}
      {c.event &&
      <div style={{
        display: 'flex', alignItems: 'center', gap: 9, padding: '8px 14px',
        background: '#FFFBEA',
      }}>
          <span style={{ fontSize: 15, lineHeight: 1, flex: 'none' }} aria-hidden="true">{c.event.icon}</span>
          <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 13.5, color: 'var(--ink)', lineHeight: 1.25 }}>{c.event.label}</span>
        </div>
      }

      {/* actions */}
      <div style={{ display: 'flex', gap: 10, padding: c.event ? '12px 14px 14px' : '0 14px 14px' }}>
        <button onClick={stop(() => setLiked((v) => !v))} style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
          padding: '10px', borderRadius: 'var(--radius-sm)', background: liked ? 'var(--red-50)' : 'var(--surface)',
          border: '2px solid var(--ink)', fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 13, color: 'var(--fg1)'
        }}>
          <Icon name="heart" size={17} stroke={liked ? 'var(--primary)' : 'var(--fg1)'} fill={liked ? 'var(--primary)' : 'none'} strokeWidth={2.2} />
          {likeCount > 0 ? `${likeCount} likes` : 'Like'}
        </button>
        <button onClick={stop(() => toast('Comments coming soon', 'message-circle'))} style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
          padding: '10px', borderRadius: 'var(--radius-sm)', background: 'var(--surface)',
          border: '2px solid var(--ink)', fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 13, color: 'var(--fg1)'
        }}>
          <Icon name="message-circle" size={17} stroke="var(--fg1)" strokeWidth={2.2} />
          {c.comments ? `${c.comments} comments` : 'Comment'}
        </button>
      </div>
    </div>);

}

function SectionCaps({ children }) {
  return <div style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 11, letterSpacing: '0.1em', color: 'var(--fg3)', margin: '24px 2px 12px' }}>{children}</div>;
}

function FeedScreen({ toast, go }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <AppHeader />

      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '6px 16px 24px' }}>
        <SectionCaps>Your new activity</SectionCaps>
        <FeedCard c={FEED[0]} toast={toast} go={go} />
        <div style={{ height: 14 }} />
        <FeedCard c={PAUSED_SESSION} toast={toast} go={go} />
        <SectionCaps>Your friends</SectionCaps>
        <FeedCard c={FEED[1]} toast={toast} go={go} />
        <SectionCaps>Top contributors</SectionCaps>
        <FeedCard c={FEED[2]} toast={toast} go={go} />
      </div>
    </div>);

}

Object.assign(window, { PremiumScreen, SuccessScreen, LogFormScreen, FeedScreen });