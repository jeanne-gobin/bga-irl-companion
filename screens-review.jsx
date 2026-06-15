/* BGA IRL Companion — screens-review.jsx
   S11 Session Detail · S12 Game Review (REVIEW / BEST MOVE).
   Props: { go, toast, state, update }. */

/* ============================== MOCK DATA ============================== */
const SESSION_DETAIL = {
  title: 'The Great Train Robbery of June',
  game: 'Ticket to Ride',
  type: 'ONLINE',
  date: 'Today',
  duration: '1h',
  players: ['Alex Rivers', 'Sophie M.'],
  result: 'Win',
  kpis: [
    { label: 'Win streak vs Sophie', value: '3 in a row', highlight: true },
    { label: 'Longest route claimed', value: 'Montreal → Vancouver', highlight: false },
    { label: 'Tickets completed', value: '4 / 5', highlight: false },
    { label: 'Turns played', value: '23', highlight: false },
  ],
  highlights: [
    "You blocked Sophie's key route on turn 8.",
    'Your longest route gave you a +10 bonus.',
  ],
};

const REVIEW_MOVES = [
  {
    id: 1,
    description: 'Alex claims the short route Kansas City → Saint Louis.',
    expertComment: 'Safe opening move. Secures an early point without overcommitting.',
    bestMove: 'Claiming Denver → Kansas City instead would have opened the western corridor earlier.',
    diagram: 'route_1',
    contributor: { name: 'MeepleMaster', avatar: 'MM', isVirtual: false },
  },
  {
    id: 2,
    description: 'Alex draws two train car cards instead of claiming a route.',
    expertComment: 'Good patience. Hand was too weak to commit to a long route.',
    bestMove: 'Drawing a destination ticket here had a 40% chance of a high-value card.',
    diagram: 'hand_2',
    contributor: { name: 'MeepleMaster', avatar: 'MM', isVirtual: false },
  },
  {
    id: 3,
    description: "Alex blocks Sophie's route by claiming Chicago → Pittsburgh.",
    expertComment: 'Excellent read. This forced Sophie to reroute, costing her 3 turns.',
    bestMove: 'This was the best move available. Well played.',
    diagram: 'block_3',
    contributor: { name: 'Coach', avatar: '🤖', isVirtual: true },
  },
  {
    id: 4,
    description: 'Alex completes the New York → Los Angeles destination ticket.',
    expertComment: 'Decisive finish. Completing this ticket secured the win.',
    bestMove: 'No better move existed here. Clean execution.',
    diagram: 'finish_4',
    contributor: { name: 'MeepleMaster', avatar: 'MM', isVirtual: false },
  },
];

