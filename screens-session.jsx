/* BGA IRL Companion — screens-session.jsx
   S5 IRL Setup · S6 Step-by-step guide (+ Question & Options sheets).
   Props: { go, toast, state, update }. */

/* ============================== S5 — IRL SETUP ============================== */

/* torn / ripped paper edge for the immersive hero bottom */
const ZIGZAG = (() => {
  // rough, irregular torn-paper bottom edge — matches the product page's rough cut-out look
  const depths = [0.97, 0.855, 0.99, 0.84, 0.965, 0.875, 0.995, 0.85, 0.97, 0.885, 0.99, 0.86, 0.955, 0.87, 0.99, 0.85, 0.975, 0.885, 0.98];
  const n = depths.length - 1,pts = ['0 0', '100% 0'];
  for (let k = n; k >= 0; k--) {
    pts.push(`${(k / n * 100).toFixed(2)}% ${(depths[k] * 100).toFixed(1)}%`);
  }
  return `polygon(${pts.join(',')})`;
})();


/* SwipeRow — drag right to reveal a red trash panel; release past
   threshold to delete in one motion. Falls back to a plain wrapper
   when not deletable. */
function SwipeRow({ deletable, onDelete, children }) {
  const [x, setX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [removing, setRemoving] = useState(false);
  const startX = useRef(0);
  const moved = useRef(false);
  const THRESH = 92;
  if (!deletable) return children;

  const down = (e) => {startX.current = e.clientX;moved.current = false;setDragging(true);e.currentTarget.setPointerCapture(e.pointerId);};
  const move = (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 4) moved.current = true;
    setX(Math.max(0, Math.min(dx, 320)));
  };
  const up = () => {
    setDragging(false);
    if (x > THRESH) {setRemoving(true);setX(360);setTimeout(onDelete, 200);} else
    setX(0);
  };
  const armed = x > THRESH;
  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-md)',
      maxHeight: removing ? 0 : 200, transition: removing ? 'max-height 220ms ease 180ms, opacity 200ms ease 180ms' : 'none',
      opacity: removing ? 0 : 1 }}>
      {/* red delete panel revealed underneath */}
      <div style={{
        position: 'absolute', inset: 0, background: armed ? 'var(--primary)' : 'var(--red-400)',
        border: 'var(--border-sketch)', borderRadius: 'var(--radius-md)',
        display: 'flex', alignItems: 'center', gap: 10, paddingLeft: 18,
        transition: 'background 120ms ease'
      }}>
        <Icon name="trash-2" size={22} stroke="#fff" strokeWidth={2.2} />
        <span style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 12.5, color: '#fff', letterSpacing: '0.04em', opacity: x > 44 ? 1 : 0, transition: 'opacity 120ms' }}>
          {armed ? 'Release to delete' : 'Keep sliding'}
        </span>
      </div>
      <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      style={{ position: 'relative', transform: `translateX(${x}px)`,
        transition: dragging ? 'none' : 'transform 220ms cubic-bezier(.22,1,.4,1)',
        touchAction: 'pan-y', cursor: 'grab' }}>
        {children}
      </div>
    </div>);

}

function PlayerRow({ p, onScan, onName, onConfirm }) {
  const hasText = (p.name || '').trim().length > 0;
  if (p.confirmed) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px',
        background: 'var(--surface)', border: 'var(--border-sketch)',
        boxShadow: 'var(--shadow-sticker-sm)', borderRadius: 'var(--radius-md)'
      }}>
        <Avatar initials={p.initials} size={38} bg={p.bg || 'var(--tertiary)'} />
        <span style={{ flex: 1, fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 17, color: 'var(--fg1)' }}>{p.name}</span>
        {p.isBGA &&
        <div style={{
          width: 26, height: 26, borderRadius: '50%', background: 'var(--session-blue)',
          border: '2px solid var(--ink)', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
            <Icon name="check" size={15} stroke="#fff" strokeWidth={3} />
          </div>
        }
      </div>);

  }
  // empty row: input + (confirm when typed | QR when empty)
  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <TextField value={p.name} onChange={(v) => onName && onName(v)}
      placeholder="Enter name or username" style={{ flex: 1 }}
      onSubmit={() => hasText && onConfirm && onConfirm()} />
      {hasText ?
      <button onClick={() => onConfirm && onConfirm()} aria-label="Add player" style={{
        width: 52, flex: 'none', background: 'var(--session-blue)',
        border: '2px solid var(--ink)', borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-sticker-sm)', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Icon name="check" size={24} stroke="#fff" strokeWidth={3} />
      </button> :
      <button onClick={onScan} aria-label="Scan QR" style={{
        width: 52, flex: 'none', background: 'var(--surface)',
        border: 'var(--border-sketch)', borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-sticker-sm)', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Icon name="qr-code" size={24} stroke="var(--ink)" strokeWidth={2.2} />
      </button>}
    </div>);

}

