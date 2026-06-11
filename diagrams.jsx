/* BGA IRL Companion — diagrams.jsx
   Flat div compositions standing in for each setup step's illustration.
   Pure colored rectangles + labels, in the brand palette. */

const diagCard = {
  width: '100%', aspectRatio: '1 / 0.82', background: 'var(--neutral-50)',
  border: '2px solid var(--ink)', borderRadius: 'var(--radius-sm)',
  position: 'relative', overflow: 'hidden',
};
const diagLabel = {
  position: 'absolute', bottom: 8, left: 10,
  fontFamily: 'var(--font-label)', fontSize: 10, fontWeight: 600,
  letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--fg3)',
};
const TRAIN_COLORS = ['var(--primary)', 'var(--secondary)', 'var(--tertiary)', 'var(--session-blue)', 'var(--ink)'];

/* 1 — Board: map with colored routes + city nodes */
function DiagramBoard() {
  const routes = [
    { x1: 16, y1: 30, x2: 42, y2: 18, c: 'var(--primary)' },
    { x1: 42, y1: 18, x2: 74, y2: 26, c: 'var(--session-blue)' },
    { x1: 16, y1: 30, x2: 30, y2: 62, c: 'var(--secondary)' },
    { x1: 30, y1: 62, x2: 58, y2: 74, c: 'var(--tertiary)' },
    { x1: 58, y1: 74, x2: 82, y2: 58, c: 'var(--primary)' },
    { x1: 74, y1: 26, x2: 82, y2: 58, c: 'var(--ink)' },
    { x1: 42, y1: 18, x2: 30, y2: 62, c: 'var(--session-blue)' },
  ];
  const cities = [[16,30],[42,18],[74,26],[30,62],[58,74],[82,58]];
  return (
    <div style={{ ...diagCard, background: '#EAF0E6' }}>
      <svg viewBox="0 0 100 90" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        {routes.map((r, i) => (
          <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2}
            stroke={r.c} strokeWidth="2.4" strokeDasharray="4 2.5" strokeLinecap="round" />
        ))}
        {cities.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.4" fill="#fff" stroke="var(--ink)" strokeWidth="1.6" />
        ))}
      </svg>
      <span style={diagLabel}>Game board · routes &amp; cities</span>
    </div>
  );
}

/* 2 — Trains: a player's color set of 45 pieces */
function DiagramTrains() {
  const pieces = Array.from({ length: 45 });
  return (
    <div style={diagCard}>
      <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', gap: 8 }}>
        {TRAIN_COLORS.map((c, i) => (
          <div key={i} style={{
            width: 22, height: 22, borderRadius: 5, background: c,
            border: '2px solid var(--ink)',
            boxShadow: i === 3 ? '0 0 0 3px var(--session-blue)' : 'none',
          }} />
        ))}
      </div>
      <div style={{
        position: 'absolute', top: 50, left: 12, right: 12, bottom: 30,
        display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: 4, alignContent: 'start',
      }}>
        {pieces.map((_, i) => (
          <div key={i} style={{
            height: 11, borderRadius: '3px 6px 3px 3px',
            background: 'var(--session-blue)', border: '1.5px solid var(--ink)',
          }} />
        ))}
      </div>
      <span style={diagLabel}>Pick a color · take 45 trains</span>
    </div>
  );
}

