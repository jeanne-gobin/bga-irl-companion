/* BGA IRL Companion — primitives.jsx
   Core building blocks forked from the Tabletop Sketch design system,
   plus app-specific chrome (PhoneFrame, BottomNav, BottomSheet, Toast,
   Confetti, Avatar, HeroPlaceholder). Shared via window.* at the end. */

const { useState, useEffect, useRef, useLayoutEffect } = React;

/* ---------- Icon (Lucide, ref-managed so re-renders are safe) ---------- */
function Icon({ name, size = 24, stroke, strokeWidth = 2, fill = 'none', style = {} }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.lucide) return;
    el.innerHTML = '';
    const i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    el.appendChild(i);
    window.lucide.createIcons({
      attrs: { width: size, height: size, 'stroke-width': strokeWidth, fill },
    });
  });
  return (
    <span ref={ref} aria-hidden="true" style={{
      width: size, height: size, display: 'inline-flex',
      alignItems: 'center', justifyContent: 'center',
      color: stroke || 'currentColor', flex: 'none', ...style,
    }} />
  );
}

/* ---------- SketchButton: the signature cut-out CTA ---------- */
function SketchButton({ variant = 'red', children, onClick, full, icon, iconRight,
                        size = 'md', disabled, style = {} }) {
  const [press, setPress] = useState(false);
  const palette = {
    red:    { bg: 'var(--primary)',      fg: '#fff' },
    teal:   { bg: 'var(--tertiary)',     fg: '#fff' },
    amber:  { bg: 'var(--secondary)',    fg: 'var(--ink)' },
    blue:   { bg: 'var(--session-blue)', fg: '#fff' },
    ink:    { bg: 'var(--ink)',          fg: '#fff' },
    outline:{ bg: 'var(--surface)',      fg: 'var(--ink)' },
  }[variant];
  const pad = size === 'lg' ? '18px 22px' : size === 'sm' ? '10px 16px' : '14px 20px';
  return (
    <button
      onClick={onClick} disabled={disabled}
      onPointerDown={() => setPress(true)}
      onPointerUp={() => setPress(false)}
      onPointerLeave={() => setPress(false)}
      style={{
        fontFamily: 'var(--font-label)', fontWeight: 700,
        fontSize: size === 'lg' ? 17 : size === 'sm' ? 13 : 15,
        letterSpacing: '0.01em',
        padding: pad, width: full ? '100%' : 'auto',
        background: palette.bg, color: palette.fg,
        border: 'var(--border-sketch)', borderRadius: 'var(--radius-md)',
        boxShadow: press ? '0 0 0 0 var(--ink)' : 'var(--shadow-sticker)',
        transform: press ? 'translate(4px,4px)' : 'none',
        transition: 'transform 110ms ease, box-shadow 110ms ease, background 110ms ease',
        cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.5 : 1,
        display: 'inline-flex', alignItems: 'center',
        justifyContent: 'center', gap: 10, ...style,
      }}>
      {icon && <Icon name={icon} size={size === 'lg' ? 20 : 18} strokeWidth={2.4} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={size === 'lg' ? 20 : 18} strokeWidth={2.4} />}
    </button>
  );
}

/* ---------- Badge / pill tag ---------- */
function Badge({ tone = 'amber', tilt = false, pill = false, sketch = false, children, style = {} }) {
  const tones = {
    amber: { bg: 'var(--secondary)',     fg: 'var(--ink)',       bd: 'var(--ink)' },
    red:   { bg: 'var(--primary)',       fg: '#fff',             bd: 'var(--ink)' },
    teal:  { bg: 'var(--tertiary)',      fg: '#fff',             bd: 'var(--ink)' },
    blue:  { bg: 'var(--session-blue)',  fg: '#fff',             bd: 'var(--ink)' },
    white: { bg: '#fff',                 fg: 'var(--session-blue)', bd: 'var(--session-blue)' },
    ink:   { bg: 'var(--ink)',           fg: '#fff',             bd: 'var(--ink)' },
    ghost: { bg: 'transparent',          fg: 'var(--fg3)',       bd: 'var(--neutral-300)' },
  }[tone];
  return (
    <span style={{
      fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 11,
      letterSpacing: '.06em', textTransform: 'uppercase',
      padding: '5px 11px', border: `2px solid ${tones.bd}`,
      background: tones.bg, color: tones.fg,
      borderRadius: pill ? 999 : 4,
      transform: tilt ? 'rotate(-3deg)' : 'none',
      boxShadow: (tilt || sketch) ? 'var(--shadow-sticker-sm)' : 'none',
      display: 'inline-flex', alignItems: 'center', gap: 6,
      whiteSpace: 'nowrap', lineHeight: 1.1, ...style,
    }}>{children}</span>
  );
}