function IrlSetupScreen({ go, toast, state, update }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startY = useRef(0);

  const setTime = (t) => update({ sessionTime: t });
  const addPlayer = () => update({ players: [...state.players, { id: 'p' + Date.now(), name: '', confirmed: false }] });
  const setName = (id, v) => update({ players: state.players.map((p) => p.id === id ? { ...p, name: v } : p) });
  const confirmName = (id) => {
    const target = state.players.find((p) => p.id === id);
    if (!target || !(target.name || '').trim()) return;
    const parts = target.name.trim().split(/\s+/);
    const initials = (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
    const palette = ['var(--tertiary)', 'var(--primary)', 'var(--secondary)'];
    const taken = state.players.filter((p) => p.confirmed).length;
    update({ players: state.players.map((p) => p.id === id ?
      { ...p, confirmed: true, initials, bg: palette[taken % palette.length] } : p) });
  };
  const deletePlayer = (id) => update({ players: state.players.filter((p) => p.id !== id) });
  const scan = () => {
    toast('BGA profile scanned! Marie D. added', 'qr-code');
    const marie = { id: 'marie', name: 'Marie D.', initials: 'MD', confirmed: true, isBGA: true, bg: 'var(--primary)' };
    const filled = state.players.map((p) => p);
    const idx = filled.findIndex((p) => !p.confirmed);
    if (idx >= 0) filled[idx] = marie;else filled.push(marie);
    update({ players: filled });
  };
  const timePills = ['30 min', '1h', 'No limit'];

  // draggable sheet — slide DOWN to dismiss
  const onHandleDown = (e) => {startY.current = e.clientY;setDragging(true);e.currentTarget.setPointerCapture(e.pointerId);};
  const onHandleMove = (e) => {if (!dragging) return;setDragY(Math.max(0, e.clientY - startY.current));};
  const onHandleUp = () => {setDragging(false);if (dragY > 120) setSheetOpen(false);setDragY(0);};

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      {/* top bar — back arrow + BGA logo, left-justified */}
      <div style={{
        flex: 'none', display: 'flex', alignItems: 'center', gap: 12,
        padding: '14px 18px', borderBottom: '2px solid var(--ink)', background: 'var(--bg)'
      }}>
        <BackButton onClick={() => go('post-game')} label="Back" />
        <BgaLogo height={24} />
      </div>

      {/* immersive hero landing */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div className="scroll" style={{ flex: 1, overflowY: 'auto' }}>
          {/* full-bleed cinematic art with torn bottom edge */}
          <div style={{ position: 'relative', height: 224, background: 'var(--ink)', clipPath: ZIGZAG }}>
            <img src="images/ttr-immersive.jpg" alt="Ticket to Ride" draggable={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(28,24,21,0.20) 0%, transparent 32%, rgba(28,24,21,0.12) 100%)' }} />
            <div style={{ position: 'absolute', left: 16, top: 16 }}>
              <Badge tone="red" tilt style={{ fontSize: 11 }}>Game on!</Badge>
            </div>
          </div>

          <div style={{ padding: '14px 20px 4px' }}>
            <h1 style={{ fontSize: 34, margin: 0, lineHeight: 1.02 }}>Let's set up your first Ticket to Ride game !</h1>
            <p style={{ margin: '6px 0 0', color: 'var(--fg2)', fontSize: 16 }}></p>

            {/* main KPIs (same as the product page) */}
            <div style={{
              marginTop: 18, display: 'flex', alignItems: 'stretch',
              border: 'var(--border-sketch)', borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-sticker-sm)', background: 'var(--surface)', overflow: 'hidden'
            }}>
              {[
              { icon: 'users', v: '2–5', l: 'Players' },
              { icon: 'clock', v: '45–90', l: 'Minutes' },
              { icon: 'gauge', v: 'Easy–Mid', l: 'Difficulty' }].
              map((s, i) =>
              <div key={s.l} style={{ flex: 1, padding: '14px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, borderLeft: i ? '2px solid var(--ink)' : 'none' }}>
                  <Icon name={s.icon} size={20} stroke="var(--tertiary)" strokeWidth={2.2} />
                  <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 16, color: 'var(--fg1)' }}>{s.v}</span>
                  <span style={{ fontFamily: 'var(--font-label)', fontSize: 9.5, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg3)' }}>{s.l}</span>
                </div>
              )}
            </div>

            {/* reassurance */}
            <div style={{ marginTop: 14, display: 'flex', gap: 12, alignItems: 'flex-start', background: 'var(--amber-50)', border: '2px solid var(--amber-300)', borderRadius: 'var(--radius-md)', padding: '13px 15px' }}>
              <div style={{ flex: 'none', width: 34, height: 34, borderRadius: 'var(--radius-sm)', background: 'var(--secondary)', border: '2px solid var(--ink)', boxShadow: 'var(--shadow-sticker-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="sparkles" size={18} stroke="var(--ink)" strokeWidth={2.2} fill="var(--ink)" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 15, color: 'var(--fg1)' }}>Don't fret : we've got you.</div>
                <div style={{ fontSize: 13, color: 'var(--fg2)', lineHeight: 1.45, marginTop: 2 }}>We'll walk you through every step of the setup and the rules.</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA pinned */}
        <div style={{ flex: 'none', padding: '12px 20px calc(16px + env(safe-area-inset-bottom))', borderTop: '2px solid var(--neutral-200)', background: 'var(--bg)' }}>
          <SketchButton variant="blue" size="lg" full iconRight="arrow-right" onClick={() => setSheetOpen(true)}>
            Set up IRL game
          </SketchButton>
        </div>
      </div>

      {/* dim scrim while sheet is open */}
      <div onClick={() => setSheetOpen(false)} style={{
        position: 'absolute', inset: 0, background: 'rgba(28,24,21,0.32)',
        opacity: sheetOpen ? 1 : 0, pointerEvents: sheetOpen ? 'auto' : 'none',
        transition: 'opacity 260ms ease', zIndex: 5
      }} />

      {/* setup sheet — draggable; slide down to dismiss */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: '74%', zIndex: 6,
        background: 'var(--bg)', borderTopLeftRadius: 26, borderTopRightRadius: 26,
        borderTop: 'var(--border-sketch)', borderLeft: 'var(--border-sketch)', borderRight: 'var(--border-sketch)',
        boxShadow: '0 -8px 30px -10px rgba(28,24,21,0.4)',
        transform: `translateY(${sheetOpen ? dragY : 1000}px)`,
        transition: dragging ? 'none' : 'transform 380ms cubic-bezier(.22,1.2,.4,1)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden'
      }}>
        {/* grab handle (drag target) */}
        <div onPointerDown={onHandleDown} onPointerMove={onHandleMove} onPointerUp={onHandleUp} onPointerCancel={onHandleUp}
        style={{ flex: 'none', padding: '12px 0 8px', display: 'flex', justifyContent: 'center', cursor: 'grab', touchAction: 'none' }}>
          <div style={{ width: 44, height: 5, borderRadius: 999, background: 'var(--neutral-300)' }} />
        </div>

        <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '6px 20px 16px' }}>
          <h2 style={{ fontSize: 22, margin: '4px 0 12px' }}>Who's playing?</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {state.players.map((p, i) =>
            <SwipeRow key={p.id || p.name} deletable={p.confirmed && i > 0} onDelete={() => deletePlayer(p.id)}>
                <PlayerRow p={p} onScan={scan} onName={(v) => setName(p.id, v)} onConfirm={() => confirmName(p.id)} />
              </SwipeRow>
            )}
          </div>
          <button onClick={addPlayer} style={{
            background: 'none', border: 'none', cursor: 'pointer', padding: '14px 2px 6px',
            display: 'inline-flex', alignItems: 'center', gap: 7,
            fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 14, color: 'var(--accent-link)'
          }}>
            <Icon name="plus" size={18} stroke="var(--accent-link)" strokeWidth={2.6} /> Add player
          </button>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 12.5, color: 'var(--fg3)', fontStyle: 'italic', margin: '0 2px 4px' }}>

          </div>

          <h2 style={{ fontSize: 22, margin: '18px 0 12px' }}>How much time do you have?</h2>
          <div style={{ display: 'flex', gap: 10 }}>
            {timePills.map((t) => {
              const active = state.sessionTime === t;
              return (
                <button key={t} onClick={() => setTime(t)} style={{
                  flex: 1, padding: '13px 6px', cursor: 'pointer',
                  fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 14,
                  background: active ? 'var(--ink)' : 'var(--surface)',
                  color: active ? '#fff' : 'var(--fg1)',
                  border: 'var(--border-sketch)', borderRadius: 'var(--radius-md)',
                  boxShadow: active ? 'var(--shadow-sticker-sm)' : 'none',
                  transition: 'all 120ms ease'
                }}>{t}</button>);

            })}
          </div>
        </div>

        {/* sticky start CTA */}
        <div style={{ flex: 'none', padding: '12px 20px calc(14px + env(safe-area-inset-bottom))', borderTop: '2px solid var(--neutral-200)', background: 'var(--bg)' }}>
          <SketchButton variant="blue" size="lg" full iconRight="arrow-right" onClick={() => go('guide')}>Start</SketchButton>
        </div>
      </div>
    </div>);

}

