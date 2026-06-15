/* BGA IRL Companion — app.jsx
   Global state, screen router, chrome (nav, toast, sheets), phone frame. */

/* Only the two tabbed home screens carry the bottom nav. Every other screen
   is a "full page" reached/exited via the shared back arrow. */
const NAV_SCREENS = ['feed', 'profile'];

function App() {
  const [state, setState] = useState({
    currentScreen: 'game-page',
    currentStep: 0,
    players: [
      { id: 'alex', name: 'Alex Rivers', initials: 'AR', confirmed: true, isBGA: true, bg: 'var(--tertiary)' },
      { id: 'empty1', name: '', confirmed: false },
    ],
    sessionTime: '1h',
    questionText: '',
    conversation: [],
    questionSheetOpen: false,
    optionsSheetOpen: false,
    premiumSheetOpen: false,
    sessionEndType: null, // 'ended' | 'paused'
  });
  const [toastObj, setToastObj] = useState(null);
  const toastTimer = useRef(null);

  const update = (partial) => setState((s) => ({ ...s, ...partial }));
  const go = (screen) => setState((s) => ({
    ...s, currentScreen: screen,
    questionSheetOpen: false, optionsSheetOpen: false,
  }));
  /* expose navigation so the brand logo (rendered deep in primitives) can
     return to the Feed from anywhere without prop-threading. */
  window.__bgaGo = go;
  const toast = (msg, icon) => {
    setToastObj({ msg, icon, key: Date.now() });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastObj(null), 2200);
  };

  const props = { go, toast, state, update };
  const screens = {
    'game-page': <GamePageScreen {...props} />,
    'ellipse':   <EllipseScreen {...props} />,
    'post-game': <PostGameScreen {...props} />,
    'unboxing':  <UnboxingScreen {...props} />,
    'irl-setup': <IrlSetupScreen {...props} />,
    'guide':     <StepGuideScreen {...props} />,
    'coach-intro': <CoachIntroScreen {...props} />,
    'premium':   <PremiumScreen {...props} />,
    'success':   <SuccessScreen {...props} />,
    'log':       <LogFormScreen {...props} />,
    'feed':      <FeedScreen {...props} />,
    'profile':   <ProfileScreen {...props} />,
    'session-detail': <SessionDetailScreen {...props} />,
    'game-review':    <GameReviewScreen {...props} />,
  };

  const showNav = NAV_SCREENS.includes(state.currentScreen);
  const navTab = state.currentScreen === 'profile' ? 'profile'
    : (state.currentScreen === 'feed' || state.currentScreen === 'session-detail') ? 'feed' : 'search';
  const onTab = (id) => {
    if (id === 'feed') go('feed');
    else if (id === 'profile') go('profile');
    else go('game-page');
  };

  return (
    <PhoneFrame>
      {/* screen body (keyed for entrance transition) */}
      <div key={state.currentScreen} style={{
        flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0,
        animation: (state.currentScreen === 'session-detail' || state.currentScreen === 'game-review')
          ? 'slideInRight 300ms cubic-bezier(.22,1,.4,1)' : 'fadeUp 280ms ease',
      }}>
        {screens[state.currentScreen]}
      </div>

      {showNav && <BottomNav tab={navTab} onTab={onTab} />}

      {/* overlays scoped to the guide screen */}
      {state.currentScreen === 'guide' && <QuestionSheet {...props} />}
      {state.currentScreen === 'guide' && <OptionsSheet {...props} />}

      <Toast toast={toastObj} />
    </PhoneFrame>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