/* ---------- Avatar: teal monogram disc with sketch outline ---------- */
function Avatar({ initials, size = 44, bg = 'var(--tertiary)', fg = '#fff',
                  ring, star, style = {} }) {
  return (
    <div style={{ position: 'relative', width: size, height: size, flex: 'none', ...style }}>
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: bg, color: fg,
        border: ring ? `3px solid ${ring}` : 'var(--border-sketch)',
        boxShadow: ring ? 'none' : 'var(--shadow-sticker-sm)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'var(--font-headline)', fontWeight: 800,
        fontSize: size * 0.4, letterSpacing: '-0.02em',
      }}>{initials}</div>
      {star && (
        <div style={{
          position: 'absolute', bottom: -4, right: -4,
          width: 20, height: 20, borderRadius: '50%',
          background: 'var(--secondary)', border: '2px solid var(--ink)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon name="star" size={11} stroke="var(--ink)" fill="var(--ink)" strokeWidth={2} />
        </div>
      )}
    </div>
  );
}

/* ---------- HeroPlaceholder: real cover when known, else gradient stand-in ---------- */
const GAME_COVERS = {
  'Ticket to Ride': 'images/ttr-3-back.webp',
};
/* immersive cinematic art used in feeds / game-launch heroes */
const GAME_COVERS_IMMERSIVE = {
  'Ticket to Ride': 'images/ttr-immersive.jpg',
  'Catan': 'images/covers/catan-irl.webp',
  'Terraforming Mars': 'images/covers/terraforming-mars-hero.jpg',
};

function HeroPlaceholder({ label, height = 200, radius = 'var(--radius-md)',
                            framed = true, immersive = false, style = {} }) {
  const cover = immersive
    ? (GAME_COVERS_IMMERSIVE[label] || GAME_COVERS[label])
    : GAME_COVERS[label];
  if (cover) {
    return (
      <div style={{
        position: 'relative', width: '100%', height, borderRadius: radius, overflow: 'hidden',
        background: immersive ? 'var(--ink)' : '#fff',
        border: framed ? 'var(--border-sketch)' : 'none',
        boxShadow: framed ? 'var(--shadow-sticker)' : 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'center', ...style,
      }}>
        <img src={cover} alt={label} draggable={false}
          style={{ width: '100%', height: '100%', objectFit: immersive ? 'cover' : 'contain' }} />
      </div>
    );
  }
  return (
    <div style={{
      position: 'relative', width: '100%', height, borderRadius: radius,
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #04a7ff 0%, #0370b5 45%, #E63946 100%)',
      border: framed ? 'var(--border-sketch)' : 'none',
      boxShadow: framed ? 'var(--shadow-sticker)' : 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      ...style,
    }}>
      {/* sketchy "box" panels for depth */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(120% 90% at 70% 20%, rgba(255,255,255,0.18), transparent 55%)',
      }} />
      <div style={{
        position: 'absolute', left: 14, top: 14, bottom: 14, width: 30,
        background: 'rgba(0,0,0,0.18)',
      }} />
      <div style={{ position: 'relative', textAlign: 'center', padding: 16 }}>
        <div style={{
          fontFamily: 'var(--font-headline)', fontWeight: 800,
          fontSize: 30, color: '#fff', lineHeight: 1.0,
          textShadow: '2px 2px 0 rgba(0,0,0,0.35)', letterSpacing: '-0.02em',
        }}>{label}</div>
        <div style={{
          marginTop: 8, fontFamily: 'var(--font-label)', fontSize: 10,
          letterSpacing: '0.12em', color: 'rgba(255,255,255,0.85)',
        }}>COVER ART</div>
      </div>
    </div>
  );
}