/* ============================== S6 — STEP GUIDE ============================== */
const STEPS = [
{ id: 1, instruction: 'Unfold the board and place it in the center of the table.', diagram: 'board',
  answer: 'Lay the board flat so every player can reach the routes. The longest routes run east–west — keep that side toward the group.' },
{ id: 2, instruction: 'Each player picks a color and takes their 45 matching train pieces.', diagram: 'trains',
  answer: 'Yes — all 45 trains start in front of you, not on the board. You only place them as you claim routes.' },
{ id: 3, instruction: 'Shuffle the train car cards. Deal 4 to each player. Flip 5 cards face up next to the deck.', diagram: 'cards',
  answer: 'No — each player keeps a private hand of train cards. Only the 5 face-up cards beside the deck are shared.' },
{ id: 4, instruction: 'Deal 3 destination ticket cards to each player. Keep at least 2. Return unwanted cards to the bottom.', diagram: 'tickets',
  answer: 'You must keep at least 2 of the 3. Unfinished tickets cost you points at the end, so keep ones whose cities are close.' },
{ id: 5, instruction: "Place scoring markers on the '1' space. The player who most recently traveled by train goes first.", diagram: 'markers',
  answer: 'Everyone starts on “1”, not “0”. Markers move forward each time you claim a route during the game.' }];