/* ============================== S11 — SESSION DETAIL ============================== */
function SessionDetailScreen({ go, toast }) {
  const d = SESSION_DETAIL;
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg)' }}>
      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: 0, background: 'var(--bg)' }}>
        {/* ===== HERO — full game image on black ===== */}
        <div style={{ position: 'relative', background: 'var(--ink)' }}>
          <div style={{ position: 'relative' }}>
            <img src="images/ttr-immersive.jpg" alt={d.game} draggable={false}
              style={{ display: 'block', width: '100%', height: 340, objectFit: 'cover' }} />
            {/* legibility scrim — fades image into black at the bottom */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(28,24,21,0.30) 0%, rgba(28,24,21,0) 30%, rgba(28,24,21,0.55) 62%, var(--ink) 100%)' }} />
            {/* back */}
            <button onClick={() => go('feed')} aria-label="Back to feed" style={{
              position: 'absolute', top: 14, left: 14, width: 40, height: 40, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'var(--surface)', border: '2px solid var(--ink)', borderRadius: '50%',
              boxShadow: 'var(--shadow-sticker-sm)',
            }}>
              <Icon name="arrow-left" size={22} stroke="var(--ink)" strokeWidth={2.4} />
            </button>
            {/* Play again — accessible on top */}
            <button onClick={() => toast('Starting a new session…', 'play')} style={{
              position: 'absolute', top: 14, right: 14, cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '9px 15px',
              background: 'var(--surface)', border: '2px solid var(--ink)', borderRadius: 999,
              boxShadow: 'var(--shadow-sticker-sm)',
              fontFamily: 'var(--font-label)', fontWeight: 800, fontSize: 12.5, letterSpacing: '0.02em', color: 'var(--ink)',
            }}>
              <Icon name="rotate-ccw" size={15} stroke="var(--ink)" strokeWidth={2.6} /> Play again
            </button>

            {/* info overlaid on the faded bottom of the image */}
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '0 18px 30px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 13 }}>
                <Badge tone="blue" style={{ fontSize: 10 }}>{d.type}</Badge>
                <Badge tone="teal" sketch style={{ fontSize: 10 }}><Icon name="trophy" size={12} stroke="#fff" strokeWidth={2.4} />{d.result}</Badge>
                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-label)', fontSize: 11, color: 'rgba(255,255,255,0.82)' }}>
                  {`${d.duration} · ${d.players.length} players`}
                </span>
              </div>
              <h1 style={{ margin: 0, fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 27, lineHeight: 1.04, color: '#fff', textWrap: 'pretty', textShadow: '0 2px 12px rgba(0,0,0,0.45)' }}>{d.title}</h1>
              <div style={{ fontFamily: 'var(--font-label)', fontSize: 12, letterSpacing: '0.03em', color: 'rgba(255,255,255,0.72)', marginTop: 9 }}>{d.game} · {d.date}</div>
            </div>
          </div>

          {/* rough torn-paper edge */}
          <svg viewBox="0 0 400 26" preserveAspectRatio="none" style={{ display: 'block', position: 'absolute', left: 0, right: 0, bottom: -1, width: '100%', height: 26 }}>
            <path d="M0,26 L0,12 L17,4 L37,14 L57,5 L79,16 L101,4 L123,13 L146,3 L169,15 L191,6 L214,14 L238,3 L262,15 L287,6 L311,14 L335,4 L359,15 L381,6 L400,13 L400,26 Z" fill="var(--bg)" />
          </svg>
        </div>

        {/* ===== paper content ===== */}
        <div style={{ padding: '18px 16px 26px' }}>
          {/* Game Review encart — premium CTA */}
          <div style={{ position: 'relative', marginBottom: 26 }}>
            {/* PREMIUM tag on top */}
            <div style={{
              position: 'absolute', top: -11, left: 16, zIndex: 2,
              display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 11px',
              background: 'var(--ink)', borderRadius: 999, border: '2px solid var(--ink)',
              fontFamily: 'var(--font-label)', fontWeight: 800, fontSize: 10, letterSpacing: '0.12em', color: 'var(--secondary)',
            }}>
              <Icon name="crown" size={13} stroke="var(--secondary)" fill="var(--secondary)" strokeWidth={2} /> PREMIUM
            </div>
            <button onClick={() => go('game-review')} style={{
              display: 'flex', alignItems: 'stretch', gap: 0, width: '100%', textAlign: 'left', cursor: 'pointer',
              background: 'var(--premium-amber)', border: 'var(--border-sketch)', borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-sticker)', overflow: 'hidden', padding: 0,
            }}>
              {/* left: catchy title + subtitle */}
              <div style={{ flex: 1, minWidth: 0, padding: '20px 14px 16px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 10, letterSpacing: '0.12em', color: 'var(--ink-soft)', marginBottom: 5 }}>GAME REVIEW</div>
                <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 19, lineHeight: 1.08, color: 'var(--ink)', textWrap: 'pretty' }}>Relive your winning run</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--ink-soft)', marginTop: 5 }}>{`${REVIEW_MOVES.length} moves analyzed by @MeepleMaster`}</div>
              </div>
              {/* right: game thumbnail with play button */}
              <div style={{ position: 'relative', flex: 'none', width: 104, alignSelf: 'stretch', borderLeft: '2px solid var(--ink)' }}>
                <img src="images/covers/ttr-board-full.png" alt="" draggable={false}
                  style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(28,24,21,0.28)' }} />
                <div style={{
                  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
                  width: 46, height: 46, borderRadius: '50%', background: 'var(--surface)', border: '2.5px solid var(--ink)',
                  boxShadow: 'var(--shadow-sticker-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon name="play" size={22} stroke="var(--ink)" fill="var(--ink)" strokeWidth={1.5} style={{ marginLeft: 2 }} />
                </div>
              </div>
            </button>
          </div>

          {/* KPI 2x2 grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {d.kpis.map((k, i) => (
            <div key={i} style={{
              position: 'relative', overflow: 'hidden',
              background: 'var(--surface)', borderRadius: 'var(--radius-md)',
              border: k.highlight ? 'var(--border-sketch)' : '2px solid var(--neutral-200)',
              boxShadow: k.highlight ? 'var(--shadow-sticker)' : 'var(--shadow-soft)',
              padding: '15px 14px 13px', paddingLeft: k.highlight ? 18 : 14,
            }}>
              {k.highlight && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 7, background: 'var(--primary)' }} />}
              <div style={{
                fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 21, lineHeight: 1.08,
                color: k.highlight ? 'var(--primary)' : 'var(--fg1)',
              }}>{k.value}</div>
              <div style={{
                fontFamily: 'var(--font-label)', fontSize: 10, letterSpacing: '0.05em',
                textTransform: 'uppercase', color: 'var(--fg3)', marginTop: 6,
              }}>{k.label}</div>
            </div>
          ))}
        </div>

        {/* highlights */}
        <div style={{ fontFamily: 'var(--font-label)', fontWeight: 800, fontSize: 12, letterSpacing: '0.1em', color: 'var(--ink)', margin: '26px 2px 12px' }}>
          NOTABLE MOVES
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          {d.highlights.map((h, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}>
              <Icon name="arrow-up-right" size={20} stroke="var(--tertiary)" strokeWidth={2.6} style={{ marginTop: 1 }} />
              <span style={{ flex: 1, fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.45, color: 'var(--fg1)' }}>{h}</span>
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>);

}

/* ============================== S12 — REVIEW DIAGRAM ============================== */
const RV_CITIES = {
  SEA: [10, 16], DEN: [33, 36], LA: [13, 56], KC: [50, 42],
  STL: [61, 47], CHI: [64, 24], PIT: [80, 30], NY: [92, 19], MIA: [86, 60],
};
const RV_BASE = [
  ['SEA', 'DEN'], ['DEN', 'LA'], ['DEN', 'KC'], ['KC', 'STL'],
  ['STL', 'CHI'], ['CHI', 'PIT'], ['PIT', 'NY'], ['KC', 'CHI'],
  ['STL', 'MIA'], ['SEA', 'CHI'], ['LA', 'KC'], ['NY', 'MIA'],
];
const NY_LA = [['NY', 'PIT'], ['PIT', 'CHI'], ['CHI', 'KC'], ['KC', 'DEN'], ['DEN', 'LA']];
const RV_DIAGRAMS = {
  route_1: { review: [['KC', 'STL']], best: [['DEN', 'KC']] },
  hand_2: { review: [], best: NY_LA },
  block_3: { review: [['CHI', 'PIT']], best: [['CHI', 'PIT']] },
  finish_4: { review: NY_LA, best: NY_LA },
};

function ReviewDiagram({ diagram, mode }) {
  const cfg = RV_DIAGRAMS[diagram] || RV_DIAGRAMS.route_1;
  const path = mode === 'best' ? cfg.best : cfg.review;
  const seg = ([a, b]) => ({ x1: RV_CITIES[a][0], y1: RV_CITIES[a][1], x2: RV_CITIES[b][0], y2: RV_CITIES[b][1] });
  const isYellow = mode === 'best';
  const accent = isYellow ? 'var(--secondary)' : 'var(--primary)';
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: '#EAF0E6', borderRadius: 'var(--radius-sm)',
    }}>
      <svg viewBox="0 0 100 72" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {/* base network */}
        {RV_BASE.map((r, i) => {
          const s = seg(r);
          return <line key={'b' + i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
            stroke="#C7CFC0" strokeWidth="1.6" strokeDasharray="3 2.4" strokeLinecap="round" />;
        })}
        {/* in best mode keep the played (review) path faint red underneath */}
        {isYellow && cfg.review.map((r, i) => {
          const s = seg(r);
          return <line key={'r' + i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
            stroke="var(--primary)" strokeWidth="2.6" strokeLinecap="round" opacity="0.45" />;
        })}
        {/* highlighted path */}
        {path.map((r, i) => {
          const s = seg(r);
          return (
            <g key={'h' + i}>
              <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
                stroke="var(--ink)" strokeWidth="4.4" strokeLinecap="round" />
              <line x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2}
                stroke={accent} strokeWidth="3" strokeLinecap="round"
                strokeDasharray={isYellow ? '5 3' : 'none'}
                style={isYellow ? { animation: 'dashMove 700ms linear infinite' } : {}} />
            </g>
          );
        })}
        {/* cities */}
        {Object.keys(RV_CITIES).map((k) => {
          const [x, y] = RV_CITIES[k];
          const onPath = path.some((p) => p.includes(k));
          return <circle key={k} cx={x} cy={y} r="2.6"
            fill={onPath ? accent : '#fff'} stroke="var(--ink)" strokeWidth="1.4" />;
        })}
      </svg>
      {/* mode tag */}
      <div style={{ position: 'absolute', top: 10, left: 10 }}>
        <Badge tone={isYellow ? 'amber' : 'red'} sketch style={{ fontSize: 9.5, padding: '4px 9px' }}>
          {isYellow ? 'Could have played' : 'What happened'}
        </Badge>
      </div>
      {diagram === 'hand_2' && !isYellow && (
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 12, textAlign: 'center',
          fontFamily: 'var(--font-label)', fontSize: 10.5, color: 'var(--fg2)',
        }}>Drew 2 cards — no route claimed</div>
      )}
    </div>
  );
}

