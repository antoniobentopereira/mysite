// Destinations: one settings block per Portal letter.
// Adding a portal = adding a block here (plus its letter markup in index.html).

// Art files live next to this module (relative paths, so the site works under a subpath)
const art = (path) => new URL(path, import.meta.url).href;

export const DESTINATIONS = {
  norte: {
    // Portal letter: position in the title (0 = first A of ANTONIO, 1 = first N)
    letterIndex: 1,
    // The word spelled out during the Reveal
    word: 'NORTE',
    // Read by screen readers as the Reveal's name
    title: 'Norte: a VC map',
    // Burst / background colour, plus the accent colours used by the word and card
    color: '#4a2700',
    accent: '#f2c200',
    shade: '#a87400',
    // Tokens, in title-letter order (T O N I O B E N T O, then one spare).
    // kind: 'sticker' (flat SVG card) or 'model' (3D, built in code).
    // src: one file per Token (swap a file to change it): the sticker's SVG, or the
    // 3D Token's code (a module exporting createToken, see tokens/norte/compass.js).
    // A 'model' Token whose code isn't written yet points at a stand-in sticker.
    tokens: [
      { name: 'folded map', kind: 'sticker', src: art('tokens/norte/folded-map.svg') },
      { name: 'compass', kind: 'model', src: art('tokens/norte/compass.js') },
      { name: 'star mascot', kind: 'model', src: art('tokens/norte/star-mascot.js') },
      { name: 'rising arrow', kind: 'sticker', src: art('tokens/norte/rising-arrow.svg') },
      { name: 'coin stack', kind: 'model', src: art('tokens/norte/coin-stack.js') },
      { name: 'rocket', kind: 'model', src: art('tokens/norte/rocket.js') },
      { name: 'São Paulo flag', kind: 'sticker', src: art('tokens/norte/sao-paulo-flag.svg') },
      { name: 'term sheet', kind: 'sticker', src: art('tokens/norte/term-sheet.svg') },
      { name: 'lightbulb', kind: 'sticker', src: art('tokens/norte/lightbulb.svg') },
      { name: 'unicorn', kind: 'sticker', src: art('tokens/norte/unicorn.svg') },
      { name: 'founders graph', kind: 'sticker', src: art('tokens/norte/founders-graph.svg') },
    ],
    // Hero: a solid 3D N built in code whose last stroke grows into the rising
    // arrow (loaded with the 3D libraries). It is drawn in the accent colour.
    hero: { src: art('heroes/norte-3d.js') },
    // Card shown over the Reveal
    card: {
      kicker: 'Portal · N',
      title: 'Norte: a VC map',
      summary: 'Norte means north. This map shows where it points: the startups it backs, and what they have in common.',
    },
    // Enter control: the arcade lever (lever.js), the only way in.
    enter: { kind: 'lever', label: 'Enter Norte: a VC map' },
    // Destination link: relative, no leading slash
    url: 'vc-map/',
  },
  about: {
    letterIndex: 0, // the first A of ANTONIO
    word: 'ABOUT',
    color: '#14803c', // green burst
    accent: '#f08a1c', // orange book
    shade: '#3b3b14', // dark ink
    // The book's layout (the choices are listed in book.js, LOOK_OPTIONS):
    // hi: where the stat block sits; photos: how each page's two prints are laid;
    // facts: a numbered list or handwritten notes; tilt: how much the photos lean
    // (1 = normal, 0 = straight); paper: plain, lined or dotted
    look: { hi: 'stats-left', photos: 'stagger', facts: 'notes', tilt: 1, paper: 'lined' },
    // Read by screen readers as the Reveal's name
    title: 'About Antonio',
    // Tokens in title-letter order (N T O N I O B E N T O). A 3D Token ('model')
    // whose code isn't written yet shows a stand-in sticker of the same object.
    // A Token with a song plays it while it is held (music.js; downloaded at the first grab).
    tokens: [
      { name: 'basketball', kind: 'model', src: art('tokens/about/basketball.js') },
      { name: 'tennis ball', kind: 'model', src: art('tokens/about/tennis-ball.js') },
      { name: 'speargun + fish', kind: 'sticker', src: art('tokens/about/speargun.svg') },
      { name: 'beer', kind: 'model', src: art('tokens/about/beer.js') },
      { name: 'Djavan vinyl', kind: 'model', src: art('tokens/about/djavan-vinyl.js'), song: { id: 'djavan', src: art('tokens/about/djavan.mp3') } },
      // The official crest (flamengo.svg) wrapped in the sticker look
      { name: 'Flamengo crest', kind: 'sticker', src: art('tokens/about/flamengo-crest.svg') },
      { name: 'laptop', kind: 'sticker', src: art('tokens/about/laptop.svg') },
      { name: 'portal swirl', kind: 'sticker', src: art('tokens/about/portal-swirl.svg') },
      { name: 'Hermeto bobblehead', kind: 'model', src: art('tokens/about/hermeto-bobblehead.js'), song: { id: 'hermeto', src: art('tokens/about/hermeto.mp3') } },
      { name: 'hang glider', kind: 'sticker', src: art('tokens/about/hang-glider.svg') },
      { name: 'bento box', kind: 'model', src: art('tokens/about/bento-box.js') },
    ],
    // Hero: the 3D book. It lands in the spread slot
    // and, unlike Norte's, does not spin there.
    hero: { src: art('heroes/about-book.js'), spin: false },
    // The book's pages (in place of a card): three spreads, built by book.js.
    // Text from .scratch/about-reveal/content.md.
    spread: {
      hi: {
        name: 'Antonio Bento de Rabello Pereira',
        born: '2000-01-20', // the page works out the age
        height: '1.95 m',
        weight: '99 kg',
        livesIn: 'São Conrado, Rio de Janeiro, RJ',
        hello: "Hi, I'm Antonio.",
        paragraph: "I'm endlessly curious and hungry to experience great things, whether it's a live solo, a perfect plate of fish, or a place I haven't been yet. The moments that make me feel completely present are usually rare, like the three-pointer that goes in, a small miracle for a big man. I spend my time looking for more of those, and for ways to make them common instead of rare.",
      },
      // Four photos, two per page, taped in (WebP, about 40–60 KB each). They load
      // when the Reveal opens. Captions are optional: blank shows nothing.
      photos: [
        { src: art('tokens/about/photo-1.webp'), alt: 'Antonio taking a sunny selfie on a buggy ride, with friends squeezed in behind him.', caption: 'Buggy ride with some friends.' },
        { src: art('tokens/about/photo-2.webp'), alt: 'A kitesurfer riding choppy green sea under a huge blue sky.', caption: "I'm still learning that." },
        { src: art('tokens/about/photo-3.webp'), alt: 'Spearfishing day: the catch, the sea off Rio, Antonio in a red wetsuit holding a fish, and a speargun on the boat.', caption: 'Hunting my lunch.' },
        { src: art('tokens/about/photo-4.webp'), alt: 'A Brazilian flag on a bamboo pole on an empty white-sand beach under a deep blue sky.', caption: 'The most beautiful place on earth, São Conrado.' },
      ],
      // Five cool facts. A fact can link one of its words: { text, link: { word, href } }
      // (opens in a new tab).
      facts: [
        'When I was 12 I won some tennis federation tournaments in Rio, but now my backhand is nonexistent.',
        'I got my logic-driven thinking from my sudoku sessions with my father at age 5.',
        {
          text: 'One of my proudest works is my MPB playlist "A Nata do Nato" on Spotify. I want to start a cult around it.',
          link: { word: 'Spotify', href: 'https://open.spotify.com/playlist/4fR910m1L2gzxhmt4of5h8' },
        },
        "Never saw Flamengo lose at Maracanã when wearing my lucky shirt. Unfortunately I couldn't find it in time when getting ready to go to the Libertadores 2026 semifinal :(",
        "I'm a bit afraid of getting near the edge of high places. I keep thinking my centre of gravity is much higher than average, and railings are not designed for tall people like me.",
      ],
    },
    // Enter control: the bookmark ribbon. It opens the URL in a new tab and the
    // Reveal stays open.
    enter: { kind: 'ribbon', newTab: true, label: "Antonio's LinkedIn (opens in a new tab)" },
    url: 'https://www.linkedin.com/in/antonio-bento-pereira/',
  },
  case: {
    letterIndex: 2, // the T of ANTONIO
    // Styled after the job-application page where the case came from (lime, black,
    // heavy headings), with none of that platform's branding
    color: '#f4f54b', // lime burst and background
    accent: '#0b0b0b', // black Hero
    shade: '#0b0b0b',
    title: 'The Case: Bash',
    // No spelled-out word: the Hero is the word. The heading is also real text
    // (visually hidden in the 3D Reveal, shown in the simple version).
    heading: 'The case.',
    // Tokens in title-letter order (A N O N I O B E N T O). The robot and cake
    // slots still hold stand-in stickers until their own ticket.
    tokens: [
      { name: 'neon "bash" sign', kind: 'sticker', src: art('tokens/case/neon-sign.svg') },
      { name: 'agent robot', kind: 'model', src: art('tokens/about/laptop.svg') },
      { name: 'voice note', kind: 'sticker', src: art('tokens/case/voice-note.svg') },
      { name: 'disco ball', kind: 'model', src: art('tokens/case/disco-ball.js') },
      { name: 'event ticket', kind: 'model', src: art('tokens/case/ticket.js') },
      { name: 'wedding cake', kind: 'model', src: art('tokens/norte/unicorn.svg') },
      { name: 'venue floor plan', kind: 'sticker', src: art('tokens/case/floor-plan.svg') },
      { name: 'Guardian headset', kind: 'sticker', src: art('tokens/case/headset.svg') },
      { name: 'wallet with padlock', kind: 'sticker', src: art('tokens/case/wallet.svg') },
      { name: 'Sugarloaf', kind: 'sticker', src: art('tokens/case/sugarloaf.svg') },
      { name: 'tennis trophy', kind: 'sticker', src: art('tokens/case/trophy.svg') },
    ],
    // Hero: "The case." in black 3D letters. The T flies in, the rest types in;
    // landed, it sways gently (no spin) and Tokens bump into it.
    hero: { src: art('heroes/case-heading.js'), spin: false },
    // The black "YOUR MOVE" card
    card: {
      kicker: 'Your move',
      title: 'Bash, 2035.',
      summary: 'Invent a company for 2035. Mine is where AI agents and people build real events. A person answers for every one.',
    },
    // Enter control: the application's progress bar. Ticking the Case step opens Bash (same tab).
    enter: {
      kind: 'progress',
      steps: ['Questions', 'Case', 'Interview 1', 'Interview 2', 'Results'],
      current: 1, // the Case step (Questions is already ticked; the rest are inert)
      label: 'Case: enter Bash', // includes the visible "Case"
      hint: 'tick the case →',
      opening: 'Opening Bash…',
    },
    url: 'bash/',
    // A big link at the bottom of the card to my YouTube video about the case (new tab)
    video: {
      href: 'https://youtu.be/b-p-B6L-StU',
      title: 'Watch me explain the case',
      note: 'YouTube · opens in a new tab',
    },
  },
};

export const destinationFor = (name) => (Object.hasOwn(DESTINATIONS, name) ? DESTINATIONS[name] : null);