function StepGuideScreen({ go, toast, state, update }) {
  const step = STEPS[state.currentStep] || STEPS[0];
  const [draft, setDraft] = useState('');
  const [inputFocus, setInputFocus] = useState(false);

  const submitQuestion = () => {
    const q = draft.trim() || 'Can I place two cards on the same tile?';
    update({ questionText: q, questionSheetOpen: true, conversation: [{ q, a: step.answer }] });
    setDraft('');
  };
  const next = () => {
    if (state.currentStep >= STEPS.length - 1) {go('success');} else
    update({ currentStep: state.currentStep + 1 });
  };
  const prev = () => update({ currentStep: Math.max(0, state.currentStep - 1) });
  const goToStep = (i) => update({ currentStep: i });

  // horizontal swipe between steps (locks against vertical scroll)
  const [dx, setDx] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const sw = useRef({ x: 0, y: 0, active: false, lock: null });
  const atFirst = state.currentStep === 0;
  const atLast = state.currentStep >= STEPS.length - 1;
  const onSwipeDown = (e) => {
    sw.current = { x: e.clientX, y: e.clientY, active: true, lock: null };
  };
  const onSwipeMove = (e) => {
    const s = sw.current;
    if (!s.active) return;
    const mx = e.clientX - s.x, my = e.clientY - s.y;
    if (!s.lock && (Math.abs(mx) > 8 || Math.abs(my) > 8)) {
      s.lock = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
      if (s.lock === 'x') { setSwiping(true); e.currentTarget.setPointerCapture(e.pointerId); }
    }
    if (s.lock === 'x') {
      const edge = (atFirst && mx > 0) || (atLast && mx < 0);
      setDx(edge ? mx * 0.28 : mx);
    }
  };
  const onSwipeUp = () => {
    const s = sw.current;
    if (!s.active) return;
    s.active = false;
    if (s.lock === 'x') {
      if (dx < -56 && !atLast) update({ currentStep: state.currentStep + 1 });
      else if (dx > 56 && !atFirst) update({ currentStep: state.currentStep - 1 });
    }
    setDx(0); setSwiping(false);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      {/* top bar */}
      <div style={{
        flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 18px', background: 'var(--bg)'
      }}>
        <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 22, color: 'var(--primary)', letterSpacing: '-0.01em' }}>Ticket to Ride</span>
        <button onClick={() => update({ optionsSheetOpen: true })} style={{
          ...plainIconBtn, fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 26, color: 'var(--fg1)',
          letterSpacing: '0.04em', lineHeight: 0.5, paddingBottom: 10
        }}>···</button>
      </div>

      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '6px 18px 12px' }}>
        {/* premium banner */}
        <button onClick={() => go('coach-intro')} style={{
          width: '100%', textAlign: 'left', cursor: 'pointer',
          background: 'var(--secondary)', border: 'var(--border-sketch)',
          boxShadow: 'var(--shadow-sticker-sm)', borderRadius: 'var(--radius-md)',
          padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 9px',
            background: 'var(--ink)', borderRadius: 999, flex: 'none'
          }}>
            <Icon name="lock" size={13} stroke="#fff" strokeWidth={2.4} />
            <span style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 11, color: '#fff' }}>PRO</span>
          </div>
          <span style={{ flex: 1, fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 13, color: 'var(--ink)', lineHeight: 1.35 }}>
            Unlock Master Strategies with the Coach
          </span>
          <Icon name="arrow-right" size={18} stroke="var(--ink)" strokeWidth={2.4} />
        </button>

        {/* step card */}
        <div onPointerDown={onSwipeDown} onPointerMove={onSwipeMove} onPointerUp={onSwipeUp} onPointerCancel={onSwipeUp}
        style={{ position: 'relative', marginTop: 8, touchAction: 'pan-y',
          transform: `translateX(${dx}px) rotate(${dx * 0.012}deg)`,
          opacity: 1 - Math.min(Math.abs(dx) / 520, 0.32),
          transition: swiping ? 'none' : 'transform 260ms cubic-bezier(.22,1,.4,1), opacity 260ms ease' }}>
          {/* red "tape" accent */}
          <div style={{
            position: 'absolute', top: -11, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
            width: 76, height: 22, background: 'var(--primary)', border: '2px solid var(--ink)',
            zIndex: 2
          }} />
          <div style={{
            background: 'var(--surface)', border: '3px solid var(--ink)',
            boxShadow: 'var(--shadow-sticker)', borderRadius: 'var(--radius-lg)',
            padding: '20px 18px 18px'
          }}>
            <button onClick={() => toast('Playing audio…', 'volume-2')} style={{
              ...plainIconBtn, width: 34, height: 34, marginBottom: 4
            }}>
              <Icon name="volume-2" size={24} stroke="var(--primary)" strokeWidth={2.2} />
            </button>
            <p style={{
              margin: '2px 0 16px', fontFamily: 'var(--font-headline)', fontWeight: 800,
              fontSize: 23, lineHeight: 1.12, color: 'var(--fg1)'
            }}>{step.instruction}</p>
            <StepDiagram kind={step.diagram} />
          </div>
        </div>

        {/* prev / next */}
        <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
          <SketchButton variant="outline" full icon="arrow-left" onClick={prev}
          disabled={state.currentStep === 0} style={{ flex: 1 }}>Previous</SketchButton>
          <SketchButton variant="teal" full iconRight="arrow-right" onClick={next} style={{ flex: 1 }}>
            {state.currentStep >= STEPS.length - 1 ? 'Finish' : 'Next'}
          </SketchButton>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 9, marginTop: 16 }}>
          {STEPS.map((s, i) => {
            const active = i === state.currentStep;
            const done = i < state.currentStep;
            return (
              <button key={s.id} onClick={() => goToStep(i)} aria-label={`Go to step ${i + 1}`} style={{
                flex: 'none', padding: 0, border: 'none', cursor: 'pointer', background: 'none',
                display: 'flex', alignItems: 'center'
              }}>
                <span style={{
                  width: active ? 26 : 10, height: 10, borderRadius: 999,
                  background: active ? 'var(--accent-link)' : done ? 'var(--fg3)' : 'var(--neutral-300)',
                  border: '2px solid var(--ink)',
                  transition: 'width 200ms cubic-bezier(.22,1,.4,1), background 160ms ease'
                }} />
              </button>);
          })}
        </div>
      </div>

      {/* ask-a-question input (bottom) */}
      <div style={{ flex: 'none', padding: '10px 16px calc(12px + env(safe-area-inset-bottom))', borderTop: '2px solid var(--neutral-200)', background: 'var(--bg)' }}>
        <TextField value={draft} onChange={setDraft} placeholder="Ask a rule question…"
        leftSlot={
        <button onClick={() => toast('Photo attached', 'camera')} style={{ ...plainIconBtn, width: 30, height: 30 }}>
              <Icon name="camera" size={22} stroke="var(--neutral-500)" strokeWidth={2.2} />
            </button>
        }
        onSubmit={submitQuestion}
        onFocus={() => setInputFocus(true)} onBlur={() => setTimeout(() => setInputFocus(false), 120)}
        rightSlot={
        inputFocus || draft ?
        <button onClick={submitQuestion} style={{
          ...plainIconBtn, width: 34, height: 34, borderRadius: '50%', background: 'var(--tertiary)', border: '2px solid var(--ink)'
        }}>
                <Icon name="arrow-up" size={18} stroke="#fff" strokeWidth={2.6} />
              </button> :

        <button onClick={() => toast('Listening…', 'mic')} style={{ ...plainIconBtn, width: 30, height: 30 }}>
                <Icon name="mic" size={22} stroke="var(--tertiary)" strokeWidth={2.2} />
              </button>

        } />
        
      </div>
    </div>);

}

