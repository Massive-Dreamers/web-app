import roomsImg from '../assets/rooms.png';
import architectureImg from '../assets/architecture.png';
import lobbyImg from '../assets/lobby.png';
import { AZ_MONTHS, type Lang } from '../i18n/lang';

export type NewsCategory = 'announcement' | 'devlog' | 'design' | 'tech';
export type NewsCategoryLabel = 'Announcement' | 'Devlog' | 'Design Diary' | 'Tech';

// One piece of an article body, rendered in order on the article page.
export type DispatchBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'list'; items: string[] }
  | { type: 'button'; label: string; to: string };

export interface Dispatch {
  id: string;
  title: string;
  category: NewsCategoryLabel;
  categoryKey: NewsCategory;
  // When the article went live, as ISO 8601 with the studio's offset (Baku, +04:00).
  publishedAt: string;
  readTime: string;
  excerpt: string;
  image: string;
  featured?: boolean;
  href: string;
  author?: string;
  // Closing word above the author's name. Defaults to "Cheers,".
  signoff?: string;
  // Link-preview image for social sites: a 1200x630 file under public/og/.
  ogImage?: string;
  body: DispatchBlock[];
  // Azerbaijani version, shown under /az/news/<id>. Until it is added, the
  // Azerbaijani site shows the English article.
  az?: DispatchTranslation;
}

// The parts of an article that change with the language. `readTime`, `author`
// and `signoff` fall back to the English ones when left out.
export interface DispatchTranslation {
  title: string;
  excerpt: string;
  body: DispatchBlock[];
  readTime?: string;
  author?: string;
  signoff?: string;
}

// An article ready to render in one language. `contentLang` is the language the
// text is actually in: 'en' on the Azerbaijani site when there is no translation.
export type LocalizedDispatch = Dispatch & { contentLang: Lang };

export function localizeDispatch(d: Dispatch, lang: Lang): LocalizedDispatch {
  if (lang === 'en') return { ...d, contentLang: 'en' };

  return {
    ...d,
    ...d.az,
    // "3 min" -> "3 dəq", so the English read time needs no retyping.
    readTime: (d.az?.readTime ?? d.readTime).replace(/\bmin\b/, 'dəq'),
    contentLang: d.az ? 'az' : 'en',
  };
}