/* ---------- BoxShot: product-page style cover box — no frame, soft ground shadow ----------
   Real board-game box art floated on the paper canvas with a blurred elliptical
   shadow underneath, exactly like the cover on the game detail page. */
const BOX_COVERS = {
  'Ticket to Ride':     'images/ttr-3-back-cut.png',
  'Catan':              'images/covers/catan.png',
  'Terraforming Mars':  'images/covers/terraforming-mars.png',
  '7 Wonders Dice':     'images/covers/7-wonders-dice.png',
  'Wondrous Creatures': 'images/covers/wondrous-creatures.png',
};
function BoxShot({ label, height = 132, style = {} }) {
  const src = BOX_COVERS[label];
  if (!src) return <HeroPlaceholder label={label} height={height} style={style} />;
  return (
    <div style={{
      position: 'relative', width: '100%', height,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '6px 10px 14px', ...style,
    }}>
      {/* soft elliptical ground shadow */}
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
        width: '62%', height: 16, borderRadius: '50%',
        background: 'radial-gradient(ellipse at center, rgba(28,24,21,0.34) 0%, rgba(28,24,21,0.18) 50%, rgba(28,24,21,0) 78%)',
        filter: 'blur(3px)', pointerEvents: 'none', zIndex: 0,
      }} />
      <img src={src} alt={label} draggable={false} style={{
        maxWidth: '100%', maxHeight: '100%', objectFit: 'contain',
        position: 'relative', zIndex: 1,
        filter: 'drop-shadow(0 4px 5px rgba(28,24,21,0.16))',
      }} />
    </div>
  );
}

/* ---------- TextField: sketch-outlined input ---------- */
function TextField({ value, onChange, placeholder, onFocus, onBlur, leftIcon, leftSlot, rightSlot,
                     autoFocus, kind = 'text', inputStyle = {}, style = {}, onSubmit }) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '13px 14px', borderRadius: 'var(--radius-md)', background: 'var(--surface)',
      border: 'var(--border-sketch)',
      boxShadow: focus ? 'var(--shadow-sticker-sm)' : 'none',
      transition: 'box-shadow 120ms ease', ...style,
    }}>
      {leftSlot}
      {!leftSlot && leftIcon && <Icon name={leftIcon} size={20} stroke="var(--neutral-500)" />}
      <input
        value={value} type={kind}
        onChange={(e) => onChange && onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && onSubmit) onSubmit(); }}
        placeholder={placeholder} autoFocus={autoFocus}
        onFocus={() => { setFocus(true); onFocus && onFocus(); }}
        onBlur={() => { setFocus(false); onBlur && onBlur(); }}
        style={{
          border: 'none', outline: 'none', background: 'transparent',
          fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--fg1)',
          flex: 1, minWidth: 0, ...inputStyle,
        }} />
      {rightSlot}
    </div>
  );
}

/* ---------- PhoneFrame: 375-wide device shell ---------- */
function PhoneFrame({ children }) {
  return (
    <div style={{
      width: 375, height: 812, background: 'var(--bg)',
      overflow: 'hidden', position: 'relative',
      display: 'flex', flexDirection: 'column',
    }}>
      {children}
    </div>
  );
}

/* ---------- BgaLogo: the brand wordmark (recolored to unified blue) ----------
   Clickable everywhere — tapping it returns to the Feed (home). Pass nav={false}
   for a purely decorative lockup (e.g. inside a printed leaflet illustration). */
function BgaLogo({ height = 26, style = {}, nav = true }) {
  const img = (
    <img src="images/bga-logo.svg" alt="Boardgame Arena" draggable={false}
      style={{ height, width: 'auto', display: 'block', flex: 'none', ...style }} />
  );
  if (!nav) return img;
  return (
    <button type="button" aria-label="Go to feed" className="bga-logo-btn"
      onClick={() => { if (window.__bgaGo) window.__bgaGo('feed'); }}
      style={{ padding: 0, border: 'none', background: 'none', cursor: 'pointer', display: 'inline-flex', lineHeight: 0, flex: 'none' }}>
      {img}
    </button>
  );
}