/* ============================== S12 — GAME REVIEW ============================== */
const REVIEW_ANSWERS = [
  'Great question — on move 3, claiming that route was optimal because Sophie had already collected 6 blue cards.',
  'Blocking is worth it when it costs your opponent more turns than it costs you. Here it set Sophie back 3 turns for a single route.',
  'Holding train cards pays off when you can claim a long route in one go — longer routes score disproportionately more points.',
  'Destination tickets are high-risk, high-reward: completed ones add to your score, but unfinished ones are subtracted at the end.',
  'Yes — once you commit to the western corridor early, you control the longest routes and force opponents into shorter, lower-value plays.',
  'Locomotives are wild and count as any color, but grabbing a face-up one uses your whole turn, so spend them on routes you can\'t otherwise complete.',
];
function GameReviewScreen({ go, toast }) {
  const [idx, setIdx] = useState(0);
  const [mode, setMode] = useState('review'); // 'review' | 'best'
  const [dir, setDir] = useState(1);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [chat, setChat] = useState('');
  const [thread, setThread] = useState([]);
  const sheetBodyRef = useRef(null);

  const total = REVIEW_MOVES.length;
  const move = REVIEW_MOVES[idx];
  const atFirst = idx === 0;
  const atLast = idx === total - 1;
  const c = move.contributor;

  const goMove = (next) => {
    setDir(next > idx ? 1 : -1);
    setMode('review');
    setIdx(next);
  };
  const next = () => { if (atLast) go('session-detail'); else goMove(idx + 1); };
  const prev = () => { if (!atFirst) goMove(idx - 1); };

  const askSubmit = () => {
    const q = chat.trim() || 'Why was move 3 the best play?';
    setThread((t) => [...t, { q, a: REVIEW_ANSWERS[t.length % REVIEW_ANSWERS.length] }]);
    setChat('');
    setSheetOpen(true);
  };

  // auto-scroll the sheet to the newest message
  useEffect(() => {
    if (sheetBodyRef.current) sheetBodyRef.current.scrollTop = sheetBodyRef.current.scrollHeight;
  }, [thread.length, sheetOpen]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg)' }}>
      {/* top bar */}
      <div style={{
        flex: 'none', display: 'flex', alignItems: 'center', gap: 10,
        padding: '14px 16px 12px', background: 'var(--bg)',
      }}>
        <button onClick={() => go('session-detail')} aria-label="Back" style={{ ...plainIconBtn, width: 38, height: 38, marginLeft: -6 }}>
          <Icon name="arrow-left" size={24} stroke="var(--ink)" strokeWidth={2.4} />
        </button>
        <div style={{ flex: 1, textAlign: 'left', fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 17, letterSpacing: '0.04em', color: 'var(--fg1)' }}>GAME REVIEW</div>
        <button onClick={() => toast('Starting a new online session…', 'play')} aria-label="Play again" style={{
          height: 38, marginRight: -4, padding: '0 6px', cursor: 'pointer',
          background: 'none', border: 'none', display: 'inline-flex', alignItems: 'center', gap: 5,
          fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 12, letterSpacing: '0.02em', color: 'var(--accent-link)',
        }}>
          <Icon name="rotate-ccw" size={16} stroke="var(--accent-link)" strokeWidth={2.4} />
          Play again
        </button>
      </div>

      {/* scroll body */}
      <div key={idx} className="scroll" style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflowY: 'auto', padding: '10px 18px 12px', animation: `slideInRight 280ms ease` }}>
        {/* taped move card — mirrors the setup tunnel step card */}
        <div style={{ position: 'relative', marginTop: 12, flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          {/* red "tape" accent */}
          <div style={{
            position: 'absolute', top: -11, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
            width: 76, height: 22, background: 'var(--primary)', border: '2px solid var(--ink)', zIndex: 2,
          }} />
          <div style={{
            flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column',
            background: 'var(--surface)', border: '3px solid var(--ink)',
            boxShadow: 'var(--shadow-sticker)', borderRadius: 'var(--radius-lg)',
            padding: '16px 18px 16px',
          }}>
            {/* header: move count + REVIEW / BEST MOVE toggle */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
              <span style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 12, letterSpacing: '0.04em', color: 'var(--fg3)' }}>{`Move ${idx + 1} / ${total}`}</span>
              <div style={{ display: 'inline-flex', border: '2px solid var(--ink)', borderRadius: 999, overflow: 'hidden', boxShadow: 'var(--shadow-sticker-sm)' }}>
                {[{ id: 'review', label: 'REVIEW' }, { id: 'best', label: 'BEST MOVE' }].map((t, i) => {
                  const active = mode === t.id;
                  return (
                    <button key={t.id} onClick={() => setMode(t.id)} style={{
                      cursor: 'pointer', padding: '7px 14px', border: 'none',
                      borderLeft: i ? '2px solid var(--ink)' : 'none',
                      background: active ? 'var(--ink)' : 'var(--surface)',
                      color: active ? '#fff' : 'var(--fg2)',
                      fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 11, letterSpacing: '0.05em',
                      transition: 'background 140ms ease, color 140ms ease', whiteSpace: 'nowrap',
                    }}>{t.label}</button>);
                })}
              </div>
            </div>

            {/* listen */}
            <button onClick={() => toast('Playing audio…', 'volume-2')} style={{ ...plainIconBtn, width: 32, height: 32, marginLeft: -4 }}>
              <Icon name="volume-2" size={22} stroke="var(--primary)" strokeWidth={2.2} />
            </button>

            {/* move description (the "instruction") */}
            <p style={{ margin: '2px 0 12px', fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 19, lineHeight: 1.15, color: 'var(--fg1)' }}>
              {move.description}
            </p>

            {/* diagram — flexes to fill remaining card height */}
            <div key={mode} style={{
              flex: 1, minHeight: 120, borderRadius: 'var(--radius-sm)', overflow: 'hidden',
              border: '2px solid var(--ink)', animation: 'fadeSwap 260ms ease',
            }}>
              <ReviewDiagram diagram={move.diagram} mode={mode} />
            </div>
          </div>
        </div>

        {/* comment bubble */}
        <div key={mode + '-bubble'} style={{
          flex: 'none', marginTop: 12,
          background: mode === 'best' ? 'var(--amber-200)' : 'var(--surface-inset)',
          border: mode === 'best' ? 'var(--border-sketch)' : '2px solid var(--neutral-200)',
          boxShadow: mode === 'best' ? 'var(--shadow-sticker-sm)' : 'none',
          borderRadius: '4px 16px 16px 16px', padding: '14px 15px',
          animation: 'fadeSwap 260ms ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 9 }}>
            {c.isVirtual ? (
              <div style={{
                width: 30, height: 30, borderRadius: '50%', flex: 'none',
                background: 'var(--secondary)', border: '2px solid var(--ink)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
              }}>{c.avatar}</div>
            ) : (
              <Avatar initials={c.avatar} size={30} bg="var(--tertiary)" />
            )}
            <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 15, color: 'var(--ink)' }}>{c.name}</span>
            {c.isVirtual
              ? <Badge tone="amber" pill style={{ fontSize: 9, padding: '3px 8px' }}>Coach</Badge>
              : <Badge tone="teal" pill style={{ fontSize: 9, padding: '3px 8px' }}>Top Contributor</Badge>}
          </div>
          <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 15, lineHeight: 1.5, color: 'var(--ink)' }}>
            {mode === 'best' ? move.bestMove : move.expertComment}
          </p>
        </div>

        {/* step dots — mirrors the setup tunnel progress */}
        <div style={{ flex: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 9, marginTop: 14 }}>
          {REVIEW_MOVES.map((m, i) => {
            const active = i === idx;
            const done = i < idx;
            return (
              <button key={m.id} onClick={() => goMove(i)} aria-label={`Go to move ${i + 1}`} style={{
                flex: 'none', padding: 0, border: 'none', cursor: 'pointer', background: 'none',
                display: 'flex', alignItems: 'center',
              }}>
                <span style={{
                  width: active ? 26 : 10, height: 10, borderRadius: 999,
                  background: active ? 'var(--accent-link)' : done ? 'var(--fg3)' : 'var(--neutral-300)',
                  border: '2px solid var(--ink)',
                  transition: 'width 200ms cubic-bezier(.22,1,.4,1), background 160ms ease',
                }} />
              </button>);
          })}
        </div>

        {/* prev / next — under the stepper dots */}
        <div style={{ flex: 'none', display: 'flex', gap: 12, marginTop: 14 }}>
          <SketchButton variant="outline" full icon="arrow-left" onClick={prev} disabled={atFirst} style={{ flex: 1 }}>Previous</SketchButton>
          <SketchButton variant="blue" full iconRight="arrow-right" onClick={next} style={{ flex: 1 }}>
            {atLast ? 'Finish' : 'Next'}
          </SketchButton>
        </div>
      </div>

      {/* chat input + navigation footer */}
      <div style={{ flex: 'none', borderTop: '2px solid var(--ink)', background: 'var(--bg)', padding: '10px 16px calc(12px + env(safe-area-inset-bottom))' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 9, marginBottom: 10,
          padding: '8px 12px', borderRadius: 999, background: 'var(--surface)',
          border: '2px solid var(--neutral-300)',
        }}>
          <button onClick={() => toast('Photo attached', 'camera')} style={{ ...plainIconBtn, width: 28, height: 28 }}>
            <Icon name="camera" size={20} stroke="var(--neutral-500)" strokeWidth={2.2} />
          </button>
          <input value={chat} onChange={(e) => setChat(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') askSubmit(); }}
            placeholder="Ask about this move…"
            style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg1)' }} />
          {chat.trim()
            ? <button onClick={askSubmit} aria-label="Send" style={{ ...plainIconBtn, width: 32, height: 32, borderRadius: '50%', background: 'var(--tertiary)', border: '2px solid var(--ink)' }}>
                <Icon name="arrow-up" size={17} stroke="#fff" strokeWidth={2.6} />
              </button>
            : <button onClick={() => toast('Listening…', 'mic')} style={{ ...plainIconBtn, width: 28, height: 28 }}>
                <Icon name="mic" size={20} stroke="var(--tertiary)" strokeWidth={2.2} />
              </button>}
        </div>
      </div>

      {/* answer bottom sheet — persistent coach conversation */}
      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} maxHeight="80%" bodyRef={sheetBodyRef}
        footer={
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
            background: 'var(--surface)', border: 'var(--border-sketch)', borderRadius: 'var(--radius-pill)',
          }}>
            <button onClick={() => toast('Photo attached', 'camera')} style={{ ...plainIconBtn, width: 28, height: 28 }}>
              <Icon name="camera" size={20} stroke="var(--neutral-500)" strokeWidth={2.2} />
            </button>
            <input value={chat} onChange={(e) => setChat(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') askSubmit(); }}
              placeholder="Ask another question…"
              style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--fg1)' }} />
            {chat.trim()
              ? <button onClick={askSubmit} aria-label="Send" style={{ ...plainIconBtn, width: 34, height: 34, borderRadius: '50%', background: 'var(--tertiary)', border: '2px solid var(--ink)' }}>
                  <Icon name="arrow-up" size={18} stroke="#fff" strokeWidth={2.6} />
                </button>
              : <button onClick={() => toast('Listening…', 'mic')} style={{ ...plainIconBtn, width: 30, height: 30 }}>
                  <Icon name="mic" size={20} stroke="var(--tertiary)" strokeWidth={2.2} />
                </button>}
          </div>
        }>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, position: 'sticky', top: -14, background: 'var(--bg)', paddingTop: 4, paddingBottom: 8, zIndex: 2 }}>
          <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontStyle: 'italic', fontSize: 17, color: 'var(--primary)', letterSpacing: '0.02em' }}>GAME COACH</span>
          <button onClick={() => setSheetOpen(false)} style={{ ...plainIconBtn, width: 32, height: 32 }}>
            <Icon name="x" size={22} stroke="var(--fg1)" strokeWidth={2.4} />
          </button>
        </div>

        {/* conversation thread (oldest → newest) */}
        {thread.map((m, i) => (
          <div key={i}>
            {/* user question (right) */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 14 }}>
              <div style={{
                maxWidth: '84%', background: 'var(--surface)', border: 'var(--border-sketch)',
                borderRadius: '16px 16px 4px 16px', padding: '12px 15px',
                fontFamily: 'var(--font-body)', fontSize: 15.5, color: 'var(--fg1)', lineHeight: 1.4,
              }}>{m.q}</div>
            </div>
            {/* coach answer (left, amber) */}
            <div style={{ display: 'flex', marginBottom: i === thread.length - 1 ? 8 : 18 }}>
              <div style={{
                maxWidth: '88%', background: 'var(--amber-200)', border: 'var(--border-sketch)',
                boxShadow: 'var(--shadow-sticker-sm)', borderRadius: '16px 16px 16px 4px',
                padding: '14px 16px', position: 'relative',
              }}>
                <Icon name="volume-2" size={18} stroke="var(--primary)" strokeWidth={2.2}
                  style={{ position: 'absolute', top: 12, right: 12 }} />
                <p style={{ margin: 0, paddingRight: 18, fontFamily: 'var(--font-body)', fontSize: 15.5, lineHeight: 1.5, color: 'var(--ink)' }}>{m.a}</p>
              </div>
            </div>
          </div>
        ))}
      </BottomSheet>
    </div>);

}

Object.assign(window, { SessionDetailScreen, GameReviewScreen });
