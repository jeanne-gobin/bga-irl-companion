/* BGA IRL Companion — screens-profile.jsx
   S10 Profile (Instagram-style). Persistent header + stat chips + action
   buttons + tab menu (Stats / Feed / Library); only the content area below the
   tab bar swaps with a fade. Props: { go, toast }. */

const PROFILE = {
  name: 'Alex Rivers', username: '@alexrivers', avatar: 'AR',
  isPremium: true, isContributor: true,
  contributorGames: ['Ticket to Ride', 'Catan'],
  following: { users: 34, topContributors: 7 },
  stats: { gamesPlayed: 47, irlSessions: 23, onlineSessions: 24, favoriteGame: 'Ticket to Ride', winRate: '61%' },
  recentGames: [
    { game: 'Ticket to Ride', type: 'IRL', result: 'Win' },
    { game: 'Catan', type: 'IRL', result: 'Loss' },
    { game: "Dragon's Hoard", type: 'ONLINE', result: 'Win' },
  ],
  feed: [
    { name: 'The Great Train Robbery of June', game: 'Ticket to Ride', type: 'IRL', date: 'Today', result: 'Win', players: 2,
      event: { icon: '🔥', label: '3rd win in a row against Sophie' } },
    { name: 'Mare Nostrum Mare Nostrum', game: 'Ticket to Ride', type: 'IRL', date: 'Last week', result: 'Loss', players: 4 },
    { name: 'Quick Skirmish', game: 'Terraforming Mars', type: 'ONLINE', date: '2 weeks ago', result: 'Win', players: 3,
      event: { icon: '🏆', label: 'Personal best score on Terraforming Mars' } },
  ],
  library: [
    { name: 'Ticket to Ride', owned: true },
    { name: 'Catan', owned: true },
    { name: 'Terraforming Mars', owned: true },
    { name: '7 Wonders Dice', owned: false },
    { name: 'Wondrous Creatures', owned: true },
  ],
};

function ProfSectionLabel({ children, style = {} }) {
  return <div style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 12, letterSpacing: '0.1em', color: 'var(--ink)', textTransform: 'uppercase', margin: '0 0 12px', ...style }}>{children}</div>;
}

/* solid pill with black text (header badges) */
function StatusPill({ bg, fg = 'var(--ink)', children }) {
  return (
    <span style={{
      fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 11, letterSpacing: '0.08em',
      textTransform: 'uppercase', color: fg, background: bg,
      border: '2px solid var(--ink)', boxShadow: 'var(--shadow-sticker-sm)',
      borderRadius: 999, padding: '5px 12px', display: 'inline-flex', alignItems: 'center', gap: 6,
    }}>{children}</span>
  );
}

/* one inline stat chip in the Instagram-style header row */
function HeaderStat({ value, label, star, onClick }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, cursor: onClick ? 'pointer' : 'default', textAlign: 'center',
      background: 'transparent', borderRadius: 'var(--radius-sm)',
      border: '2px solid transparent',
      padding: '6px 4px', minWidth: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
        {star && (
          <div aria-hidden="true" style={{
            width: 18, height: 18, borderRadius: '50%', flex: 'none',
            background: 'var(--secondary)', border: '2px solid var(--ink)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="star" size={10} stroke="var(--ink)" fill="var(--ink)" strokeWidth={2} />
          </div>
        )}
        <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 22, lineHeight: 1, color: 'var(--fg1)' }}>{value}</div>
      </div>
      <div style={{ fontFamily: 'var(--font-label)', fontSize: 10.5, color: 'var(--fg3)', marginTop: 5, lineHeight: 1.2 }}>{label}</div>
    </button>
  );
}

/* outlined 50% action button (Edit / Share) */
function OutlineAction({ icon, children, onClick }) {
  const [press, setPress] = useState(false);
  return (
    <button
      onClick={onClick}
      onPointerDown={() => setPress(true)} onPointerUp={() => setPress(false)} onPointerLeave={() => setPress(false)}
      style={{
        flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
        fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 14, color: 'var(--ink)',
        background: 'var(--surface)', border: 'var(--border-sketch)', borderRadius: 'var(--radius-md)',
        padding: '12px 14px',
        boxShadow: press ? '0 0 0 0 var(--ink)' : 'var(--shadow-sticker-sm)',
        transform: press ? 'translate(3px,3px)' : 'none',
        transition: 'transform 110ms ease, box-shadow 110ms ease',
      }}>
      <Icon name={icon} size={17} stroke="var(--ink)" strokeWidth={2.2} />
      {children}
    </button>
  );
}

