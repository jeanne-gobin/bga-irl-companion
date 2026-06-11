/* @ds-bundle: {"format":3,"namespace":"BoardgameArenaDesignSystem_803dbd","components":[],"sourceHashes":{"ui_kits/boardgame-arena/app.jsx":"1d4941f1e4c3","ui_kits/boardgame-arena/primitives.jsx":"0d18d262fa39","ui_kits/boardgame-arena/screens.jsx":"cbaa47482935","ui_kits/boardgame-arena/shell.jsx":"87076518dae3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BoardgameArenaDesignSystem_803dbd = window.BoardgameArenaDesignSystem_803dbd || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/boardgame-arena/app.jsx
try { (() => {
/* Boardgame Arena UI Kit — app.jsx
   Game data + navigation state. Mounts the prototype. */

const GAMES = [{
  id: 'toy-battle',
  title: 'Toy Battle',
  cover: '../../assets/toy-battle-cover.png',
  players: '2–4 Players',
  time: '45 Min',
  diff: 'Easy–Mid',
  genre: 'Strategy',
  tag: 'Classic Edition',
  tagline: true,
  free: true,
  blurb: 'Enlist your plastic infantry and deploy the wooden blocks! Toy Battle is the ultimate tabletop skirmish where everyday playthings become tactical legends. Command your squad, claim the toy chest, and dominate the living room rug in this fast-paced strategy game.'
}, {
  id: 'dice-kingdom',
  title: 'Dice Kingdom',
  hue: 'var(--amber-100)',
  players: '2–5 Players',
  time: '30 Min',
  diff: 'Easy',
  genre: 'Family',
  free: true,
  blurb: 'Roll, build, and rule. Gather resources and raise your kingdom one lucky roll at a time.'
}, {
  id: 'card-heist',
  title: 'Card Heist',
  hue: 'var(--red-100)',
  price: '$24',
  players: '3–6 Players',
  time: '60 Min',
  diff: 'Mid',
  genre: 'Bluffing',
  free: false,
  blurb: 'Bluff your crew, crack the vault, and slip away before the others catch on. Trust no one.'
}, {
  id: 'meeple-manor',
  title: 'Meeple Manor',
  hue: 'var(--teal-100)',
  price: '$39',
  players: '1–4 Players',
  time: '90 Min',
  diff: 'Hard',
  genre: 'Euro',
  free: false,
  blurb: 'A cosy worker-placement Euro. Tend the manor, host the guests, and out-plan your rivals.'
}];
function App() {
  const [tab, setTab] = React.useState('home');
  const [route, setRoute] = React.useState({
    name: 'home'
  });
  const open = id => setRoute({
    name: 'detail',
    id
  });
  const game = route.id ? GAMES.find(g => g.id === route.id) : GAMES[0];
  const goTab = t => {
    setTab(t);
    setRoute({
      name: t === 'search' ? 'search' : t === 'home' ? 'home' : 'home'
    });
  };
  let screen,
    showNav = true;
  if (route.name === 'detail') {
    screen = /*#__PURE__*/React.createElement(DetailScreen, {
      game: game,
      onPlay: () => setRoute({
        name: 'lobby',
        id: game.id
      })
    });
    showNav = false;
  } else if (route.name === 'lobby') {
    screen = /*#__PURE__*/React.createElement(LobbyScreen, {
      game: game,
      onCancel: () => setRoute({
        name: 'detail',
        id: game.id
      })
    });
    showNav = false;
  } else if (tab === 'search') {
    screen = /*#__PURE__*/React.createElement(SearchScreen, {
      games: GAMES,
      onOpen: open
    });
  } else if (tab === 'profile') {
    screen = /*#__PURE__*/React.createElement(ProfilePlaceholder, null);
  } else {
    screen = /*#__PURE__*/React.createElement(HomeScreen, {
      games: GAMES,
      onOpen: open
    });
  }
  const onBack = route.name === 'detail' || route.name === 'lobby' ? () => setRoute({
    name: 'home'
  }) : null;
  return /*#__PURE__*/React.createElement(PhoneFrame, null, /*#__PURE__*/React.createElement(AppHeader, {
    onBack: onBack
  }), screen, showNav && /*#__PURE__*/React.createElement(BottomNav, {
    tab: tab,
    onTab: goTab
  }));
}
function ProfilePlaceholder() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
      padding: 24,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "user",
    size: 40,
    stroke: "var(--neutral-400)"
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 800,
      color: 'var(--fg1)',
      margin: 0
    }
  }, "Your shelf"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      color: 'var(--fg3)',
      margin: 0,
      maxWidth: 240
    }
  }, "Profile & owned games \u2014 not defined in the source material."));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/boardgame-arena/app.jsx", error: String((e && e.message) || e) }); }