/* QUESTION sheet */
const COACH_FOLLOWUPS = [
'You may only do one thing per turn: draw 2 train cards, claim a single route, or draw new destination tickets — never a mix.',
'Longer routes are worth disproportionately more points, so it\'s usually worth holding your cards to claim them in one go.',
'Tunnels can cost up to 3 extra matching cards flipped from the deck — keep a small reserve so a tunnel never strands you.',
'Locomotives are wild and count as any color, but taking a face-up locomotive uses your entire turn.',
'On a double route in a 2–3 player game, once one of the two parallel tracks is claimed, the other is locked for everyone.',
'Unfinished destination tickets are subtracted from your score, so only keep ones whose cities you can realistically connect.'];


function QuestionSheet({ state, update, go, toast }) {
  const step = STEPS[state.currentStep] || STEPS[0];
  const close = () => update({ questionSheetOpen: false });
  const [draft, setDraft] = useState('');
  const [focus, setFocus] = useState(false);
  const [thread, setThread] = useState([]);
  const bodyRef = useRef(null);
  const seededFor = useRef(null);

  // seed the thread with the opening question when the sheet opens
  useEffect(() => {
    if (state.questionSheetOpen && state.questionText && state.questionText !== seededFor.current) {
      seededFor.current = state.questionText;
      setThread([{ q: state.questionText, a: step.answer }]);
    }
    if (!state.questionSheetOpen) seededFor.current = null;
  }, [state.questionSheetOpen, state.questionText]);

  // auto-scroll to the newest message whenever the thread grows
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [thread.length, state.questionSheetOpen]);

  const ask = () => {
    const q = draft.trim();
    if (!q) return;
    setThread((t) => [...t, { q, a: COACH_FOLLOWUPS[t.length % COACH_FOLLOWUPS.length] }]);
    setDraft('');
  };

  return (
    <BottomSheet open={state.questionSheetOpen} onClose={close} maxHeight="80%" bodyRef={bodyRef}
    footer={
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
      background: 'var(--surface)', border: 'var(--border-sketch)', borderRadius: 'var(--radius-pill)',
      boxShadow: focus ? 'var(--shadow-sticker-sm)' : 'none'
    }}>
          <button onClick={() => toast && toast('Photo attached', 'camera')} style={{ ...plainIconBtn, width: 28, height: 28 }}>
            <Icon name="camera" size={20} stroke="var(--neutral-500)" strokeWidth={2.2} />
          </button>
          <input value={draft} onChange={(e) => setDraft(e.target.value)}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
      onKeyDown={(e) => {if (e.key === 'Enter') ask();}}
      placeholder="Ask another rule question…"
      style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg1)' }} />
          {draft.trim() ?
      <button onClick={ask} aria-label="Send" style={{ ...plainIconBtn, width: 34, height: 34, borderRadius: '50%', background: 'var(--tertiary)', border: '2px solid var(--ink)' }}>
                <Icon name="arrow-up" size={18} stroke="#fff" strokeWidth={2.6} />
              </button> :
      <button onClick={() => toast && toast('Listening…', 'mic')} style={{ ...plainIconBtn, width: 30, height: 30 }}>
                <Icon name="mic" size={20} stroke="var(--tertiary)" strokeWidth={2.2} />
              </button>}
        </div>
    }>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, position: 'sticky', top: -14, background: 'var(--bg)', paddingTop: 4, paddingBottom: 8, zIndex: 2 }}>
        <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontStyle: 'italic', fontSize: 17, color: 'var(--primary)', letterSpacing: '0.02em' }}>GAME COACH</span>
        <button onClick={close} style={{ ...plainIconBtn, width: 32, height: 32 }}>
          <Icon name="x" size={22} stroke="var(--fg1)" strokeWidth={2.4} />
        </button>
      </div>

      {/* conversation thread (oldest → newest) */}
      {thread.map((m, i) =>
      <div key={i}>
          {/* user question (right) */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
            <div style={{
            maxWidth: '84%', background: 'var(--surface)', border: 'var(--border-sketch)',
            borderRadius: '16px 16px 4px 16px', padding: '12px 15px',
            fontFamily: 'var(--font-body)', fontSize: 15.5, color: 'var(--fg1)', lineHeight: 1.4
          }}>{m.q}</div>
          </div>
          {/* coach answer (left, amber) */}
          <div style={{ display: 'flex', marginBottom: i === thread.length - 1 ? 24 : 18 }}>
            <div style={{
            maxWidth: '88%', background: 'var(--amber-200)', border: 'var(--border-sketch)',
            boxShadow: 'var(--shadow-sticker-sm)', borderRadius: '16px 16px 16px 4px',
            padding: '14px 16px', position: 'relative'
          }}>
              <Icon name="volume-2" size={18} stroke="var(--primary)" strokeWidth={2.2}
            style={{ position: 'absolute', top: 12, right: 12 }} />
              <p style={{ margin: 0, paddingRight: 18, fontFamily: 'var(--font-body)', fontSize: 15.5, lineHeight: 1.5, color: 'var(--ink)' }}>{m.a}</p>
            </div>
          </div>
        </div>
      )}

      {/* premium upsell CTA */}
      <SketchButton variant="amber" full icon="lock" iconRight="arrow-right" onClick={() => go('premium')}>
        Get master strategies with Premium
      </SketchButton>

      {/* back link */}
      <div style={{ textAlign: 'center', marginTop: 18, marginBottom: 6 }}>
        <button onClick={close} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 14, color: 'var(--accent-link)',
          textDecoration: 'underline', textDecorationStyle: 'dashed', textUnderlineOffset: 4
        }}>Got it, back to step {state.currentStep + 1}</button>
      </div>
    </BottomSheet>);

}