/* ---------- BackButton: the signature circular sketch back arrow ----------
   The single "quit / go back" affordance shared across every full-page screen. */
function BackButton({ onClick, label = 'Back', style = {} }) {
  return (
    <button onClick={onClick} aria-label={label} style={{
      width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', flex: 'none',
      background: 'var(--surface)', border: 'var(--border-sketch)', boxShadow: 'var(--shadow-sticker-sm)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, ...style,
    }}>
      <Icon name="arrow-left" size={22} stroke="var(--ink)" strokeWidth={2.4} />
    </button>
  );
}

/* ---------- LangToggle: segmented EN / FR language switch (sketch pill) ----
   Talks directly to the DOM-walking i18n engine on window.__i18n. */
function LangToggle() {
  const get = () => (window.__i18n ? window.__i18n.getLang() : 'en');
  const [lang, setLang] = useState(get());

  const pick = (l) => {
    if (l === lang) return;
    setLang(l);
    if (window.__i18n) window.__i18n.setLang(l);
  };

  const seg = (l, label) => {
    const active = lang === l;
    return (
      <button
        key={l}
        onClick={() => pick(l)}
        aria-pressed={active}
        aria-label={l === 'fr' ? 'Français' : 'English'}
        style={{
          appearance: 'none', border: 'none', cursor: 'pointer',
          fontFamily: 'var(--font-label)', fontSize: 12.5, fontWeight: 700,
          letterSpacing: '0.06em', padding: '6px 11px', lineHeight: 1,
          borderRadius: 999, transition: 'background 120ms ease, color 120ms ease',
          background: active ? 'var(--primary)' : 'transparent',
          color: active ? 'var(--fg-on-color)' : 'var(--fg2)',
        }}
      >
        {label}
      </button>
    );
  };

  return (
    <div role="group" aria-label="Language" style={{
      display: 'flex', alignItems: 'center', gap: 2, padding: 3,
      borderRadius: 999, background: 'var(--bg)',
      border: 'var(--border-sketch)', boxShadow: 'var(--shadow-sticker-sm)',
    }}>
      {seg('en', 'EN')}
      {seg('fr', 'FR')}
    </div>
  );
}

/* ---------- AppHeader: the uniform nav-screen header (logo + language) ----
   Used on every screen that lives inside the bottom nav (Feed, Profile). */
function AppHeader() {
  return (
    <div style={{
      flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 18px', borderBottom: '2px solid var(--ink)', background: 'var(--bg)',
    }}>
      <BgaLogo height={26} />
      <LangToggle />
    </div>
  );
}