// ui_kits/boardgame-arena/primitives.jsx
try { (() => {
/* Boardgame Arena UI Kit — primitives.jsx
   Low-level building blocks: Icon (Lucide), SketchButton, Badge,
   StatChip, IconTile, SearchField. Shared via window.* at the end. */

// --- Icon: renders a Lucide glyph inside a ref'd span (React never
// manages the injected <svg>, so re-renders stay safe) ---
function Icon({
  name,
  size = 24,
  stroke,
  strokeWidth = 2,
  style = {}
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !window.lucide) return;
    el.innerHTML = '';
    const i = document.createElement('i');
    i.setAttribute('data-lucide', name);
    el.appendChild(i);
    window.lucide.createIcons({
      attrs: {
        width: size,
        height: size,
        'stroke-width': strokeWidth
      }
    });
  });
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      width: size,
      height: size,
      display: 'inline-flex',
      color: stroke || 'currentColor',
      ...style
    }
  });
}

// --- SketchButton: the signature cut-out CTA. variant: teal|red|amber|outline ---
function SketchButton({
  variant = 'red',
  children,
  onClick,
  full,
  icon,
  size = 'md',
  style = {}
}) {
  const [press, setPress] = React.useState(false);
  const palette = {
    red: {
      bg: 'var(--primary)',
      fg: '#fff'
    },
    teal: {
      bg: 'var(--tertiary)',
      fg: '#fff'
    },
    amber: {
      bg: 'var(--secondary)',
      fg: 'var(--ink)'
    },
    outline: {
      bg: 'var(--surface)',
      fg: 'var(--ink)'
    }
  }[variant];
  const pad = size === 'lg' ? '17px 22px' : '13px 20px';
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    onMouseLeave: () => setPress(false),
    style: {
      fontFamily: 'var(--font-label)',
      fontWeight: 600,
      fontSize: size === 'lg' ? 17 : 15,
      padding: pad,
      width: full ? '100%' : 'auto',
      background: palette.bg,
      color: palette.fg,
      border: 'var(--border-sketch)',
      borderRadius: 'var(--radius-md)',
      boxShadow: press ? '0 0 0 0 var(--ink)' : 'var(--shadow-sticker)',
      transform: press ? 'translate(4px,4px)' : 'none',
      transition: 'transform 110ms ease, box-shadow 110ms ease, background 110ms ease',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 18,
    strokeWidth: 2.4
  }), children);
}

// --- Badge / tag ---
function Badge({
  tone = 'amber',
  tilt = false,
  pill = false,
  children,
  style = {}
}) {
  const tones = {
    amber: {
      bg: 'var(--secondary)',
      fg: 'var(--ink)',
      bd: 'var(--ink)'
    },
    red: {
      bg: 'var(--primary)',
      fg: '#fff',
      bd: 'var(--ink)'
    },
    teal: {
      bg: 'var(--teal-100)',
      fg: 'var(--teal-700)',
      bd: 'var(--teal-600)'
    },
    ghost: {
      bg: 'transparent',
      fg: 'var(--fg2)',
      bd: 'var(--neutral-300)'
    }
  }[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontWeight: 600,
      fontSize: 12,
      letterSpacing: '.03em',
      textTransform: 'uppercase',
      padding: '5px 11px',
      border: `2px solid ${tones.bd}`,
      background: tones.bg,
      color: tones.fg,
      borderRadius: pill ? 999 : 0,
      transform: tilt ? 'rotate(-3deg)' : 'none',
      boxShadow: tilt ? 'var(--shadow-sticker-sm)' : 'none',
      display: 'inline-block',
      whiteSpace: 'nowrap',
      ...style
    }
  }, children);
}

