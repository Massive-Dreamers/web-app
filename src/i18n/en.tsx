// English site text. az.tsx mirrors this file key for key: TypeScript fails the
// build if a key is missing there. Articles are not here, see data/dispatches.ts.

export const en = {
  nav: {
    games: 'Games',
    news: 'Newswire',
    about: 'About',
    aboutUs: 'About Us',
    contact: 'Contact',
    wishlist: 'Wishlist',
    language: 'Language',
  },

  common: {
    sending: 'Sending',
    comingSoon: 'Coming Soon',
    projectX: 'Project XXX',
    read: 'Read',
    emailAddress: 'Email address',
    allDispatches: 'All dispatches',
    dispatchesTitle: 'Dispatches from the studio.',
  },

  signup: {
    success: 'You’re on the list.',
    invalid: 'That email doesn’t look right.',
    error: 'Something went wrong. Please try again.',
  },

  footer: {
    desc: 'An independent game development studio creating atmospheric, story-driven narrative adventures with profound player choice.',
    studio: 'Studio',
    community: 'Community',
    legal: 'Legal',
    support: 'Support',
    privacy: 'Privacy & Terms',
    rights: 'All Rights Reserved.',
  },

  notFound: {
    meta: <>Not found &nbsp;·&nbsp; Error 404</>,
    copy: 'No record of this room in the ledger.',
    back: 'Return to the lobby',
  },

  categories: {
    announcement: 'Announcement',
    devlog: 'Devlog',
    design: 'Design Diary',
    tech: 'Tech',
  },

  home: {
    heroWelcome: ['Welcome', 'to'],
    heroDesc: 'We’re an indie studio from Azerbaijan trying to turn dreams into reality.',
    seeGames: 'See our games',
    aboutStudio: 'About the studio',
    scroll: 'Scroll',
    promoLabel: 'New game announcement',
    dismiss: 'Dismiss',
    slateTitle: 'Three worlds we are making.',
    fullSlate: 'Full slate',
    // Three lines; the middle one is emphasised.
    manifesto: [
      'Games are the most powerful narrative medium',
      'in human history.',
      'Most of them refuse to act like it.',
    ],
    pillars: [
      {
        title: 'Deep narrative',
        body: 'Nuanced dialogue, morally difficult decisions, stories without easy answers.',
      },
      {
        title: 'Handcrafted worlds',
        body: 'Every corridor, room, and document is authored. No procedural filler.',
      },
      {
        title: 'Consequential agency',
        body: 'Choices leave marks. The world remembers what you did and what you refused.',
      },
    ],
    readManifesto: 'Read the manifesto',
    trailerTitle: <>Mind Your Stay &mdash; announcement reveal.</>,
    trailerDesc: 'Atmospheric tension, intricate pixel art, and a haunting original score.',
    watchTrailer: 'Watch the trailer',
    trailerLabel: 'Mind Your Stay trailer',
    closeTrailer: 'Close trailer',
    signupTitle: 'Quiet notes from the studio, in your inbox.',
    signupDesc: 'Devlogs, announcements, playtest invitations. No hype, no schedule.',
    subscribe: 'Subscribe',
    subscribed: 'Subscribed',
  },

  games: {
    title: 'Games we are making.',
    subtitle:
      'Small, dense, handcrafted. One in development, two in planning, all built for players who remember the games they finish.',
    underWraps: <>Project XXX &middot; details under wraps</>,
    explore: 'Explore Mind Your Stay',
    pending: 'Announcement pending',
  },

  about: {
    // Five lines; the second one is emphasised.
    heroLines: [
      'We build worlds',
      'not to be completed,',
      'but to be felt, remembered,',
      'and debated long after',
      'the credits roll.',
    ],
    studioLabel: 'The studio',
    narrative: [
      <>
        Massive Dreamers is an independent studio in Baku, Azerbaijan. We were founded on a
        shared conviction: video games are the most powerful narrative medium in human
        history, and most of them refuse to act like it.
      </>,
      <>
        Instead of vast, shallow sandboxes, we build dense, meaningful, handcrafted worlds.
        Our debut project, <strong>Mind Your Stay</strong>, places the player in a pressure
        cooker of political turmoil, moral ambiguity, and deep character psychology &mdash;
        a hotel that watches back.
      </>,
      <>
        We are small. That is not a limitation of ambition; it is the shape of the ambition.
      </>,
    ],
    pillarsHeading: 'What the studio is for.',
    pillars: [
      {
        title: 'Deep narrative',
        body: 'Nuanced dialogue, morally difficult decisions, stories without easy answers. We write for players who read the room.',
      },
      {
        title: 'Handcrafted worlds',
        body: 'Every corridor, room, and document is authored. We prize dense environmental storytelling over procedurally generated breadth.',
      },
      {
        title: 'Consequential agency',
        body: 'Choices leave marks. Dialogue, management, small hesitations — each generates a branch the world remembers.',
      },
    ],
  },

  contact: {
    hello: 'Say hello.',
    subtitle: 'Press, publishing, playtesting, or a note. We read everything.',
    formTitle: 'Or send a message.',
    formDesc: 'Fill out the form and we’ll get back within a few days.',
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    inquiry: 'Inquiry',
    inquiries: {
      general: 'General',
      press: 'Press & media',
      publishing: 'Publishing & partnerships',
      playtest: 'Playtesting',
      careers: 'Careers',
    },
    message: 'Message',
    messagePlaceholder: 'What’s on your mind?',
    send: 'Send',
    sent: 'Sent',
    success: 'Thank you. We’ll be in touch.',
    // Followed by the studio's email address as a link.
    error: 'Something went wrong. Please email us at',
  },

  news: {
    subtitle: 'Development writing, announcements, and design diaries from Massive Dreamers.',
    filterLabel: 'Filter dispatches',
    filters: {
      all: 'All',
      announcement: 'Announcements',
      devlog: 'Devlogs',
      design: 'Design Diaries',
      tech: 'Tech',
    },
  },

  article: {
    defaultSignoff: 'Cheers,',
    wishlistCta: 'Wishlist Mind Your Stay on Steam',
    // Shown on the Azerbaijani site above an article that has no translation yet.
    untranslated: '',
  },

  links: {
    meta: <>Coming 2027 &nbsp;·&nbsp; PC</>,
    copy: 'A noir narrative RPG inside Hotel Safe Haven, during an escalating revolution.',
    aboutGame: 'About the game',
    followLabel: 'Follow',
    followTitle: 'Follow the studio',
    studio: 'Studio',
    website: 'Website',
    allGames: 'All games',
    allGamesDetail: 'The studio slate',
    newsDetail: 'Notes from development',
    email: 'Email',
    footer: 'An independent studio from Baku.',
  },

  steamCard: {
    title: (
      <>
        Mind Your Stay <span>on Steam</span>
      </>
    ),
    copy: 'Safe Haven is a hotel caught in the middle of a war, and you are its receptionist. Accept guests, assign them rooms, uncover their secrets, and keep them safe.',
    status: 'Coming soon',
    button: 'Wishlist on Steam',
  },

  game: {
    heroSubtitle:
      'An indie point & click game inspired heavily by the game mechanics and storytelling of Papers, Please and Disco Elysium.',
    addToWishlist: 'Add to Wishlist',
    watchTrailer: 'Watch Trailer',

    storyTitle: (
      <>
        Can revenge
        <br />
        wait for <span className="highlight-orange">five hundred</span>
        <br />
        years?
      </>
    ),
    storyBody: [
      'In this game, you will witness a revolution by locals aiming to drive conquerors out of their land. But why did they wait five hundred years to start the revolution? Did they plan this through generations, or was it merely a reaction to the growing violence by the conquerors?',
      'Take part in the story, listen to both sides, and try to uncover the truth behind all of this.',
    ],

    worldTitle: (
      <>
        What is the game <span className="highlight-orange">about</span>
      </>
    ),
    worldBody: [
      'Talk to the guests of Safe Haven - a hotel located right next to a growing revolution.',
      'Choose your path through the story, manage the hotel, and experience a world full of history, politics and drama.',
    ],
    worldCards: [
      {
        category: 'Traversal',
        title: 'Choose Your Own Path',
        desc: 'Your decisions matter, so choose your own path through the story with branching dialogue options.',
      },
      {
        category: 'Simulation',
        title: 'Manage the Hotel',
        desc: 'Manage this hotel in the middle of a raging revolution. Allocate guests, earn money and upgrade rooms.',
      },
      {
        category: 'Narrative',
        title: 'Experience the Rich World',
        desc: 'Talk to your guests, learn their stories and experience this rich world full of drama, politics and war.',
      },
    ],

    castTitle: 'The Cast of Safe Haven',
    // Same order as the characters in components/Characters.tsx.
    cast: [
      {
        role: 'Professional Companion',
        desc: 'Sara Walker is a “professional companion”. A lost soul, amidst the vast ocean of strangers.',
      },
      {
        role: 'Previous Receptionist',
        desc: 'The previous receptionist of Safe Haven who has gone missing. Might his disappearance be related to a deeper narrative? Only time will tell.',
      },
      {
        role: 'Benefactor',
        desc: 'This guy knows people. And he seems to be quite the benefactor. But is there anything more to his facade…',
      },
    ],

    trailer: {
      play: 'Play Trailer',
      playKey: 'Play (k)',
      pauseKey: 'Pause (k)',
      playShort: 'Play',
      pauseShort: 'Pause',
      mute: 'Mute',
      unmute: 'Unmute',
      fullscreen: 'Fullscreen',
      exitFullscreen: 'Exit Fullscreen',
      miniTitle: 'MIND YOUR STAY — OFFICIAL TRAILER',
      expand: 'Expand to Full View',
      close: 'Close',
    },

    releaseTag: 'Coming to PC',
    wishlistNow: 'Wishlist Now',
    getNotified: 'Get Notified',
    notifyTitle: 'Be the First to Know',
    notifyDesc: (
      <>
        Subscribe with your email to receive an instant update when{' '}
        <strong>Mind Your Stay</strong> officially launches.
      </>
    ),
    emailPlaceholder: 'Enter your email',
    notifySending: 'Sending...',
    notifyMe: 'Notify Me',
    notifySuccessTitle: 'You’re on the list!',
    notifySuccessDesc:
      'You’ll be the first to know the moment Safe Haven opens its doors in 2027.',

    ctaBgAlt: 'City Buildings',
    ctaText: 'Join the list and become part of this world.',
    ctaButton: 'Stay Up-to-Date',
  },
};

export type Dictionary = typeof en;
