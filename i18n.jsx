/* BGA IRL Companion — i18n.jsx
   Lightweight EN→FR translation engine. The whole UI is authored in English;
   this walks the rendered DOM text nodes (and input placeholders) and swaps
   them to French when the language is FR, restoring the original English when
   switched back. A MutationObserver keeps translations applied across React
   re-renders and navigation. Toggle via window.__i18n.setLang('fr'|'en').

   IRL is intentionally NOT translated (kept as the acronym), and proper nouns
   — game names, player names, whimsical session titles — are left as-is. */

(function () {
  /* ---- dictionary: exact English source string → French ---- */
  const TR = {
    /* chrome / nav */
    'Feed': 'Fil',
    'Search': 'Recherche',
    'Profile': 'Profil',

    /* feed sections + cards */
    'Your new activity': 'Votre activité récente',
    'Your friends': 'Vos amis',
    'Top contributors': 'Meilleurs contributeurs',
    'Just played': 'Joué à l’instant',
    'Followed': 'Suivi',
    'Paused': 'En pause',
    'Resume where you left off': 'Reprenez où vous en étiez',
    'You': 'Vous',
    'Time': 'Durée',
    'Players': 'Joueurs',
    'Score': 'Score',
    'Next up': 'Au tour de',
    'Like': 'J’aime',
    'Comment': 'Commenter',
    'likes': 'j’aime',
    'comments': 'commentaires',
    'ONLINE': 'EN LIGNE',

    /* time / date / result / score values */
    'Just now': 'À l’instant',
    '2h ago': 'Il y a 2 h',
    'Yesterday': 'Hier',
    'Today': 'Aujourd’hui',
    'Last week': 'La semaine dernière',
    '2 weeks ago': 'Il y a 2 semaines',
    'Alex wins': 'Alex gagne',
    'Sarah wins': 'Sarah gagne',
    'Win': 'Victoire',
    'Loss': 'Défaite',
    'Jun 3, 2026': '3 juin 2026',

    /* profile */
    'Games': 'Parties',
    'Following': 'Abonnements',
    'Contributors followed': 'Contributeurs suivis',
    'Premium': 'Premium',
    'Contributor': 'Contributeur',
    'Edit profile': 'Modifier le profil',
    'Share profile': 'Partager le profil',
    'Stats': 'Stats',
    'Library': 'Ludothèque',
    'My top contributions': 'Mes meilleures contributions',
    'Your tips appear on these game pages.': 'Vos astuces apparaissent sur ces pages de jeu.',
    'My sessions': 'Mes parties',
    'Recently played': 'Joué récemment',
    'Date': 'Date',
    'Result': 'Résultat',
    'My library': 'Ma ludothèque',
    'Owned': 'Possédé',
    'Wishlist': 'Souhaits',
    'Add a game': 'Ajouter un jeu',

    /* game page (discover) */
    'Try before you buy!': 'Essayez avant d’acheter !',
    'Minutes': 'Minutes',
    'Difficulty': 'Difficulté',
    'Easy–Mid': 'Facile–Moyen',
    'Try online for free': 'Essayer en ligne gratuitement',
    'What our star players say': 'Ce que disent nos meilleurs joueurs',
    'Frequent questions': 'Questions fréquentes',
    'The routes get tense fast, every card you draw feels like a tiny gamble.':
      'La tension monte vite : chaque carte piochée est un petit pari.',
    'Easiest game to teach newcomers. We played three rounds back to back.':
      'Le jeu le plus simple à expliquer aux débutants. On a enchaîné trois parties.',
    'Perfect gateway game. Light enough for family, sharp enough for me.':
      'Le jeu d’initiation parfait. Assez léger pour la famille, assez fin pour moi.',

    /* ellipse + post-game */
    'Test Session': 'Session test',
    'A few moments later…': 'Quelques instants plus tard…',
    "I'm done playing": 'J’ai fini de jouer',
    'Test session complete': 'Session test terminée',
    'Well played!': 'Bien joué !',
    'Final score': 'Score final',
    'Top 5% of testers this week': 'Top 5 % des testeurs cette semaine',
    'Get −20% on our top games with Premium.': 'Obtenez −20 % sur nos meilleurs jeux avec Premium.',
    'Buy the boardgame': 'Acheter le jeu de société',
    '16,99€ at our partners': '16,99 € chez nos partenaires',
    'Create an account': 'Créer un compte',

    /* IRL setup */
    'Game on!': 'C’est parti !',
    "Let's set up your first Ticket to Ride game !": 'Préparons votre première partie de Ticket to Ride !',
    "Don't fret : we've got you.": 'Pas de panique : on s’occupe de tout.',
    "We'll walk you through every step of the setup and the rules.":
      'On vous guide à chaque étape de l’installation et des règles.',
    'Set up IRL game': 'Installer la partie IRL',
    "Who's playing?": 'Qui joue ?',
    'Enter name or username': 'Saisir un nom ou pseudo',
    'Add player': 'Ajouter un joueur',
    'How much time do you have?': 'Combien de temps avez-vous ?',
    '30 min': '30 min',
    'No limit': 'Sans limite',
    'Start': 'Commencer',
    'Release to delete': 'Relâchez pour supprimer',
    'Keep sliding': 'Continuez à glisser',

    /* step guide */
    'Unlock Master Strategies with the Coach': 'Débloquez les stratégies expertes avec le Coach',
    'Previous': 'Précédent',
    'Next': 'Suivant',
    'Finish': 'Terminer',
    'Ask a rule question…': 'Posez une question sur les règles…',
    'Unfold the board and place it in the center of the table.':
      'Dépliez le plateau et placez-le au centre de la table.',
    'Lay the board flat so every player can reach the routes. The longest routes run east–west — keep that side toward the group.':
      'Posez le plateau à plat pour que chaque joueur atteigne les routes. Les plus longues routes vont d’est en ouest — gardez ce côté vers le groupe.',
    'Each player picks a color and takes their 45 matching train pieces.':
      'Chaque joueur choisit une couleur et prend ses 45 wagons assortis.',
    'Yes — all 45 trains start in front of you, not on the board. You only place them as you claim routes.':
      'Oui — les 45 wagons commencent devant vous, pas sur le plateau. Vous ne les placez qu’en prenant des routes.',
    'Shuffle the train car cards. Deal 4 to each player. Flip 5 cards face up next to the deck.':
      'Mélangez les cartes wagon. Distribuez-en 4 à chaque joueur. Retournez 5 cartes face visible à côté de la pioche.',
    'No — each player keeps a private hand of train cards. Only the 5 face-up cards beside the deck are shared.':
      'Non — chaque joueur garde une main privée de cartes wagon. Seules les 5 cartes face visible à côté de la pioche sont partagées.',
    'Deal 3 destination ticket cards to each player. Keep at least 2. Return unwanted cards to the bottom.':
      'Distribuez 3 cartes Destination à chaque joueur. Gardez-en au moins 2. Remettez les autres sous la pioche.',
    'You must keep at least 2 of the 3. Unfinished tickets cost you points at the end, so keep ones whose cities are close.':
      'Vous devez en garder au moins 2 sur 3. Les destinations non terminées coûtent des points à la fin : gardez celles dont les villes sont proches.',
    "Place scoring markers on the '1' space. The player who most recently traveled by train goes first.":
      'Placez les marqueurs de score sur la case « 1 ». Le joueur ayant voyagé en train le plus récemment commence.',
    'Everyone starts on “1”, not “0”. Markers move forward each time you claim a route during the game.':
      'Tout le monde démarre sur « 1 », pas « 0 ». Les marqueurs avancent à chaque route prise pendant la partie.',

    /* diagram captions */
    'Game board · routes & cities': 'Plateau · routes et villes',
    'Pick a color · take 45 trains': 'Choisir une couleur · prendre 45 wagons',
    'Deal 4 · flip 5 face up': 'Distribuer 4 · retourner 5 face visible',
    'Scoring markers on “1”': 'Marqueurs de score sur « 1 »',

    /* question + options sheets */
    'GAME COACH': 'COACH DE JEU',
    'Ask another rule question…': 'Posez une autre question…',
    'Get master strategies with Premium': 'Obtenez les stratégies expertes avec Premium',
    'Can I place two cards on the same tile?': 'Puis-je poser deux cartes sur la même case ?',
    'Session Options': 'Options de session',
    'Edit Players': 'Modifier les joueurs',
    'Change Time': 'Changer la durée',
    'Switch the game master': 'Changer le maître du jeu',
    'End game': 'Terminer la partie',
    'Pause game': 'Mettre en pause',
    'You may only do one thing per turn: draw 2 train cards, claim a single route, or draw new destination tickets — never a mix.':
      'Vous ne pouvez faire qu’une chose par tour : piocher 2 cartes wagon, prendre une seule route, ou piocher de nouvelles destinations — jamais un mélange.',
    "Longer routes are worth disproportionately more points, so it's usually worth holding your cards to claim them in one go.":
      'Les routes longues rapportent bien plus de points : il vaut souvent mieux garder ses cartes pour les prendre d’un coup.',
    'Tunnels can cost up to 3 extra matching cards flipped from the deck — keep a small reserve so a tunnel never strands you.':
      'Les tunnels peuvent coûter jusqu’à 3 cartes assorties supplémentaires retournées de la pioche — gardez une petite réserve pour ne jamais rester bloqué.',
    'Locomotives are wild and count as any color, but taking a face-up locomotive uses your entire turn.':
      'Les locomotives sont des jokers et comptent comme n’importe quelle couleur, mais prendre une locomotive face visible utilise tout votre tour.',
    'On a double route in a 2–3 player game, once one of the two parallel tracks is claimed, the other is locked for everyone.':
      'Sur une route double à 2–3 joueurs, dès qu’une des deux voies parallèles est prise, l’autre est verrouillée pour tous.',
    'Unfinished destination tickets are subtracted from your score, so only keep ones whose cities you can realistically connect.':
      'Les destinations non terminées sont soustraites de votre score : ne gardez que celles dont vous pouvez réellement relier les villes.',

    /* premium */
    'Unlimited setup sessions': 'Sessions d’installation illimitées',
    'Advanced strategy tips': 'Conseils de stratégie avancés',
    'Game variants & expert moves': 'Variantes et coups d’expert',
    'Go further with your game.': 'Allez plus loin dans votre jeu.',
    'Unlock the full coaching experience.': 'Débloquez toute l’expérience de coaching.',
    'Try 1 month of Premium': 'Essayez 1 mois de Premium',
    'Not now': 'Plus tard',

    /* success */
    'You paused your game': 'Vous avez mis votre partie en pause',
    'Log your game to pick up where you left off later.':
      'Enregistrez votre partie pour la reprendre plus tard.',
    'Bravo on your first game!': 'Bravo pour votre première partie !',
    'Save it to your BGA timeline or stash it in your library for next time.':
      'Enregistrez-la dans votre fil BGA ou rangez-la dans votre ludothèque pour la prochaine fois.',
    'Log this game on BGA': 'Enregistrer cette partie sur BGA',
    'Add game to my library': 'Ajouter le jeu à ma ludothèque',
    'Added to library': 'Ajouté à la ludothèque',

    /* log form */
    'LOG YOUR GAME': 'ENREGISTRER LA PARTIE',
    'Game Paused': 'Partie en pause',
    'Game Ended': 'Partie terminée',
    'Game': 'Jeu',
    'Session name': 'Nom de la session',
    'Give this game a name': 'Donnez un nom à cette partie',
    'Duration': 'Durée',
    'How long?': 'Combien de temps ?',
    'Players & current score': 'Joueurs et score actuel',
    'Players & scores': 'Joueurs et scores',
    'Score so far': 'Score actuel',
    'Guest': 'Invité',
    'Whose turn is it next?': 'À qui le tour ensuite ?',
    'Add a photo of your game': 'Ajoutez une photo de votre partie',
    'Save & pause': 'Enregistrer et mettre en pause',
    'Save & see my feed': 'Enregistrer et voir mon fil',

    /* unboxing */
    'Open the box': 'Ouvrir la boîte',
    "Don't want to read instructions?": 'Pas envie de lire la notice ?',
    "Don't worry, we got you.": 'Pas de souci, on est là.',
    'We help you set up': 'On vous aide à installer',
    'Step-by-step board setup, at your own pace.': 'Installation du plateau étape par étape, à votre rythme.',
    'We guide you through the 1st round': 'On vous guide pour le 1er tour',
    'Voice guidance through your first round.': 'Guidage vocal pendant votre premier tour.',
    'And give you strategy tips': 'Et on vous donne des astuces',
    'Tips on strategy as you play.': 'Des conseils de stratégie au fil du jeu.',
    'Get better with our coach !': 'Progressez avec notre coach !',
    'Premium Coach': 'Coach Premium',
    'Unlimited sessions': 'Sessions illimitées',
    'Advanced strategies': 'Stratégies avancées',
    'Scan to get': 'Scannez pour',
    'started with BGA': 'démarrer avec BGA',

    /* session names (whimsical play titles) — Latin "Mare Nostrum" left as-is */
    'The Great Train Robbery of June': 'Le grand braquage du train de juin',
    "Sophie's Unlikely Comeback": 'L’improbable remontée de Sophie',
    'All Tracks Lead to Nowhere': 'Toutes les voies mènent nulle part',
    "The Tunnel That Wasn't": 'Le tunnel qui n’existait pas',
    'Quick Skirmish': 'Petite escarmouche',
    'Hexagonal Mayhem': 'Chaos hexagonal',
    'To be continued…': 'À suivre…',
    'The Unfinished Business': 'Les affaires en suspens',
    'Halftime in Paris': 'Mi-temps à Paris',
    'Strategic Intermission': 'Entracte stratégique',
    'The Cliffhanger of June': 'Le suspense de juin',

    /* session detail (S11) + game review (S12) */
    'Play again': 'Rejouer',
    'Relive your winning run': 'Revivez votre partie gagnante',
    'NOTABLE MOVES': 'COUPS MARQUANTS',
    'GAME REVIEW': 'ANALYSE DE PARTIE',
    'REVIEW': 'REVUE',
    'BEST MOVE': 'MEILLEUR COUP',
    'What happened': 'Ce qui s’est passé',
    'Could have played': 'Vous auriez pu jouer',
    'Drew 2 cards — no route claimed': 'A pioché 2 cartes — aucune route prise',
    'Top Contributor': 'Top contributeur',
    'Ask about this move…': 'Posez une question sur ce coup…',
    'Why was move 3 the best play?': 'Pourquoi le coup 3 était-il le meilleur ?',
    /* KPI labels + values */
    'Win streak vs Sophie': 'Série de victoires contre Sophie',
    'Longest route claimed': 'Plus longue route prise',
    'Tickets completed': 'Destinations terminées',
    'Turns played': 'Tours joués',
    '3 in a row': '3 d’affilée',
    /* highlights */
    "You blocked Sophie's key route on turn 8.": 'Vous avez bloqué la route clé de Sophie au tour 8.',
    'Your longest route gave you a +10 bonus.': 'Votre plus longue route vous a donné un bonus de +10.',
    /* move descriptions */
    'Alex claims the short route Kansas City → Saint Louis.': 'Alex prend la petite route Kansas City → Saint Louis.',
    'Alex draws two train car cards instead of claiming a route.': 'Alex pioche deux cartes wagon au lieu de prendre une route.',
    "Alex blocks Sophie's route by claiming Chicago → Pittsburgh.": 'Alex bloque la route de Sophie en prenant Chicago → Pittsburgh.',
    'Alex completes the New York → Los Angeles destination ticket.': 'Alex termine la carte Destination New York → Los Angeles.',
    /* expert comments */
    'Safe opening move. Secures an early point without overcommitting.': 'Ouverture prudente. Assure un point rapide sans trop s’engager.',
    'Good patience. Hand was too weak to commit to a long route.': 'Belle patience. La main était trop faible pour s’engager sur une longue route.',
    'Excellent read. This forced Sophie to reroute, costing her 3 turns.': 'Excellente lecture. Sophie a dû se réorienter, ce qui lui a coûté 3 tours.',
    'Decisive finish. Completing this ticket secured the win.': 'Conclusion décisive. Terminer cette destination a assuré la victoire.',
    /* best moves */
    'Claiming Denver → Kansas City instead would have opened the western corridor earlier.': 'Prendre Denver → Kansas City aurait ouvert le corridor ouest plus tôt.',
    'Drawing a destination ticket here had a 40% chance of a high-value card.': 'Piocher une carte Destination ici offrait 40 % de chances d’obtenir une carte de grande valeur.',
    'This was the best move available. Well played.': 'C’était le meilleur coup possible. Bien joué.',
    'No better move existed here. Clean execution.': 'Aucun meilleur coup n’existait ici. Exécution parfaite.',
    /* coach answers */
    'Great question — on move 3, claiming that route was optimal because Sophie had already collected 6 blue cards.': 'Excellente question — au coup 3, prendre cette route était optimal car Sophie avait déjà rassemblé 6 cartes bleues.',
    'Blocking is worth it when it costs your opponent more turns than it costs you. Here it set Sophie back 3 turns for a single route.': 'Bloquer en vaut la peine quand cela coûte plus de tours à l’adversaire qu’à vous. Ici, cela a retardé Sophie de 3 tours pour une seule route.',
    'Holding train cards pays off when you can claim a long route in one go — longer routes score disproportionately more points.': 'Garder ses cartes wagon est payant quand on peut prendre une longue route d’un coup — les routes longues rapportent bien plus de points.',
    'Destination tickets are high-risk, high-reward: completed ones add to your score, but unfinished ones are subtracted at the end.': 'Les cartes Destination sont à haut risque, haute récompense : terminées, elles ajoutent à votre score, mais inachevées, elles sont soustraites à la fin.',
    'Yes — once you commit to the western corridor early, you control the longest routes and force opponents into shorter, lower-value plays.': 'Oui — en vous engageant tôt sur le corridor ouest, vous contrôlez les routes les plus longues et forcez vos adversaires vers des coups plus courts et moins payants.',
    "Locomotives are wild and count as any color, but grabbing a face-up one uses your whole turn, so spend them on routes you can't otherwise complete.": 'Les locomotives sont des jokers et comptent comme n’importe quelle couleur, mais en prendre une face visible utilise tout votre tour : réservez-les aux routes que vous ne pourriez pas terminer autrement.',

    /* toasts */
    'Starting a new session…': 'Démarrage d’une nouvelle session…',
    'Starting a new online session…': 'Démarrage d’une nouvelle session en ligne…',
    'Opening following list…': 'Ouverture de la liste d’abonnements…',
    'Opening game log…': 'Ouverture du journal de partie…',
    'Opening forum…': 'Ouverture du forum…',
    'Scan your game box to add it.': 'Scannez la boîte de votre jeu pour l’ajouter.',
    'Comments coming soon': 'Commentaires bientôt disponibles',
    'Resuming your game…': 'Reprise de votre partie…',
    'Welcome to Premium!': 'Bienvenue dans Premium !',
    'Added to your library!': 'Ajouté à votre ludothèque !',
    'Playing audio…': 'Lecture audio…',
    'Photo attached': 'Photo ajoutée',
    'Listening…': 'Écoute…',
    'BGA profile scanned! Marie D. added': 'Profil BGA scanné ! Marie D. ajoutée',
    'Edit players': 'Modifier les joueurs',
    'Change session time': 'Changer la durée de session',
    'Game master switched': 'Maître du jeu changé',
  };

  /* ---- regex rules for templated strings (checked only if no exact match) ---- */
  const RULES = [
    [/^(\d+) likes$/, '$1 j’aime'],
    [/^(\d+) comments$/, '$1 commentaires'],
    [/^1 like$/, '1 j’aime'],
    [/^Player (\d+)$/, 'Joueur $1'],
    [/^Across (.+) games played$/, 'Sur $1 parties jouées'],
    [/^(.+) win rate$/, 'Taux de victoire $1'],
    [/^Got it, back to step (\d+)$/, 'Compris, retour à l’étape $1'],
    [/^(.+) added$/, '$1 ajouté'],
    [/^Opening (.+)…$/, 'Ouverture de $1…'],
    [/^(\d+) players$/, '$1 joueurs'],
    [/^(.+) · (\d+) players$/, '$1 · $2 joueurs'],
    [/^Move (\d+) \/ (\d+)$/, 'Coup $1 / $2'],
    [/^(\d+) moves analyzed by (.+)$/, '$1 coups analysés par $2'],
  ];

  let LANG = (function () {
    try { return localStorage.getItem('bga-lang') || 'en'; } catch (e) { return 'en'; }
  })();

  const origText = new WeakMap();   // textNode → original English
  const origPh = new WeakMap();     // element  → original English placeholder

  function frenchFor(en) {
    const key = en.trim();
    if (!key) return en;
    let val = TR[key];
    if (val === undefined) {
      for (const [re, rep] of RULES) {
        if (re.test(key)) { val = key.replace(re, rep); break; }
      }
    }
    if (val === undefined) return en;            // no translation → keep English
    const lead = en.match(/^\s*/)[0];
    const trail = en.match(/\s*$/)[0];
    return lead + val + trail;
  }

  function applyTextNode(node) {
    if (!origText.has(node)) origText.set(node, node.nodeValue);
    const en = origText.get(node);
    const out = (LANG === 'fr') ? frenchFor(en) : en;
    if (node.nodeValue !== out) node.nodeValue = out;
  }

  function applyPlaceholder(el) {
    if (!origPh.has(el)) origPh.set(el, el.getAttribute('placeholder') || '');
    const en = origPh.get(el);
    const out = (LANG === 'fr') ? frenchFor(en) : en;
    if (el.getAttribute('placeholder') !== out) el.setAttribute('placeholder', out);
  }

  function scan(node) {
    if (node.nodeType === 3) { applyTextNode(node); return; }
    if (node.nodeType !== 1) return;
    if (node.hasAttribute && node.hasAttribute('placeholder')) applyPlaceholder(node);
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null);
    const texts = [];
    let t;
    while ((t = walker.nextNode())) texts.push(t);
    texts.forEach(applyTextNode);
    if (node.querySelectorAll) node.querySelectorAll('[placeholder]').forEach(applyPlaceholder);
  }

  let observer = null;
  let root = null;

  function connect() {
    if (!observer || !root) return;
    observer.observe(root, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ['placeholder'],
    });
  }

  function onMutations(muts) {
    observer.disconnect();
    for (const m of muts) {
      if (m.type === 'characterData') {
        const n = m.target;
        if (n.nodeType === 3) { origText.set(n, n.nodeValue); applyTextNode(n); }
      } else if (m.type === 'childList') {
        m.addedNodes.forEach(scan);
      } else if (m.type === 'attributes' && m.attributeName === 'placeholder') {
        const el = m.target;
        origPh.set(el, el.getAttribute('placeholder') || '');
        applyPlaceholder(el);
      }
    }
    connect();
  }

  function setLang(l) {
    LANG = (l === 'fr') ? 'fr' : 'en';
    try { localStorage.setItem('bga-lang', LANG); } catch (e) {}
    if (observer) observer.disconnect();
    if (root) scan(root);
    connect();
  }

  function init() {
    root = document.getElementById('root');
    if (!root) { window.addEventListener('DOMContentLoaded', init); return; }
    observer = new MutationObserver(onMutations);
    scan(root);          // translate whatever is already there
    connect();           // and keep up with React
  }

  window.__i18n = {
    setLang: setLang,
    getLang: function () { return LANG; },
    t: function (s) { return LANG === 'fr' ? frenchFor(s) : s; },
  };

  init();
})();
