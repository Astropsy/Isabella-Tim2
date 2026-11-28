import type { SfxId } from '../audio/cartoonSynth';

export interface OnomatopoeiaEvent {
  id: string;
  word: string;
  atMs: number;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  rotate: number;
  bg: string;
  fg: string;
  sfx: SfxId;
  scale?: number;
}

export interface VisualBeat {
  atMs: number;
  primaryImage: string;
  secondaryImage?: string;
  alt: string;
  motionStyle: 'bounce' | 'zoomIn' | 'shake' | 'slideUp' | 'tilt';
}

export interface ClipScene {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  startMs: number;
  durationMs: number;
  backdropImage: string;
  accentColor: string;
  caption: string;
  beats: VisualBeat[];
  onomatopoeia: OnomatopoeiaEvent[];
}

export interface SeriesEpisode {
  id: string;
  number: string;
  title: string;
  runtime: string;
  theme: string;
  hook: string;
  coverImage: string;
  jumpToSceneIndex: number;
  accent: string;
  leadSfx: SfxId;
}

export const CLIP_SCENES: ClipScene[] = [
  {
    id: 'curious-sparks',
    number: '01',
    title: 'Curious Sparks',
    subtitle: 'Remotes, screwdrivers & musical clocks',
    startMs: 0,
    durationMs: 4400,
    backdropImage: '/assets/book/page-05.png',
    accentColor: '#FF5A36',
    caption: 'Isabella unscrewed alarm clocks to find the tiny musicians inside!',
    beats: [
      {
        atMs: 0,
        primaryImage: '/assets/book/page-05.png',
        alt: 'Isabella holding a remote control and screwdriver beside an open alarm clock with tiny musicians',
        motionStyle: 'bounce',
      },
      {
        atMs: 2200,
        primaryImage: '/assets/book/page-07.png',
        secondaryImage: '/assets/book/page-05.png',
        alt: 'Isabella brushing her teeth while hearing Beep Whirr from her closet',
        motionStyle: 'zoomIn',
      },
    ],
    onomatopoeia: [
      {
        id: 'tick-tock',
        word: 'TICK-TOCK!',
        atMs: 300,
        x: 77,
        y: 20,
        rotate: -8,
        bg: '#FFFDF7',
        fg: '#1C1917',
        sfx: 'tickTock',
      },
      {
        id: 'clack-pop',
        word: 'CLACK-POP!',
        atMs: 1450,
        x: 22,
        y: 24,
        rotate: 7,
        bg: '#00D2FF',
        fg: '#1C1917',
        sfx: 'pop',
      },
      {
        id: 'boing-clock',
        word: 'BOING!',
        atMs: 2550,
        x: 76,
        y: 54,
        rotate: 10,
        bg: '#FF5A36',
        fg: '#FFFDF7',
        sfx: 'boing',
        scale: 1.15,
      },
    ],
  },
  {
    id: 'closet-code',
    number: '02',
    title: 'The Closet Code',
    subtitle: 'A secret hatch & a glowing robot',
    startMs: 4400,
    durationMs: 4600,
    backdropImage: '/assets/book/page-09.png',
    accentColor: '#00D2FF',
    caption: '"HELLO, USER ISABELLA. I AM T.I.M. — SENT TO LEARN FROM YOU!"',
    beats: [
      {
        atMs: 0,
        primaryImage: '/assets/book/page-09.png',
        alt: 'Isabella peeking into the secret closet hatch',
        motionStyle: 'tilt',
      },
      {
        atMs: 1450,
        primaryImage: '/assets/book/page-11.png',
        secondaryImage: '/assets/book/page-13.png',
        alt: 'T.I.M. glowing inside the closet between puzzle and board game boxes',
        motionStyle: 'zoomIn',
      },
      {
        atMs: 3000,
        primaryImage: '/assets/book/page-17.png',
        secondaryImage: '/assets/book/page-15.png',
        alt: 'Isabella smiling and talking with T.I.M. inside the closet',
        motionStyle: 'bounce',
      },
    ],
    onomatopoeia: [
      {
        id: 'beep-whirr',
        word: 'BEEP! WHIRRR-CLICK!',
        atMs: 250,
        x: 26,
        y: 22,
        rotate: -6,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'beepWhirrClick',
      },
      {
        id: 'zap-hatch',
        word: 'ZAP!',
        atMs: 1650,
        x: 78,
        y: 24,
        rotate: 9,
        bg: '#00D2FF',
        fg: '#1C1917',
        sfx: 'zap',
      },
      {
        id: 'robo-chirp',
        word: 'CHIRP-DING!',
        atMs: 3150,
        x: 74,
        y: 58,
        rotate: -5,
        bg: '#2EE59D',
        fg: '#1C1917',
        sfx: 'robotHello',
      },
    ],
  },
  {
    id: 'robot-school',
    number: '03',
    title: 'Robot School Chaos',
    subtitle: 'T.I.M. booms Robo-Pedia in math class',
    startMs: 9000,
    durationMs: 4600,
    backdropImage: '/assets/book/page-23.png',
    accentColor: '#FFD23F',
    caption: '"THE ANSWER IS 4! SOURCE: ROBO-PEDIA!" — Mr. Quest jumped!',
    beats: [
      {
        atMs: 0,
        primaryImage: '/assets/book/page-21.png',
        alt: 'Isabella walking to school with T.I.M. peeking out of her backpack',
        motionStyle: 'bounce',
      },
      {
        atMs: 1500,
        primaryImage: '/assets/book/page-25.png',
        secondaryImage: '/assets/book/page-23.png',
        alt: 'T.I.M. shouting 4! ROBO-PEDIA in class as Mr. Quest reacts',
        motionStyle: 'shake',
      },
      {
        atMs: 3050,
        primaryImage: '/assets/book/page-29.png',
        secondaryImage: '/assets/book/page-30.png',
        alt: 'Classmates laughing and pointing at T.I.M. in the backpack',
        motionStyle: 'zoomIn',
      },
    ],
    onomatopoeia: [
      {
        id: 'zip-bag',
        word: 'ZIP-ZOOM!',
        atMs: 250,
        x: 22,
        y: 26,
        rotate: -10,
        bg: '#2EE59D',
        fg: '#1C1917',
        sfx: 'zip',
      },
      {
        id: 'boom-answer',
        word: 'KRA-BOOM!',
        atMs: 1650,
        x: 76,
        y: 20,
        rotate: 8,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'boomSplat',
        scale: 1.18,
      },
      {
        id: 'class-haha',
        word: 'HAHAHA!',
        atMs: 3150,
        x: 25,
        y: 58,
        rotate: -4,
        bg: '#FF5A36',
        fg: '#FFFDF7',
        sfx: 'giggle',
      },
    ],
  },
  {
    id: 'feelings-flavours',
    number: '04',
    title: 'Feelings & Flavours',
    subtitle: 'Ice cream scoops, slides & clumsy puppies',
    startMs: 13600,
    durationMs: 4600,
    backdropImage: '/assets/book/page-39.png',
    accentColor: '#2EE59D',
    caption: 'Some feelings melt if you do not catch them in time — taste them yourself!',
    beats: [
      {
        atMs: 0,
        primaryImage: '/assets/book/page-39.png',
        secondaryImage: '/assets/book/page-41.png',
        alt: 'Isabella and T.I.M. at the ice cream counter with expressive scoops',
        motionStyle: 'bounce',
      },
      {
        atMs: 1550,
        primaryImage: '/assets/book/page-49.png',
        alt: 'Isabella sliding down a playground slide with her arms raised',
        motionStyle: 'slideUp',
      },
      {
        atMs: 3050,
        primaryImage: '/assets/book/page-51.png',
        secondaryImage: '/assets/book/page-43.png',
        alt: 'Isabella laughing while a puppy trips over its own ears',
        motionStyle: 'shake',
      },
    ],
    onomatopoeia: [
      {
        id: 'scoop-pop',
        word: 'SCOOP-POP!',
        atMs: 250,
        x: 25,
        y: 22,
        rotate: -7,
        bg: '#FFFDF7',
        fg: '#1C1917',
        sfx: 'pop',
      },
      {
        id: 'slide-whoosh',
        word: 'WHEEE-WHOOSH!',
        atMs: 1700,
        x: 75,
        y: 22,
        rotate: 6,
        bg: '#00D2FF',
        fg: '#1C1917',
        sfx: 'whoosh',
        scale: 1.1,
      },
      {
        id: 'puppy-bonk',
        word: 'BONK!',
        atMs: 3150,
        x: 76,
        y: 62,
        rotate: 11,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'bonk',
      },
    ],
  },
  {
    id: 'title-slam',
    number: '05',
    title: 'Isabella & T.I.M.',
    subtitle: 'A Trilogy of Smarts and Sparks',
    startMs: 18200,
    durationMs: 4400,
    backdropImage: '/assets/book/page-53.png',
    accentColor: '#1C1917',
    caption: 'New Short Cartoon Series · Question Kindly · Think Bravely!',
    beats: [
      {
        atMs: 0,
        primaryImage: '/assets/book/page-53.png',
        secondaryImage: '/assets/book/page-35.png',
        alt: 'Isabella and T.I.M. sitting together under the oak tree',
        motionStyle: 'zoomIn',
      },
      {
        atMs: 2100,
        primaryImage: '/assets/book/page-17.png',
        secondaryImage: '/assets/book/page-45.png',
        alt: 'Isabella and T.I.M. smiling together',
        motionStyle: 'bounce',
      },
    ],
    onomatopoeia: [
      {
        id: 'title-pow',
        word: 'SPARKS!',
        atMs: 250,
        x: 18,
        y: 22,
        rotate: -12,
        bg: '#00D2FF',
        fg: '#1C1917',
        sfx: 'titleSlam',
        scale: 1.15,
      },
      {
        id: 'title-smarts',
        word: 'SMARTS!',
        atMs: 1150,
        x: 82,
        y: 22,
        rotate: 10,
        bg: '#2EE59D',
        fg: '#1C1917',
        sfx: 'pop',
        scale: 1.12,
      },
      {
        id: 'title-ding',
        word: 'TUNE IN!',
        atMs: 2350,
        x: 80,
        y: 72,
        rotate: -6,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'robotHello',
      },
    ],
  },
];