/* ---------------- TAB: STATS ---------------- */
function StatsTab({ go, toast }) {
  const p = PROFILE;
  const irlPct = Math.round((p.stats.irlSessions / (p.stats.irlSessions + p.stats.onlineSessions)) * 100);
  return (
    <div>
      {/* contributions */}
      {p.isContributor && (
        <div style={{ marginBottom: 26 }}>
          <ProfSectionLabel>My top contributions</ProfSectionLabel>
          <div className="scroll" style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -18px', padding: '2px 18px 8px' }}>
            {p.contributorGames.map((g) => (
              <div key={g} style={{
                flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'var(--primary)', border: 'var(--border-sketch)', boxShadow: 'var(--shadow-sticker-sm)',
                borderRadius: 'var(--radius-pill)', padding: '10px 16px 10px 13px',
              }}>
                <Icon name="star" size={16} stroke="#fff" fill="#fff" strokeWidth={1.5} />
                <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 15, color: '#fff', whiteSpace: 'nowrap' }}>{g}</span>
              </div>
            ))}
          </div>
          <p style={{ margin: '6px 2px 0', fontSize: 13, color: 'var(--fg3)', lineHeight: 1.45 }}>
            Your tips appear on these game pages.
          </p>
        </div>
      )}

      {/* IRL vs online */}
      <div style={{ marginBottom: 26 }}>
        <ProfSectionLabel>My sessions</ProfSectionLabel>
        <div style={{ display: 'flex', height: 44, borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '2px solid var(--ink)', boxShadow: 'var(--shadow-sticker-sm)' }}>
          <div style={{ width: `${irlPct}%`, background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, color: '#fff' }}>
            <span style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 11, letterSpacing: '0.08em' }}>IRL</span>
            <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18 }}>{p.stats.irlSessions}</span>
          </div>
          <div style={{ flex: 1, background: 'var(--session-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, color: '#fff', borderLeft: '2px solid var(--ink)' }}>
            <span style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 11, letterSpacing: '0.08em' }}>ONLINE</span>
            <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18 }}>{p.stats.onlineSessions}</span>
          </div>
        </div>
      </div>

      {/* recently played */}
      <div style={{ marginBottom: 26 }}>
        <ProfSectionLabel>Recently played</ProfSectionLabel>
        <div style={{ background: 'var(--surface)', border: '2px solid var(--neutral-300)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          {p.recentGames.map((g, i) => (
            <button key={i} onClick={() => toast('Opening game log…', 'scroll-text')} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', textAlign: 'left',
              background: 'transparent', border: 'none', padding: '13px 14px',
              borderTop: i ? '1px solid var(--neutral-200)' : 'none',
            }}>
              <Badge tone={g.type === 'IRL' ? 'red' : 'blue'} style={{ fontSize: 9.5 }}>{g.type}</Badge>
              <span style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 15, color: 'var(--fg1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{g.game}</span>
              <span style={{ fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 12, color: g.result === 'Win' ? 'var(--teal-700)' : 'var(--fg3)' }}>{g.result}</span>
            </button>
          ))}
        </div>
      </div>

      {/* win rate callout */}
      <div style={{ background: 'var(--ink)', borderRadius: 'var(--radius-lg)', padding: '24px 18px', textAlign: 'center', boxShadow: 'var(--shadow-sticker)', border: 'var(--border-sketch)' }}>
        <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 40, color: '#fff', lineHeight: 1 }}>{p.stats.winRate} win rate</div>
        <div style={{ fontFamily: 'var(--font-label)', fontSize: 12.5, color: 'var(--neutral-400)', marginTop: 8 }}>Across {p.stats.gamesPlayed} games played</div>
      </div>
    </div>
  );
}