// --- StatChip: icon over value, sketch outline ---
function StatChip({
  icon,
  value
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      background: 'var(--surface-inset)',
      border: 'var(--border-sketch)',
      boxShadow: 'var(--shadow-sticker-sm)',
      borderRadius: 'var(--radius-md)',
      padding: '13px 6px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 22,
    stroke: "var(--tertiary)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontWeight: 600,
      fontSize: 13,
      color: 'var(--fg1)'
    }
  }, value));
}

// --- IconTile: sketch-outlined colored square w/ white glyph ---
function IconTile({
  icon,
  color = 'teal',
  size = 48,
  onClick
}) {
  const bg = {
    teal: 'var(--tertiary)',
    red: 'var(--primary)',
    amber: 'var(--amber-600)'
  }[color];
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: size,
      height: size,
      background: bg,
      border: 'var(--border-sketch)',
      boxShadow: 'var(--shadow-sticker-sm)',
      borderRadius: 'var(--radius-sm)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: size * 0.46,
    stroke: "#fff",
    strokeWidth: 2.2
  }));
}

// --- SearchField: pill input ---
function SearchField({
  value,
  onChange,
  placeholder = 'Search',
  autoFocus,
  onFocus
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '13px 18px',
      borderRadius: 999,
      background: 'var(--surface)',
      border: focus ? '2px solid var(--ink)' : '2px solid var(--neutral-200)',
      boxShadow: focus ? 'var(--shadow-sticker-sm)' : 'none',
      transition: 'border-color 120ms ease, box-shadow 120ms ease'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 20,
    stroke: focus ? 'var(--ink)' : 'var(--neutral-500)'
  }), /*#__PURE__*/React.createElement("input", {
    value: value,
    onChange: e => onChange && onChange(e.target.value),
    placeholder: placeholder,
    autoFocus: autoFocus,
    onFocus: () => {
      setFocus(true);
      onFocus && onFocus();
    },
    onBlur: () => setFocus(false),
    style: {
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--fg1)',
      flex: 1,
      minWidth: 0
    }
  }));
}
Object.assign(window, {
  Icon,
  SketchButton,
  Badge,
  StatChip,
  IconTile,
  SearchField
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/boardgame-arena/primitives.jsx", error: String((e && e.message) || e) }); }

// ui_kits/boardgame-arena/screens.jsx
try { (() => {
/* Boardgame Arena UI Kit — screens.jsx
   HomeScreen, DetailScreen, SearchScreen, LobbyScreen + shared Scroll. */

function Scroll({
  children,
  pad = 16
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      overflowX: 'hidden',
      padding: pad,
      paddingBottom: 96
    }
  }, children);
}
function SectionTitle({
  children,
  action
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      margin: '22px 2px 12px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-headline)',
      fontWeight: 800,
      fontSize: 22,
      color: 'var(--fg1)'
    }
  }, children), action && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      color: 'var(--tertiary)',
      whiteSpace: 'nowrap'
    }
  }, action));
}