/* OPTIONS sheet */
function OptionsSheet({ state, update, go, toast }) {
  const close = () => update({ optionsSheetOpen: false });
  const rows = [
  { icon: 'users', color: 'var(--session-blue)', label: 'Edit Players', act: () => {toast('Edit players', 'users');close();} },
  { icon: 'clock', color: 'var(--secondary)', tile: 'amber', label: 'Change Time', act: () => {toast('Change session time', 'clock');close();} },
  { icon: 'refresh-cw', color: 'var(--session-blue)', label: 'Switch the game master', act: () => {toast('Game master switched', 'refresh-cw');close();} }];

  const tileFg = (c) => c === 'var(--secondary)' ? 'var(--ink)' : '#fff';
  return (
    <BottomSheet open={state.optionsSheetOpen} onClose={close} maxHeight="66%">
      <h2 style={{ fontSize: 28, color: 'var(--primary)', margin: '2px 0 4px' }}>Session Options</h2>
      <div style={{ width: 90, height: 5, background: 'var(--secondary)', borderRadius: 999, marginBottom: 18 }} />

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {rows.map((r) =>
        <button key={r.label} onClick={r.act} style={{
          display: 'flex', alignItems: 'center', gap: 16, padding: '12px 2px',
          background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left'
        }}>
            <div style={{
            width: 46, height: 46, borderRadius: 'var(--radius-sm)', background: r.color,
            border: '2px solid var(--ink)', boxShadow: 'var(--shadow-sticker-sm)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'
          }}>
              <Icon name={r.icon} size={22} stroke={tileFg(r.color)} strokeWidth={2.2} />
            </div>
            <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 18, color: 'var(--fg1)' }}>{r.label}</span>
          </button>
        )}
        <hr style={{ border: 'none', borderTop: '2px solid var(--neutral-200)', margin: '8px 0' }} />
        <button onClick={() => {update({ sessionEndType: 'ended', optionsSheetOpen: false });go('success');}} style={{
          display: 'flex', alignItems: 'center', gap: 16, padding: '12px 2px',
          background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left'
        }}>
          <div style={{
            width: 46, height: 46, borderRadius: 'var(--radius-sm)', background: 'var(--primary)',
            border: '2px solid var(--ink)', boxShadow: 'var(--shadow-sticker-sm)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'
          }}>
            <Icon name="flag" size={22} stroke="#fff" strokeWidth={2.2} />
          </div>
          <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 18, color: 'var(--primary)' }}>End game</span>
        </button>
        <button onClick={() => {update({ sessionEndType: 'paused', optionsSheetOpen: false });go('success');}} style={{
          display: 'flex', alignItems: 'center', gap: 16, padding: '12px 2px',
          background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left'
        }}>
          <div style={{
            width: 46, height: 46, borderRadius: 'var(--radius-sm)', background: 'var(--secondary)',
            border: '2px solid var(--ink)', boxShadow: 'var(--shadow-sticker-sm)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'
          }}>
            <Icon name="pause" size={22} stroke="var(--ink)" strokeWidth={2.2} fill="var(--ink)" />
          </div>
          <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 700, fontSize: 18, color: 'var(--fg1)' }}>Pause game</span>
        </button>
      </div>
    </BottomSheet>);

}