/* ---------- BottomNav: labeled tab bar (Feed / Search / Profile) ---------- */
function BottomNav({ tab, onTab }) {
  const tabs = [
    { id: 'feed',   icon: 'layout-grid', label: 'Feed' },
    { id: 'search', icon: 'search',      label: 'Search' },
    { id: 'profile',icon: 'user',        label: 'Profile' },
  ];
  return (
    <div style={{
      flex: 'none', display: 'flex', alignItems: 'stretch',
      borderTop: '2px solid var(--ink)', background: 'var(--bg)',
      padding: '8px 18px calc(8px + env(safe-area-inset-bottom))',
    }}>
      {tabs.map((t) => {
        const active = tab === t.id;
        return (
          <button key={t.id} onClick={() => onTab && onTab(t.id)} style={{
            flex: 1, border: 'none', background: 'transparent', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
            padding: '6px 0',
          }}>
            <div style={{
              width: 54, height: 38, borderRadius: 'var(--radius-sm)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: active ? 'var(--session-blue)' : 'transparent',
              border: active ? '2px solid var(--ink)' : '2px solid transparent',
              boxShadow: active ? 'var(--shadow-sticker-sm)' : 'none',
              transition: 'background 140ms ease',
            }}>
              <Icon name={t.icon} size={21} strokeWidth={active ? 2.5 : 2}
                stroke={active ? '#fff' : 'var(--neutral-500)'} />
            </div>
            <span style={{
              fontFamily: 'var(--font-label)', fontSize: 11, fontWeight: 600,
              color: active ? 'var(--ink)' : 'var(--neutral-500)',
            }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- BottomSheet: spring slide-up overlay ---------- */
function BottomSheet({ open, onClose, children, footer, bodyRef, maxHeight = '78%', pad = 22 }) {
  if (!open) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 40 }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, background: 'rgba(28,24,21,0.45)',
        animation: 'fadeUp 180ms ease',
      }} />
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        maxHeight, background: 'var(--bg)',
        borderTopLeftRadius: 26, borderTopRightRadius: 26,
        borderTop: 'var(--border-sketch)', borderLeft: 'var(--border-sketch)',
        borderRight: 'var(--border-sketch)',
        boxShadow: '0 -8px 30px -10px rgba(28,24,21,0.4)',
        animation: 'springUp 360ms cubic-bezier(.22,1.2,.4,1)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10, flex: 'none' }}>
          <div style={{ width: 44, height: 5, borderRadius: 999, background: 'var(--neutral-300)' }} />
        </div>
        <div ref={bodyRef} className="scroll" style={{ overflowY: 'auto', padding: pad, paddingTop: 14, flex: 1, minHeight: 0 }}>
          {children}
        </div>
        {footer && (
          <div style={{ flex: 'none', padding: `10px ${pad}px calc(12px + env(safe-area-inset-bottom))`, borderTop: '2px solid var(--neutral-200)', background: 'var(--bg)' }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Toast: bottom-center transient message ---------- */
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div key={toast.key} style={{
      position: 'absolute', left: '50%', bottom: 96, zIndex: 60,
      transform: 'translateX(-50%)',
      animation: 'toastIn 220ms ease',
      pointerEvents: 'none', width: 'max-content', maxWidth: '86%',
    }}>
      <div style={{
        background: 'var(--ink)', color: '#fff',
        fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500,
        padding: '12px 18px', borderRadius: 'var(--radius-pill)',
        boxShadow: 'var(--shadow-soft)', display: 'flex', alignItems: 'center', gap: 9,
        textAlign: 'center',
      }}>
        {toast.icon && <Icon name={toast.icon} size={17} stroke="#fff" strokeWidth={2.4} />}
        {toast.msg}
      </div>
    </div>
  );
}

/* ---------- Confetti: colored squares scatter from center ---------- */
function Confetti({ run }) {
  const pieces = useRef(null);
  const [fired, setFired] = useState(false);
  if (!pieces.current) {
    const colors = ['var(--primary)', 'var(--secondary)', 'var(--tertiary)', 'var(--session-blue)', '#fff'];
    pieces.current = Array.from({ length: 46 }, (_, i) => {
      const ang = Math.random() * Math.PI * 2;
      const dist = 90 + Math.random() * 230;
      return {
        id: i,
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist - 50,
        rot: (Math.random() * 720 - 360),
        size: 8 + Math.random() * 9,
        color: colors[i % colors.length],
        delay: Math.random() * 90,
        dur: 800 + Math.random() * 650,
      };
    });
  }
  useEffect(() => {
    if (!run) { setFired(false); return; }
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setFired(true)));
    return () => cancelAnimationFrame(r);
  }, [run]);
  if (!run) return null;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 50 }}>
      {pieces.current.map((p) => (
        <div key={p.id} style={{
          position: 'absolute', left: '50%', top: '40%',
          width: p.size, height: p.size, background: p.color,
          border: '1.5px solid var(--ink)', borderRadius: 2,
          transform: fired
            ? `translate(calc(-50% + ${p.dx}px), calc(-50% + ${p.dy}px)) rotate(${p.rot}deg)`
            : 'translate(-50%,-50%) rotate(0deg)',
          opacity: fired ? 0 : 1,
          transition: `transform ${p.dur}ms cubic-bezier(.15,.7,.4,1) ${p.delay}ms, opacity ${p.dur}ms ease-in ${p.delay}ms`,
        }} />
      ))}
    </div>
  );
}

Object.assign(window, {
  Icon, SketchButton, Badge, Avatar, HeroPlaceholder, BoxShot, TextField,
  PhoneFrame, BgaLogo, BackButton, AppHeader, BottomNav, BottomSheet, Toast, Confetti,
});