/* ---------------- HOME / BROWSE ---------------- */
function HomeScreen({
  games,
  onOpen
}) {
  const featured = games[0];
  const rest = games.slice(1);
  return /*#__PURE__*/React.createElement(Scroll, null, /*#__PURE__*/React.createElement(SearchField, {
    placeholder: "Search games",
    onFocus: () => {}
  }), /*#__PURE__*/React.createElement(SectionTitle, {
    action: "See all"
  }, "Trending tonight"), /*#__PURE__*/React.createElement("button", {
    onClick: () => onOpen(featured.id),
    style: {
      display: 'block',
      width: '100%',
      textAlign: 'left',
      cursor: 'pointer',
      background: 'var(--surface)',
      border: 'var(--border-sketch)',
      boxShadow: 'var(--shadow-sticker)',
      borderRadius: 'var(--radius-lg)',
      padding: 14,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 120,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(GameCover, {
    src: featured.cover,
    title: featured.title,
    tag: null,
    tilt: -2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "amber"
  }, featured.tag)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 800,
      fontSize: 24,
      color: 'var(--fg1)',
      lineHeight: 1.05
    }
  }, featured.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      color: 'var(--fg3)',
      marginTop: 6
    }
  }, featured.players, " \xB7 ", featured.time), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "teal",
    pill: true
  }, "Free to try"))))), /*#__PURE__*/React.createElement(SectionTitle, {
    action: "See all"
  }, "More to play"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, rest.map(g => /*#__PURE__*/React.createElement("button", {
    key: g.id,
    onClick: () => onOpen(g.id),
    style: {
      background: 'transparent',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement(GameCover, {
    src: g.cover,
    title: g.title,
    tilt: 0,
    hue: g.hue
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 700,
      fontSize: 16,
      color: 'var(--fg1)',
      marginTop: 10
    }
  }, g.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 11,
      color: 'var(--fg3)'
    }
  }, g.players), g.free ? /*#__PURE__*/React.createElement(Badge, {
    tone: "teal",
    pill: true,
    style: {
      fontSize: 10,
      padding: '3px 8px'
    }
  }, "Free") : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--primary)'
    }
  }, g.price))))));
}

/* ---------------- GAME DETAIL ---------------- */
function DetailScreen({
  game,
  onPlay
}) {
  return /*#__PURE__*/React.createElement(Scroll, {
    pad: 20
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: 16,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 280
    }
  }, /*#__PURE__*/React.createElement(GameCover, {
    src: game.cover,
    title: game.title,
    hue: game.hue,
    tag: game.tag,
    tilt: -1.5
  }))), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '0 0 6px',
      textAlign: 'center',
      fontFamily: 'var(--font-headline)',
      fontWeight: 800,
      fontSize: 40,
      color: 'var(--fg1)'
    }
  }, game.title), game.tagline && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 800,
      fontSize: 19,
      color: 'var(--primary)'
    }
  }, "Try ", /*#__PURE__*/React.createElement("u", {
    style: {
      textDecorationThickness: 3,
      textUnderlineOffset: 4,
      textDecorationSkipInk: 'none'
    }
  }, "before you buy!"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(StatChip, {
    icon: "users",
    value: game.players
  }), /*#__PURE__*/React.createElement(StatChip, {
    icon: "clock",
    value: game.time
  }), /*#__PURE__*/React.createElement(StatChip, {
    icon: "brain",
    value: game.diff
  })), /*#__PURE__*/React.createElement("hr", {
    style: {
      border: 'none',
      borderTop: '3px dashed var(--ink)',
      opacity: 0.85,
      margin: '4px 0 18px'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontStyle: 'italic',
      fontSize: 17,
      lineHeight: 1.55,
      color: 'var(--fg2)',
      margin: '0 0 24px'
    }
  }, game.blurb), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(SketchButton, {
    variant: "teal",
    size: "lg",
    full: true,
    onClick: onPlay
  }, "Play online for free"), /*#__PURE__*/React.createElement(SketchButton, {
    variant: "outline",
    size: "lg",
    full: true
  }, "Buy the game")));
}