export const dispatches: Dispatch[] = [
  {
    id: 'making-games-in-the-age-of-ai',
    title: 'Making games in the age of AI: an indie dev’s take',
    category: 'Devlog',
    categoryKey: 'devlog',
    publishedAt: '2026-12-14T10:15:00+04:00',
    readTime: '3 min',
    excerpt:
      'Better AI tools mean more games, made cheaper and faster. Four principles that still matter, whatever tool you’re using, from someone who’s been trying to make games for six years.',
    image: lobbyImg,
    href: '/news/making-games-in-the-age-of-ai',
    author: 'Turkhan from the Massive Dreamers team!',
    signoff: 'Best,',
    ogImage: '/og/mind-your-stay.jpg',
    body: [
      {
        type: 'p',
        text: 'As an indie developer, I think it’s time to address the impact of AI on game development from my own perspective.',
      },
      {
        type: 'p',
        text: 'The basics are simple: better AI tools lead to more and more games being developed cheaper and faster. I want to be optimistic, and say that it’s not all bad, considering AI tools make it possible for almost everyone to realize their dreams, and tell their stories through the medium of games. So, this post will include the thoughts of someone who’s been trying to make games for six years. I’m talking about myself, if it weren’t obvious.',
      },
      {
        type: 'p',
        text: 'Opinions of the masses are largely similar: “AI is bad.” This is even more apparent if you look at the recent reviews of Big Walk - a wonderful game made by humans. But the developers admitted to using coding agents for minor bugfixes and the community went wild.',
      },
      {
        type: 'p',
        text: 'So, I’m not going to preach to anyone saying “don’t use this, or use only that.” I don’t care what tool you are using as long as you follow the principles I’m about to list below.',
      },
      { type: 'h2', text: '1. Make games that you enjoy playing' },
      {
        type: 'p',
        text: 'I consider this point non-negotiable. If you love playing story-based games, I’m not going to play your “co-opmultiplayermilliondollaridea” game. You’re simply not aware of what the players of this genre want.',
      },
      { type: 'h2', text: '2. Ability to code is not everything' },
      {
        type: 'p',
        text: 'Making a game isn’t simply writing code. For me, gamedev consists of two major parts: making it and selling it. And believe me, making it is the easy part, especially now that there are thousands and thousands more competitors. So, research the market, find out what people want and whether you’re interested in making it.',
      },
      {
        type: 'p',
        text: 'Why are some games loved while others are sent to the pits of the Steam algorithm? You might as well do all this with AI (as I said, I don’t care), but it must be done. This will give you a basic understanding of who your audience is, and what they want to see.',
      },
      { type: 'h2', text: '3. Playtest, playtest, playtest' },
      {
        type: 'p',
        text: 'So, there is your prototype, or demo or whatever. Looks nice. “It’s my dream game,” you say. As soon as someone else tries it, well, I’m really sorry but, it’s shit. Literally. If you’re your only playtester, you’ll make a game that satisfies you, and you only.',
      },
      {
        type: 'p',
        text: 'That’s why you need to find a focus group. Regularly have them play your game and give you feedback. Make, test, fix, make, test, fix… you get the idea.',
      },
      { type: 'h2', text: '4. Build your community' },
      {
        type: 'p',
        text: 'For me, this is the hardest part. You need to find the people that will actively want something from you. They must believe in what you’re doing. They must root for you. And if they see consistent updates, they will be there for you when you launch. Gamedev is about building a community, because without one, you’re only one of the thousands of developers.',
      },
      { type: 'h2', text: 'What happens next?' },
      {
        type: 'p',
        text: 'Being an indie dev, and also making money off of it, were very difficult until now. And with AI, it’s become even more difficult. Game releases each month increase exponentially. The market becomes oversaturated. I’m curious as to what will happen, too. I just wanted to share my thoughts about the matter.',
      },
      {
        type: 'p',
        text: 'Finally, our team has been working on a narrative point&click game called Mind Your Stay. We started before AI was a thing, and we’re still going. Real people are working on this game, writing its story and dialogue, drawing its assets, composing its music etc. We want to give players an experience, and I think this is the only way to deliver it.',
      },
      {
        type: 'p',
        text: 'So, you can follow Massive Dreamers on social media if this sounds interesting to you.',
      },
      { type: 'button', label: 'Follow Massive Dreamers', to: '/links' },
      { type: 'p', text: 'Thanks for your time, and happy gaming.' },
    ],
  },
  {
    id: 'code-architecture-of-mind-your-stay',
    title: 'How I built the code architecture of Mind Your Stay',
    category: 'Tech',
    categoryKey: 'tech',
    publishedAt: '2026-11-15T16:12:00+04:00',
    readTime: '3 min',
    excerpt:
      'Skills, dialogue, days, saves, rooms, inventory: how Mind Your Stay keeps its systems apart as modules, and how they talk to each other in Unity.',
    image: architectureImg,
    href: '/news/code-architecture-of-mind-your-stay',
    author: 'Turkhan from the Massive Dreamers team!',
    signoff: 'Best,',
    ogImage: '/og/code-architecture.jpg',
    body: [
      { type: 'p', text: 'Hi, everyone! The developer of Mind Your Stay here.' },
      {
        type: 'p',
        text: 'I’d like to talk about the technical side of making our game. And in doing so, I’ll try to appeal to everyone, and make this an interesting read for major code nerds and those who are new to coding.',
      },
      { type: 'p', text: 'Let’s get going.' },
      {
        type: 'p',
        text: 'So...you can’t just start coding a narrative point&click puzzle game and hope that everything will work. You need a system that is easy to modify, change, add to or subtract from. And if my experience from working in development has taught me one thing, it would be the importance of “microservice”, AKA Modular Systems.',
      },
      { type: 'p', text: 'Let me explain this with examples from our game.' },
      { type: 'p', text: 'Mind Your Stay has:' },
      {
        type: 'list',
        items: [
          'Skills system',
          'Dialogue system',
          'Day system (the game plays on a daily basis, like Papers, Please)',
          'Save system',
          'Room system (you’re managing a hotel full of rooms)',
          'Inventory system etc.',
        ],
      },
      {
        type: 'p',
        text: 'As you can see, these are completely unrelated systems, therefore, writing all their code in a single place would be, to put it mildly, chaotic.',
      },
      {
        type: 'p',
        text: 'That’s why, at the start, I had to think about the different systems and how to separate them. Only then did I start coding. (You should also bear in mind that AI tools won’t give you these systems up front. They’ll just write code that works without thinking about how to modulate them).',
      },
      {
        type: 'p',
        text: 'This way, I have systems that do only their own thing, and then communicate with other systems when necessary. For example: the ‘Skill system’ asks the ‘Inventory system’, “Hey, can we put +1 on this skill? We need a magical orb for it.” And the ‘Inventory system’ goes, “Nah, no magical orbs here.” So, the said skill does not get the +1.',
      },
      {
        type: 'p',
        text: 'And to locate these modules, and connect them, I use a Service Locator and a GameStateManager. Service Locator, well, locates the services - modules - , and GameStateManager controls them based on the state of the game.',
      },
      {
        type: 'image',
        src: architectureImg,
        alt: 'Diagram of the Mind Your Stay architecture: scenes, game orchestration, feature modules, service locator and event channels, and the data layer',
        caption: 'The architecture of Mind Your Stay: feature modules, and the shared layer that connects them.',
      },
      {
        type: 'p',
        text: 'In Unity - that’s what I am using for Mind Your Stay - I use Event System for connecting different modules, and Injection system for connections within a single module. This approach may create loose / tight couples. Basically a module can work without any other modules (loose), or be completely dependent on them (tight). But so far everything is working just fine.',
      },
      {
        type: 'p',
        text: 'I’d like to finish by saying that the modular approach will enable you to code an entire indie game. The bigger the game, the more modules you’ll have to deal with.',
      },
      {
        type: 'p',
        text: 'In my next entries, I’ll talk about how we use Articy Draft (a fantastic dialogue writing tool) and Unity to bring our writer’s words to life. But that’s it from me now.',
      },
      {
        type: 'p',
        text: 'We’ll be more than pleased to take all of these ideas into consideration.',
      },
      { type: 'button', label: 'We are open for feedbacks', to: '/contact' },
      {
        type: 'p',
        text: 'And, one last thing…you can wishlist Mind Your Stay right now, and follow the page for more updates.',
      },
    ],
  },
  {
    id: 'regular-npc-in-a-disco-like',
    title: 'What if you were a regular NPC in a Disco-like?',
    category: 'Announcement',
    categoryKey: 'announcement',
    publishedAt: '2026-11-01T18:50:00+04:00',
    readTime: '3 min',
    excerpt:
      'In Mind Your Stay, the player IS the NPC: a receptionist with no memories and no character traits, deciding who gets to spend the night at Safe Haven.',
    image: roomsImg,
    featured: true,
    href: '/news/regular-npc-in-a-disco-like',
    author: 'Niyazi from Massive Dreamers team',
    ogImage: '/og/mind-your-stay.jpg',
    body: [
      {
        type: 'p',
        text: 'Do you remember how Disco Elysium had players talking to all kinds of NPCs with different backgrounds and characters? In the game we’re making, the player IS the NPC, but without any memories and character traits.',
      },
      {
        type: 'p',
        text: 'I love playing Disco Elysium, and I also know that in this industry, making something you love is the first key to success. That’s why me and my teammates wanted to bring our own perspective to this fantastic RPG.',
      },
      {
        type: 'p',
        text: 'With our total budget of 7 EUR a month (we pay the single-user Articy Draft subscription with it), an isometric 3D game with free movement is out of the question.',
      },
      {
        type: 'image',
        src: roomsImg,
        alt: 'Hand-drawn isometric prototype of the Safe Haven hotel rooms',
        caption: 'Prototype: the Safe Haven hotel, hand drawn in an isometric 2D style.',
      },
      {
        type: 'p',
        text: 'That’s why we decided to get the isometric look in 2D (our artist still hates me for this decision). Everything in the game will be hand drawn, including the light, shadows and animations of characters.',
      },
      { type: 'h2', text: 'TL;DR' },
      {
        type: 'p',
        text: 'Mind Your Stay is a hotel management Disco-like where you play as the receptionist of this hotel called Safe Haven. You can’t move, can’t travel around the map for quests. You just sit there, and do your job. Kind of like Papers, Please.',
      },
      { type: 'h2', text: 'More about the game' },
      {
        type: 'p',
        text: 'You’re stationed in the reception desk, and the characters will approach you for rooms. The game introduces all kinds of interesting characters with different motivations, stories and goals.',
      },
      {
        type: 'p',
        text: 'As the receptionist, you decide who gets to spend the night in the hotel. As the player, you meet with these characters, learn their goals, and decide if you want to help them or not.',
      },
      {
        type: 'p',
        text: 'Oh…and of course, you also have skills that help you during the dialogues. There are three main skills: I won’t give you their names yet, but they help the player a) Lie, b) Know the world or c) See through the disguise of the guests. Based on the skill’s level, they will interact with you during dialogue to help you get out of problematic situations.',
      },
      { type: 'h2', text: 'Let’s talk' },
      {
        type: 'p',
        text: 'I’d like everyone to treat this post as a dialogue platform between us. Tell us:',
      },
      {
        type: 'list',
        items: [
          'Why you loved Disco Elysium;',
          'What new mechanics, or types of characters you’d love to see in such a game.',
        ],
      },
      {
        type: 'p',
        text: 'We’ll be more than pleased to take all of these ideas into consideration.',
      },
      { type: 'button', label: 'We are open for feedbacks', to: '/contact' },
      {
        type: 'p',
        text: 'And, one last thing…you can wishlist Mind Your Stay right now, and follow the page for more updates.',
      },
    ],
  },
];

// "1 November 2026" / "1 noyabr 2026" — shown in the reader's own time zone.
export function formatDispatchDate(iso: string, lang: Lang = 'en'): string {
  const date = new Date(iso);

  if (lang === 'az') {
    return `${date.getDate()} ${AZ_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  }

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// "18:50" — shown in the reader's own time zone.
export function formatDispatchTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