/* 3 — Cards: deck + 5 face-up + a hand of 4 */
function DiagramCards() {
  const faceUp = ['var(--primary)', 'var(--secondary)', 'var(--tertiary)', 'var(--session-blue)', 'var(--neutral-300)'];
  return (
    <div style={diagCard}>
      {/* deck */}
      <div style={{ position: 'absolute', top: 16, left: 14 }}>
        {[6, 3, 0].map((o, i) => (
          <div key={i} style={{
            position: 'absolute', left: o, top: o, width: 34, height: 46,
            borderRadius: 5, background: 'var(--ink)', border: '2px solid var(--ink)',
          }} />
        ))}
        <div style={{
          position: 'relative', width: 34, height: 46, borderRadius: 5,
          background: 'var(--neutral-700)', border: '2px solid var(--ink)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="train-front" size={16} stroke="#fff" />
        </div>
      </div>
      {/* 5 face up */}
      <div style={{ position: 'absolute', top: 16, left: 70, right: 12, display: 'flex', gap: 5 }}>
        {faceUp.map((c, i) => (
          <div key={i} style={{
            flex: 1, height: 46, borderRadius: 5, background: c,
            border: '2px solid var(--ink)',
          }} />
        ))}
      </div>
      {/* hand of 4 (fanned) */}
      <div style={{ position: 'absolute', bottom: 26, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        {['var(--secondary)', 'var(--primary)', 'var(--tertiary)', 'var(--secondary)'].map((c, i) => (
          <div key={i} style={{
            width: 26, height: 38, borderRadius: 5, background: c,
            border: '2px solid var(--ink)', marginLeft: i ? -8 : 0,
            transform: `rotate(${(i - 1.5) * 7}deg)`, transformOrigin: 'bottom center',
          }} />
        ))}
      </div>
      <span style={diagLabel}>Deal 4 · flip 5 face up</span>
    </div>
  );
}

/* 4 — Destination tickets: 3 route cards */
function DiagramTickets() {
  const tix = [
    { from: 'NYC', to: 'SEA', pts: 22 },
    { from: 'LA', to: 'CHI', pts: 16 },
    { from: 'BOS', to: 'MIA', pts: 12 },
  ];
  return (
    <div style={diagCard}>
      <div style={{
        position: 'absolute', inset: 0, padding: '16px 14px 30px',
        display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center',
      }}>
        {tix.map((t, i) => (
          <div key={i} style={{
            background: '#fff', border: '2px solid var(--ink)', borderRadius: 6,
            padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 8,
            transform: `rotate(${(i - 1) * 1.5}deg)`,
          }}>
            <Badge tone="blue" pill style={{ fontSize: 9, padding: '3px 7px' }}>{t.from}</Badge>
            <div style={{ flex: 1, borderTop: '2px dashed var(--neutral-400)' }} />
            <Badge tone="red" pill style={{ fontSize: 9, padding: '3px 7px' }}>{t.to}</Badge>
            <span style={{
              fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 14,
              color: 'var(--secondary)', WebkitTextStroke: '0.6px var(--ink)',
            }}>{t.pts}</span>
          </div>
        ))}
      </div>
      <span style={diagLabel}>3 destination tickets · keep ≥ 2</span>
    </div>
  );
}

/* 5 — Markers: scoring track with pawns on "1" */
function DiagramMarkers() {
  const cells = Array.from({ length: 12 });
  return (
    <div style={diagCard}>
      <div style={{
        position: 'absolute', top: 22, left: 12, right: 12,
        display: 'flex', flexWrap: 'wrap', gap: 4,
      }}>
        {cells.map((_, i) => (
          <div key={i} style={{
            width: 'calc((100% - 20px) / 6)', height: 18,
            border: '1.5px solid var(--neutral-400)', borderRadius: 3,
            background: i === 0 ? 'var(--amber-100)' : '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-label)', fontSize: 9, color: 'var(--fg3)',
          }}>{i === 0 ? '1' : i === 11 ? '…' : ''}</div>
        ))}
      </div>
      <div style={{ position: 'absolute', top: 54, left: 12, display: 'flex', gap: 6 }}>
        {TRAIN_COLORS.slice(0, 4).map((c, i) => (
          <div key={i} style={{
            width: 16, height: 16, borderRadius: '50%', background: c,
            border: '2px solid var(--ink)',
          }} />
        ))}
      </div>
      <span style={diagLabel}>Scoring markers on “1”</span>
    </div>
  );
}

const DIAGRAMS = {
  board: DiagramBoard,
  trains: DiagramTrains,
  cards: DiagramCards,
  tickets: DiagramTickets,
  markers: DiagramMarkers,
};

function StepDiagram({ kind }) {
  const Cmp = DIAGRAMS[kind] || DiagramBoard;
  return <Cmp />;
}

Object.assign(window, { StepDiagram });