export const TOTAL_CLIP_MS = CLIP_SCENES.reduce(
  (sum, s) => sum + s.durationMs,
  0
);

export const SERIES_EPISODES: SeriesEpisode[] = [
  {
    id: 'ep-1',
    number: 'Short 01',
    title: 'The Closet Code',
    runtime: '3 min',
    theme: 'Curiosity & Discovery',
    hook: 'A rhythmic Beep-Whirr-Click behind old sweaters reveals a hidden hatch and a sleek blue-eyed robot.',
    coverImage: '/assets/book/page-11.png',
    jumpToSceneIndex: 1,
    accent: '#00D2FF',
    leadSfx: 'beepWhirrClick',
  },
  {
    id: 'ep-2',
    number: 'Short 02',
    title: 'Robot School Begins',
    runtime: '4 min',
    theme: 'Critical Thinking',
    hook: 'Zipped inside a school backpack, T.I.M. trusts bold Robo-Pedia text until Isabella teaches him to question the source.',
    coverImage: '/assets/book/page-21.png',
    jumpToSceneIndex: 2,
    accent: '#FFD23F',
    leadSfx: 'boomSplat',
  },
  {
    id: 'ep-3',
    number: 'Short 03',
    title: 'The Feeling-Sensation Finder',
    runtime: '3.5 min',
    theme: 'Emotions & Wonder',
    hook: 'Can a robot taste happiness like weird lemon ice cream or feel the rush of arms-up playground slides?',
    coverImage: '/assets/book/page-39.png',
    jumpToSceneIndex: 3,
    accent: '#FF5A36',
    leadSfx: 'whoosh',
  },
];