/* ---------------- TAB: FEED ---------------- */
function ProfileFeedCard({ c, toast }) {
  const [liked, setLiked] = useState(false);
  return (
    <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-md)', border: '2px solid var(--neutral-200)', boxShadow: 'var(--shadow-soft)', overflow: 'hidden' }}>
      {/* header — matches main feed: avatar + person + session title + game · date */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11, padding: '14px 14px 12px' }}>
        <Avatar initials={PROFILE.avatar} size={42} bg="var(--tertiary)" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 12, color: 'var(--fg2)' }}>You</div>
          <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 18, color: 'var(--fg1)', lineHeight: 1.1, marginTop: 1 }}>{c.name}</div>
          <div style={{ fontFamily: 'var(--font-label)', fontSize: 11, color: 'var(--fg3)', marginTop: 3 }}>{c.game} · {c.date}</div>
        </div>
      </div>
      {/* image */}
      <div style={{ position: 'relative', margin: '0 14px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '2px solid var(--ink)' }}>
        <HeroPlaceholder label={c.game} height={140} framed={false} radius={0} immersive />
        <div style={{ position: 'absolute', left: 10, bottom: 10 }}>
          <Badge tone={c.type === 'IRL' ? 'red' : 'blue'} style={{ fontSize: 10 }}>{c.type}</Badge>
        </div>
      </div>
      {/* stats */}
      <div style={{ display: 'flex', padding: '12px 14px' }}>
        {[
          { l: 'Date', v: c.date },
          { l: 'Players', v: c.players },
          { l: 'Result', v: c.result, win: c.result === 'Win' },
        ].map((s, i) => (
          <div key={s.l} style={{ flex: 1, paddingLeft: i ? 12 : 0, borderLeft: i ? '1px solid var(--neutral-200)' : 'none' }}>
            <div style={{ fontFamily: 'var(--font-label)', fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg3)' }}>{s.l}</div>
            <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 15, marginTop: 2, color: s.win === undefined ? 'var(--fg1)' : s.win ? 'var(--teal-700)' : 'var(--fg3)' }}>{s.v}</div>
          </div>
        ))}
      </div>
      {/* milestone event strip */}
      {c.event && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '8px 14px', background: '#FFFBEA' }}>
          <span style={{ fontSize: 15, lineHeight: 1, flex: 'none' }} aria-hidden="true">{c.event.icon}</span>
          <span style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 13.5, color: 'var(--ink)', lineHeight: 1.25 }}>{c.event.label}</span>
        </div>
      )}
      {/* actions */}
      <div style={{ display: 'flex', gap: 10, padding: c.event ? '12px 14px 14px' : '0 14px 14px' }}>
        <button onClick={() => setLiked((v) => !v)} style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
          padding: '10px', borderRadius: 'var(--radius-sm)', background: liked ? 'var(--red-50)' : 'var(--surface)',
          border: '2px solid var(--ink)', fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 13, color: 'var(--fg1)',
        }}>
          <Icon name="heart" size={17} stroke={liked ? 'var(--primary)' : 'var(--fg1)'} fill={liked ? 'var(--primary)' : 'none'} strokeWidth={2.2} />
          {liked ? '1 like' : 'Like'}
        </button>
        <button onClick={() => toast('Comments coming soon', 'message-circle')} style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
          padding: '10px', borderRadius: 'var(--radius-sm)', background: 'var(--surface)',
          border: '2px solid var(--ink)', fontFamily: 'var(--font-label)', fontWeight: 600, fontSize: 13, color: 'var(--fg1)',
        }}>
          <Icon name="message-circle" size={17} stroke="var(--fg1)" strokeWidth={2.2} />
          Comment
        </button>
      </div>
    </div>
  );
}

function FeedTab({ toast }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {PROFILE.feed.map((c, i) => <ProfileFeedCard key={i} c={c} toast={toast} />)}
    </div>
  );
}