/* ---------------- SEARCH ---------------- */
function SearchScreen({
  games,
  onOpen
}) {
  const [q, setQ] = React.useState('');
  const results = games.filter(g => g.title.toLowerCase().includes(q.toLowerCase()));
  return /*#__PURE__*/React.createElement(Scroll, null, /*#__PURE__*/React.createElement(SearchField, {
    value: q,
    onChange: setQ,
    placeholder: "Search games",
    autoFocus: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8
    }
  }, ['Strategy', 'Family', 'Bluffing', 'Euro', '2 players'].map(c => /*#__PURE__*/React.createElement(Badge, {
    key: c,
    tone: "ghost",
    pill: true
  }, c))), /*#__PURE__*/React.createElement(SectionTitle, null, q ? `Results for “${q}”` : 'All games'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, results.map(g => /*#__PURE__*/React.createElement("button", {
    key: g.id,
    onClick: () => onOpen(g.id),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      width: '100%',
      textAlign: 'left',
      background: 'var(--surface)',
      border: '2px solid var(--neutral-200)',
      borderRadius: 'var(--radius-md)',
      padding: 10,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 56,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(GameCover, {
    src: g.cover,
    title: g.title,
    tilt: 0,
    hue: g.hue
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 700,
      fontSize: 17,
      color: 'var(--fg1)'
    }
  }, g.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 11,
      color: 'var(--fg3)',
      marginTop: 2
    }
  }, g.genre, " \xB7 ", g.players)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 20,
    stroke: "var(--neutral-400)"
  }))), results.length === 0 && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      color: 'var(--fg3)',
      textAlign: 'center',
      marginTop: 20
    }
  }, "No games match that search.")));
}

