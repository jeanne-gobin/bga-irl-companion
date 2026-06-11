/* BGA IRL Companion — screens-unboxing.jsx
   S3b — Unboxing. Bridges the digital "Buy" moment to the physical game.
   Two sub-states driven by local `phase`: BOX → (opening) → LEAFLET.
   Reached from S3 Post-game ("Buy the boardgame"); LEAFLET → S5 (irl-setup). */

/* ---------- FauxQR: a styled, QR-like module grid (decorative) ---------- */
function FauxQR({ size = 234 }) {
  const n = 25;
  // finder square: dark on the 7×7 outer ring or the central 3×3
  const inFinder = (x, y) => {
    const corners = [[0, 0], [n - 7, 0], [0, n - 7]];
    for (const [ox, oy] of corners) {
      if (x >= ox && x < ox + 7 && y >= oy && y < oy + 7) {
        const lx = x - ox,ly = y - oy;
        const ring = lx === 0 || lx === 6 || ly === 0 || ly === 6;
        const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
        return { hit: true, dark: ring || core };
      }
      // 1-module quiet separator around each finder stays light
      if (x >= ox - 1 && x <= ox + 7 && y >= oy - 1 && y <= oy + 7) return { hit: true, dark: false };
    }
    return { hit: false, dark: false };
  };
  const rects = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const f = inFinder(x, y);
      let dark;
      if (f.hit) dark = f.dark;else
      dark = ((x + 1) * (y + 2) * 7 + x * 13 + y * 5) % 5 < 2;
      if (dark) rects.push(<rect key={x + '-' + y} x={x} y={y} width={1.02} height={1.02} fill="var(--ink)" />);
    }
  }
  return (
    <div style={{
      background: '#fff', padding: 14, borderRadius: 'var(--radius-md)',
      border: 'var(--border-sketch)', boxShadow: 'var(--shadow-sticker)',
      lineHeight: 0
    }}>
      <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges"
      style={{ display: 'block' }}>
        {rects}
      </svg>
    </div>);

}

/* ---------- the black wordmark lockup used on the leaflet ---------- */
function WordmarkTile() {
  return (
    <div style={{
      background: 'var(--ink)', borderRadius: 'var(--radius-sm)',
      padding: '10px 14px', display: 'inline-flex', alignItems: 'center'
    }}>
      <span style={{
        fontFamily: 'var(--font-headline)', fontWeight: 800, fontStyle: 'italic',
        fontSize: 16, color: '#fff', letterSpacing: '0.01em', textTransform: 'uppercase',
        lineHeight: 1
      }}>Board Game Arena</span>
    </div>);

}

/* ---------- a marketing benefit row: sketch icon tile + copy ---------- */
function BenefitRow({ icon, title, body }) {
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
      <div style={{
        flex: 'none', width: 42, height: 42, background: '#fff',
        border: 'var(--border-sketch)', borderRadius: 'var(--radius-sm)',
        boxShadow: 'var(--shadow-sticker-sm)',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Icon name={icon} size={20} stroke="var(--ink)" strokeWidth={2.2} />
      </div>
      <div style={{ paddingTop: 1 }}>
        <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 15, color: 'var(--ink)', letterSpacing: '-0.01em' }}>{title}</div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 13.5, color: 'var(--fg2)', lineHeight: 1.4, marginTop: 2 }}>{body}</div>
      </div>
    </div>);

}

/* ---------- a teal check + label row (premium card) ---------- */
function CheckRow({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
      <span style={{
        flex: 'none', width: 24, height: 24, borderRadius: '50%',
        background: 'var(--tertiary)', border: '2px solid var(--ink)',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Icon name="check" size={14} stroke="#fff" strokeWidth={3.2} />
      </span>
      <span style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 14.5, color: 'var(--ink)' }}>{children}</span>
    </div>);

}