/* ---------------- TAB: LIBRARY ---------------- */
function LibraryTab({ toast }) {
  return (
    <div>
      <ProfSectionLabel>My library</ProfSectionLabel>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14 }}>
        {PROFILE.library.map((b) => (
          <button key={b.name} onClick={() => toast(`Opening ${b.name}…`, 'gamepad-2')} style={{ cursor: 'pointer', background: 'transparent', border: 'none', padding: 0, textAlign: 'left' }}>
            <div style={{ position: 'relative' }}>
              <BoxShot label={b.name} height={132} />
              <div style={{ position: 'absolute', top: 8, right: 8, zIndex: 3 }}>
                {b.owned
                  ? <Badge tone="teal" style={{ fontSize: 8.5, padding: '3px 7px' }}>Owned</Badge>
                  : <Badge tone="ghost" style={{ fontSize: 8.5, padding: '3px 7px', background: 'rgba(255,255,255,0.92)' }}>Wishlist</Badge>}
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 13.5, color: 'var(--fg1)', marginTop: 8, lineHeight: 1.15 }}>{b.name}</div>
          </button>
        ))}
        {/* add a game */}
        <button onClick={() => toast('Scan your game box to add it.', 'scan-line')} style={{ cursor: 'pointer', background: 'transparent', border: 'none', padding: 0, textAlign: 'left' }}>
          <div style={{
            height: 120, borderRadius: 'var(--radius-md)', border: '2.5px dashed var(--neutral-400)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-inset)',
          }}>
            <Icon name="plus" size={34} stroke="var(--neutral-500)" strokeWidth={2.4} />
          </div>
          <div style={{ fontFamily: 'var(--font-headline)', fontWeight: 800, fontSize: 13.5, color: 'var(--fg3)', marginTop: 8, lineHeight: 1.15 }}>Add a game</div>
        </button>
      </div>
    </div>
  );
}

/* ---------------- SCREEN ---------------- */
function ProfileScreen({ go, toast }) {
  const p = PROFILE;
  const [tab, setTab] = useState('stats');
  const tabs = [
    { id: 'stats', label: 'Stats' },
    { id: 'feed', label: 'Feed' },
    { id: 'library', label: 'Library' },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* uniform nav header — BGA logo + language toggle */}
      <AppHeader />

      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '18px 18px 28px' }}>
        {/* identity row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <Avatar initials={p.avatar} size={72} />
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-start', gap: 4 }}>
            <HeaderStat value={p.stats.gamesPlayed} label="Games" />
            <HeaderStat value={p.following.users} label="Following" onClick={() => toast('Opening following list…', 'users')} />
            <HeaderStat value={p.following.topContributors} label="Contributors followed" star onClick={() => toast('Opening following list…', 'star')} />
          </div>
        </div>

        {/* name + username + pills */}
        <div style={{ marginBottom: 16 }}>
          <h1 style={{ fontSize: 26, margin: 0, lineHeight: 1.05 }}>{p.name}</h1>
          <div style={{ fontFamily: 'var(--font-label)', fontSize: 14, color: 'var(--fg3)', marginTop: 2 }}>{p.username}</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            {p.isPremium && <StatusPill bg="var(--secondary)"><Icon name="crown" size={12} stroke="var(--ink)" strokeWidth={2.4} />Premium</StatusPill>}
            {p.isContributor && <StatusPill bg="var(--primary)" fg="#fff"><Icon name="star" size={12} stroke="#fff" fill="#fff" strokeWidth={2} />Contributor</StatusPill>}
          </div>
        </div>

        {/* action buttons */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
          <OutlineAction icon="pencil" onClick={() => toast('Edit profile…', 'pencil')}>Edit profile</OutlineAction>
          <OutlineAction icon="qr-code" onClick={() => toast('Share profile…', 'qr-code')}>Share profile</OutlineAction>
        </div>

        {/* tab menu */}
        <div style={{ display: 'flex', borderBottom: '2px solid var(--neutral-200)', marginBottom: 22 }}>
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                flex: 1, cursor: 'pointer', background: 'transparent', border: 'none',
                padding: '10px 0 12px', position: 'relative',
                fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 12.5, letterSpacing: '0.1em',
                textTransform: 'uppercase', color: active ? 'var(--ink)' : 'var(--fg3)',
              }}>
                {t.label}
                <span style={{
                  position: 'absolute', left: 0, right: 0, bottom: -2, height: 3,
                  background: active ? 'var(--tertiary)' : 'transparent', borderRadius: 3,
                  transition: 'background 140ms ease',
                }} />
              </button>
            );
          })}
        </div>

        {/* content area (fades on tab switch) */}
        <div key={tab} style={{ animation: 'fadeUp 240ms ease' }}>
          {tab === 'stats' && <StatsTab go={go} toast={toast} />}
          {tab === 'feed' && <FeedTab toast={toast} />}
          {tab === 'library' && <LibraryTab toast={toast} />}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ProfileScreen });