/* ---------------- LOBBY / PLAY ---------------- */
function LobbyScreen({
  game,
  onCancel
}) {
  const [count, setCount] = React.useState(1);
  React.useEffect(() => {
    if (count >= 4) return;
    const t = setTimeout(() => setCount(c => Math.min(c + 1, 4)), 1100);
    return () => clearTimeout(t);
  }, [count]);
  const seats = [0, 1, 2, 3];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 28,
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "teal",
    pill: true
  }, "Online table"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 800,
      fontSize: 30,
      color: 'var(--fg1)',
      margin: '12px 0 2px',
      textAlign: 'center'
    }
  }, game.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      color: 'var(--fg2)',
      margin: '0 0 22px',
      textAlign: 'center'
    }
  }, count < 4 ? 'Finding players for your table…' : 'Table full — ready to play!'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 14,
      width: '100%',
      maxWidth: 280
    }
  }, seats.map(s => {
    const filled = s < count;
    return /*#__PURE__*/React.createElement("div", {
      key: s,
      style: {
        aspectRatio: '1.4/1',
        borderRadius: 'var(--radius-md)',
        border: filled ? 'var(--border-sketch)' : '2px dashed var(--neutral-300)',
        boxShadow: filled ? 'var(--shadow-sticker-sm)' : 'none',
        background: filled ? 'var(--surface-inset)' : 'transparent',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        transition: 'all 200ms ease'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: filled ? 'user' : 'loader',
      size: 26,
      stroke: filled ? 'var(--tertiary)' : 'var(--neutral-400)'
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-label)',
        fontSize: 11,
        color: filled ? 'var(--fg1)' : 'var(--fg3)'
      }
    }, filled ? s === 0 ? 'You' : 'Player ' + (s + 1) : 'Waiting…'));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      width: '100%',
      maxWidth: 280,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(SketchButton, {
    variant: count >= 4 ? 'teal' : 'amber',
    full: true
  }, count >= 4 ? 'Start game' : `Waiting (${count}/4)`), /*#__PURE__*/React.createElement(SketchButton, {
    variant: "outline",
    full: true,
    onClick: onCancel
  }, "Leave table")));
}
Object.assign(window, {
  HomeScreen,
  DetailScreen,
  SearchScreen,
  LobbyScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/boardgame-arena/screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/boardgame-arena/shell.jsx
try { (() => {
/* Boardgame Arena UI Kit — shell.jsx
   App chrome: PhoneFrame, AppHeader (wordmark), BottomNav, GameCover. */

function PhoneFrame({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 390,
      height: 800,
      background: 'var(--bg)',
      borderRadius: 40,
      border: '3px solid var(--ink)',
      boxShadow: 'var(--shadow-sticker-lg), var(--shadow-soft)',
      overflow: 'hidden',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column'
    }
  }, children);
}
function AppHeader({
  onBack,
  title
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '16px 16px 12px',
      borderBottom: '2px solid var(--neutral-200)',
      background: 'var(--bg)',
      flex: 'none'
    }
  }, onBack ? /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: iconBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-left",
    size: 24,
    stroke: "var(--fg1)"
  })) : /*#__PURE__*/React.createElement("button", {
    style: iconBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "menu",
    size: 24,
    stroke: "var(--fg1)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: 'var(--font-headline)',
      fontWeight: 800,
      fontStyle: 'italic',
      fontSize: 22,
      letterSpacing: '-0.02em',
      color: 'var(--primary)'
    }
  }, "Boardgame Arena"), /*#__PURE__*/React.createElement("button", {
    style: iconBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shopping-bag",
    size: 22,
    stroke: "var(--fg1)"
  })));
}
const iconBtn = {
  width: 40,
  height: 40,
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 0
};
function BottomNav({
  tab,
  onTab
}) {
  const tabs = [{
    id: 'home',
    icon: 'home'
  }, {
    id: 'search',
    icon: 'search'
  }, {
    id: 'profile',
    icon: 'user'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 16,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 22,
      padding: '8px 12px',
      borderRadius: 999,
      background: 'var(--surface)',
      boxShadow: 'var(--shadow-soft)',
      border: '1px solid var(--border)',
      pointerEvents: 'auto'
    }
  }, tabs.map(t => {
    const active = tab === t.id;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => onTab(t.id),
      style: {
        width: 46,
        height: 46,
        border: 'none',
        cursor: 'pointer',
        borderRadius: 'var(--radius-md)',
        background: active ? 'var(--primary)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 140ms ease'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: t.icon,
      size: 24,
      strokeWidth: active ? 2.4 : 2,
      stroke: active ? '#fff' : 'var(--neutral-500)'
    }));
  })));
}

// Sketch-framed game cover. Uses real art if `src` given, else a
// labeled color placeholder (honest stand-in — only Toy Battle art exists).
function GameCover({
  src,
  title,
  tilt = -1.5,
  size = '100%',
  tag,
  hue
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'inline-block',
      width: size
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      border: 'var(--border-sketch)',
      boxShadow: 'var(--shadow-sticker)',
      padding: 6,
      borderRadius: 'var(--radius-xs)',
      transform: `rotate(${tilt}deg)`
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: title,
    style: {
      display: 'block',
      width: '100%',
      borderRadius: 3
    }
  }) : /*#__PURE__*/React.createElement(PlaceholderArt, {
    title: title,
    hue: hue
  })), tag && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -10,
      right: -6
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "amber",
    tilt: true
  }, tag)));
}
function PlaceholderArt({
  title,
  hue
}) {
  hue = hue || 'var(--teal-100)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      aspectRatio: '1/1',
      borderRadius: 3,
      background: hue,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      textAlign: 'center',
      padding: 12
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "image",
    size: 26,
    stroke: "var(--neutral-400)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-headline)',
      fontWeight: 800,
      fontSize: 18,
      color: 'var(--fg1)'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-label)',
      fontSize: 10,
      color: 'var(--fg3)'
    }
  }, "COVER ART TBD"));
}
Object.assign(window, {
  PhoneFrame,
  AppHeader,
  BottomNav,
  GameCover,
  PlaceholderArt
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/boardgame-arena/shell.jsx", error: String((e && e.message) || e) }); }

})();