function UnboxingScreen({ go, toast, state, update }) {
  // 'box' → 'opening' (box exits) → 'leaflet'
  const [phase, setPhase] = useState('box');

  const openBox = () => {
    if (phase !== 'box') return;
    setPhase('opening');
    setTimeout(() => setPhase('leaflet'), 380);
  };

  const showLeaflet = phase === 'leaflet';

  return (
    <div style={{
      flex: 1, minHeight: 0, position: 'relative',
      background: '#fff', overflow: 'hidden',
      display: 'flex', flexDirection: 'column'
    }}>
      {/* ===================== BOX sub-state ===================== */}
      {!showLeaflet &&
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{
          flex: 1, minHeight: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '36px 30px 8px'
        }}>
            <img
            src="images/ttr-3-back-cut.png" alt="Ticket to Ride box" draggable={false}
            style={{
              maxWidth: '100%', maxHeight: '100%', width: 'auto', objectFit: 'contain',
              filter: 'drop-shadow(10px 14px 0 rgba(28,24,21,0.16))',
              transformOrigin: 'center 60%',
              animation: phase === 'opening' ?
              'boxOut 380ms cubic-bezier(.5,0,.75,0) forwards' :
              'boxIn 560ms cubic-bezier(.22,1.3,.4,1) both'
            }} />
          </div>
          <div style={{ flex: 'none', padding: '8px 22px calc(22px + env(safe-area-inset-bottom))' }}>
            <SketchButton variant="blue" size="lg" full iconRight="arrow-right" onClick={openBox}>
              Open the box
            </SketchButton>
          </div>
        </div>
      }

      {/* ===================== LEAFLET sub-state ===================== */}
      {showLeaflet &&
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden', padding: 15,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'radial-gradient(125% 95% at 50% 28%, #2c2520 0%, #14110d 100%)'
      }}>
        {/* the box, still visible underneath the printed sheet */}
        <img src="images/ttr-3-back-cut.png" alt="" aria-hidden="true" draggable={false}
          style={{ position: 'absolute', top: '50%', left: '50%', width: '122%', maxWidth: 'none',
            transform: 'translate(-50%,-48%) rotate(2deg)', opacity: 0.5,
            filter: 'blur(1.5px) brightness(0.62) saturate(0.85)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(14,11,8,0.34)', pointerEvents: 'none' }} />

        {/* the printed paper leaflet resting on the box */}
        <div style={{
          position: 'relative', width: '100%', height: '100%', overflow: 'hidden',
          background: '#fffdf7', borderRadius: 3,
          display: 'flex', flexDirection: 'column', transformOrigin: 'center 70%',
          boxShadow: '0 24px 54px rgba(0,0,0,0.5), 0 7px 16px rgba(0,0,0,0.32), inset 0 1px 0 rgba(255,255,255,0.6)',
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(140,120,90,0.025) 0px, rgba(140,120,90,0.025) 1px, transparent 1px, transparent 4px)',
          animation: 'paperDrop 580ms cubic-bezier(.22,1.2,.4,1) both'
        }}>
          {/* printed accent stripe */}
          <div style={{ flex: 'none', display: 'flex', height: 7 }}>
            <div style={{ flex: 1, background: 'var(--primary)' }} />
            <div style={{ flex: 1, background: 'var(--secondary)' }} />
            <div style={{ flex: 1, background: 'var(--session-blue)' }} />
            <div style={{ flex: 1, background: 'var(--tertiary)' }} />
          </div>

            {/* wordmark tile */}
            <div style={{ padding: '10px 20px 0' }}>
              <WordmarkTile />
            </div>

            {/* heading + hand-drawn red underline */}
            <div style={{ padding: '13px 20px 0' }}>
              <h1 style={{
                fontFamily: 'var(--font-label)', fontWeight: 800, fontSize: 19,
                lineHeight: 1.08, letterSpacing: '-0.01em', color: 'var(--ink)', margin: 0
            }}>Don't want to read instructions?<br />Don't worry, we got you.</h1>
              <div style={{ width: 110, height: 5, background: 'var(--primary)', borderRadius: 3, marginTop: 10, transform: 'rotate(-0.6deg)' }} />
            </div>

            {/* divider */}
            <div style={{ borderTop: '1.5px solid var(--border)', margin: '13px 20px' }} />

            {/* marketing benefits */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 20px' }}>
              <BenefitRow icon="dices" title="We help you set up"
            body="Step-by-step board setup, at your own pace." />
              <BenefitRow icon="message-square" title="We guide you through the 1st round"
            body="Voice guidance through your first round." />
              <BenefitRow icon="target" title="And give you strategy tips"
            body="Tips on strategy as you play." />
            </div>

            {/* divider */}
            <div style={{ borderTop: '1.5px solid var(--border)', margin: '13px 20px' }} />

            {/* premium upsell card */}
            <div style={{ padding: '0 20px' }}>
              <div style={{
              position: 'relative', overflow: 'hidden',
              background: 'var(--secondary)', border: 'var(--border-sketch)',
              boxShadow: 'var(--shadow-sticker)', borderRadius: 'var(--radius-lg)',
              padding: '12px 16px 13px'
            }}>
                {/* decorative rocket watermark */}
                <Icon name="rocket" size={120} stroke="var(--ink)" strokeWidth={1.6}
              style={{ position: 'absolute', right: -18, bottom: -26, opacity: 0.07, pointerEvents: 'none' }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
                  <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, color: 'var(--ink)', letterSpacing: '-0.01em' }}>Get better with our coach !</span>
                  <Badge tone="amber" sketch tilt style={{ fontSize: 11, padding: '6px 12px', background: 'var(--premium-amber)' }}>Premium Coach</Badge>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, position: 'relative' }}>
                  <CheckRow>Unlimited sessions</CheckRow>
                  <CheckRow>Advanced strategies</CheckRow>
                </div>
              </div>
            </div>

            {/* flexible paper margin pushes the footer to the sheet bottom */}
            <div style={{ flex: 1, minHeight: 0 }} />

            {/* printed footer band: QR + caption → S5 */}
            <button onClick={() => go('irl-setup')} style={{
            flex: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left',
            background: 'var(--ink)', color: '#fff',
            padding: '13px 20px', display: 'flex', alignItems: 'center', gap: 15
          }}>
              <span style={{ flex: 'none', animation: 'qrPop 360ms 120ms cubic-bezier(.22,1.4,.4,1) both' }}>
                <FauxQR size={78} />
              </span>
              <span style={{
              fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18,
              lineHeight: 1.06, letterSpacing: '0.01em', textTransform: 'uppercase', color: '#fff'
            }}>Scan to get<br />started with BGA
                <Icon name="arrow-right" size={18} stroke="#fff" strokeWidth={2.6}
                  style={{ display: 'inline-block', verticalAlign: '-3px', marginLeft: 6 }} />
              </span>
            </button>
        </div>
        </div>
      }
    </div>);

}

Object.assign(window, { UnboxingScreen });