/* ============================== S6c — COACH INTRO ============================== */
function CoachIntroScreen({ go }) {
  const benefits = [
    { icon: 'footprints', color: 'var(--tertiary)', label: 'Sets up your first IRL game', sub: 'step by step' },
    { icon: 'message-circle-question', color: 'var(--session-blue)', label: 'Answers your questions mid-session', sub: 'voice or text' },
    { icon: 'rotate-ccw', color: 'var(--primary)', label: 'Reviews your online games', sub: 'move by move' },
    { icon: 'brain', color: 'var(--ink)', label: 'Gets smarter the more you play', sub: null },
  ];
  return (
    <div className="scroll" style={{
      flex: 1, overflowY: 'auto', background: 'var(--premium-amber)',
      display: 'flex', flexDirection: 'column', padding: '18px 24px 30px',
    }}>
      <button onClick={() => go('guide')} style={{ ...plainIconBtn, alignSelf: 'flex-start', marginLeft: -8 }}>
        <Icon name="x" size={28} stroke="var(--ink)" strokeWidth={2.4} />
      </button>

      {/* heading */}
      <div style={{ textAlign: 'center', padding: '14px 0 24px' }}>
        <h1 style={{ fontSize: 33, margin: 0, lineHeight: 1.04, maxWidth: 300, marginInline: 'auto' }}>Your coach. Before, during &amp; after.</h1>
        <p style={{ margin: '12px 0 0', color: 'var(--ink)', fontSize: 16 }}>However you play — IRL or online.</p>
      </div>

      {/* benefit rows */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22, padding: '4px 0 24px' }}>
        {benefits.map((b) =>
        <div key={b.label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
            width: 48, height: 48, flex: 'none', borderRadius: 'var(--radius-sm)', background: b.color,
            border: '2px solid var(--ink)', boxShadow: 'var(--shadow-sticker-sm)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
              <Icon name={b.icon} size={24} stroke={b.color === 'var(--secondary)' ? 'var(--ink)' : '#fff'} strokeWidth={2.2} />
            </div>
            <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 19, color: 'var(--ink)', lineHeight: 1.14 }}>
              {b.label}
              {b.sub && <span style={{ fontFamily: 'var(--font-body)', fontWeight: 400, fontSize: 15, color: 'var(--ink-soft)' }}> · {b.sub}</span>}
            </span>
          </div>
        )}
      </div>

      {/* divider */}
      <div style={{ height: 2, background: 'var(--ink)', marginBottom: 20 }} />

      <SketchButton variant="ink" size="lg" full iconRight="arrow-right" onClick={() => go('premium')}>
        Unlock the full experience
      </SketchButton>
      <button onClick={() => go('guide')} style={{
        background: 'none', border: 'none', cursor: 'pointer', margin: '16px auto 0',
        fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 14, color: 'var(--ink)',
      }}>Not now</button>
    </div>);

}

Object.assign(window, { IrlSetupScreen, StepGuideScreen, CoachIntroScreen, QuestionSheet, OptionsSheet, STEPS });