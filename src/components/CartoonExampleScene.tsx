import React from 'react';
import { motion, useTransform, type MotionValue } from 'motion/react';
import type { SfxId } from '../audio/cartoonSynth';
import {
  StandingIsabellaPuppet,
  TimPuppet,
  WalkingIsabellaPuppet,
} from './BookPuppets';
import { useLanguage } from '../i18n/LanguageContext';

export interface ExampleBeat {
  id: string;
  number: string;
  title: string;
  startMs: number;
  durationMs: number;
  caption: string;
  speaker?: {
    name: 'Isabella' | 'T.I.M.' | 'Narrator';
    color: string;
  };
  onomatopoeia: {
    id: string;
    word: string;
    atMs: number;
    x: number;
    y: number;
    rotate: number;
    bg: string;
    fg: string;
    sfx: SfxId;
    scale?: number;
  }[];
}

export const EXAMPLE_BEATS: ExampleBeat[] = [
  {
    id: 'ex-closet-sound',
    number: '01',
    title: 'The Closet Sound',
    startMs: 0,
    durationMs: 4200,
    speaker: { name: 'Narrator', color: '#FFD23F' },
    caption:
      'Isabella crept across her bedroom when a mysterious sound pulsed from inside the closet...',
    onomatopoeia: [
      {
        id: 'ex-whirr',
        word: 'WHIRRR-CLICK!',
        atMs: 1100,
        x: 72,
        y: 26,
        rotate: 7,
        bg: '#00D2FF',
        fg: '#1C1917',
        sfx: 'beepWhirrClick',
      },
      {
        id: 'ex-huh',
        word: 'HUH?!',
        atMs: 2500,
        x: 24,
        y: 22,
        rotate: -8,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'pop',
      },
    ],
  },
  {
    id: 'ex-hatch-opens',
    number: '02',
    title: 'Out Steps T.I.M.',
    startMs: 4200,
    durationMs: 4400,
    speaker: { name: 'Isabella', color: '#FF5A36' },
    caption:
      'The secret hatch slid open! Out stepped a glowing green robot. "Wait... Tim?" Isabella gasped.',
    onomatopoeia: [
      {
        id: 'ex-creak-zap',
        word: 'CREAK-ZAP!',
        atMs: 250,
        x: 74,
        y: 24,
        rotate: -6,
        bg: '#2EE59D',
        fg: '#1C1917',
        sfx: 'zap',
      },
      {
        id: 'ex-tim-q',
        word: 'BEEP-CHIRP!',
        atMs: 2200,
        x: 76,
        y: 18,
        rotate: 8,
        bg: '#00D2FF',
        fg: '#1C1917',
        sfx: 'robotHello',
      },
    ],
  },
  {
    id: 'ex-hello-tim',
    number: '03',
    title: 'Smarts Meet Sparks',
    startMs: 8600,
    durationMs: 4400,
    speaker: { name: 'T.I.M.', color: '#00D2FF' },
    caption:
      '"HELLO, USER ISABELLA!" T.I.M. chirped, waving. "I\'ve been sent to learn from your thinking!"',
    onomatopoeia: [
      {
        id: 'ex-hello-sfx',
        word: 'AFFIRMATIVE!',
        atMs: 350,
        x: 74,
        y: 20,
        rotate: 6,
        bg: '#2EE59D',
        fg: '#1C1917',
        sfx: 'robotHello',
      },
      {
        id: 'ex-giggle',
        word: 'HAHAHA!',
        atMs: 2300,
        x: 24,
        y: 20,
        rotate: -7,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'giggle',
      },
    ],
  },
  {
    id: 'ex-park-walk',
    number: '04',
    title: 'Park Adventure',
    startMs: 13000,
    durationMs: 5000,
    speaker: { name: 'Narrator', color: '#2EE59D' },
    caption:
      'Together they marched out into the sunlit park—ready to turn every question into an adventure!',
    onomatopoeia: [
      {
        id: 'ex-whoosh',
        word: 'WHEEE-WHOOSH!',
        atMs: 200,
        x: 20,
        y: 22,
        rotate: -6,
        bg: '#00D2FF',
        fg: '#1C1917',
        sfx: 'whoosh',
      },
      {
        id: 'ex-sparks',
        word: 'SMARTS & SPARKS!',
        atMs: 3200,
        x: 74,
        y: 22,
        rotate: 5,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'titleSlam',
        scale: 1.08,
      },
    ],
  },
];

export const TOTAL_EXAMPLE_MS = EXAMPLE_BEATS.reduce(
  (sum, b) => sum + b.durationMs,
  0
);

export interface ExampleCueState {
  beatId: string;
  isaWalkAction: 'walk' | 'idle';
  showQBubble: boolean;
  showSoundRings: boolean;
  timBedroomAction: 'walk' | 'wave';
  isaStandAction: 'wave' | 'talk';
  showTimBubble: boolean;
  arrivedAtPark: boolean;
  isPark: boolean;
}

export function getExampleCueState(elapsedMs: number): ExampleCueState {
  if (elapsedMs < 4200) {
    return {
      beatId: 'ex-closet-sound',
      isaWalkAction: elapsedMs < 2450 ? 'walk' : 'idle',
      showQBubble: elapsedMs >= 2350,
      showSoundRings: elapsedMs >= 900,
      timBedroomAction: 'walk',
      isaStandAction: 'wave',
      showTimBubble: false,
      arrivedAtPark: false,
      isPark: false,
    };
  }
  if (elapsedMs < 8600) {
    const local = elapsedMs - 4200;
    return {
      beatId: 'ex-hatch-opens',
      isaWalkAction: 'idle',
      showQBubble: false,
      showSoundRings: false,
      timBedroomAction: local < 3100 ? 'walk' : 'wave',
      isaStandAction: 'wave',
      showTimBubble: local >= 2600,
      arrivedAtPark: false,
      isPark: false,
    };
  }
  if (elapsedMs < 13000) {
    return {
      beatId: 'ex-hello-tim',
      isaWalkAction: 'idle',
      showQBubble: false,
      showSoundRings: false,
      timBedroomAction: 'wave',
      isaStandAction: 'talk',
      showTimBubble: false,
      arrivedAtPark: false,
      isPark: false,
    };
  }
  const localPark = elapsedMs - 13000;
  return {
    beatId: 'ex-park-walk',
    isaWalkAction: 'walk',
    showQBubble: false,
    showSoundRings: false,
    timBedroomAction: 'wave',
    isaStandAction: 'talk',
    showTimBubble: false,
    arrivedAtPark: localPark >= 3200,
    isPark: true,
  };
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

const RING_ANIMATE = { scale: [0.55, 1.55], opacity: [0.85, 0] };
const RING_TX = { repeat: Infinity, duration: 0.78 };
const GLOW_ANIMATE = { opacity: [0.45, 0.9, 0.45], scale: [0.95, 1.08, 0.95] };
const GLOW_TX = { repeat: Infinity, duration: 0.9 };
const SUN_ANIMATE = { scale: [0.95, 1.1, 0.95], opacity: [0.22, 0.45, 0.22] };
const SUN_TX = { repeat: Infinity, duration: 1.8 };

export const CartoonExampleScene: React.FC<{
  elapsedMsMv: MotionValue<number>;
  cues: ExampleCueState;
  onTriggerBurst: (word: string, sfx: SfxId) => void;
}> = React.memo(({ elapsedMsMv, cues, onTriggerBurst }) => {
  const { t } = useLanguage();
  // Bedroom camera slow push on Beat 3 (8600 -> 9300ms)
  const bedroomCamScale = useTransform(elapsedMsMv, (ms) => {
    if (ms < 8600) return 1;
    const t = easeOutCubic((ms - 8600) / 700);
    return 1 + t * 0.05;
  });
  const bedroomCamX = useTransform(elapsedMsMv, (ms) => {
    if (ms < 8600) return '0%';
    const t = easeOutCubic((ms - 8600) / 700);
    return `${(-1.5 * t).toFixed(3)}%`;
  });

  // Closet hatch slide (4200 -> 5250ms)
  const hatchX = useTransform(elapsedMsMv, (ms) => {
    if (ms <= 4200) return '0%';
    const t = easeOutCubic((ms - 4200) / 1050);
    return `${(t * 105).toFixed(2)}%`;
  });
  const hatchOpacity = useTransform(elapsedMsMv, (ms) => {
    if (ms <= 4200) return 1;
    const t = easeOutCubic((ms - 4200) / 1050);
    return 1 - t * 0.25;
  });
  const closetGlowOpacity = useTransform(elapsedMsMv, (ms) => {
    if (ms <= 4200) return 0;
    return clamp01((ms - 4200) / 400);
  });

  // Walking Isabella across bedroom (0 -> 2500ms) and crossfade out around 4200ms
  const walkIsaX = useTransform(elapsedMsMv, (ms) => {
    const t = easeOutCubic(ms / 2500);
    return `${(6 + t * 30).toFixed(2)}%`;
  });
  const walkIsaOpacity = useTransform(elapsedMsMv, (ms) => {
    if (ms < 4050) return 1;
    if (ms >= 4350) return 0;
    return 1 - (ms - 4050) / 300;
  });

  // Standing Isabella crossfades in smoothly (4100 -> 4400ms) at x=23%
  const standIsaOpacity = useTransform(elapsedMsMv, (ms) => {
    if (ms < 4100) return 0;
    if (ms >= 4400) return 1;
    return (ms - 4100) / 300;
  });

  // T.I.M. enters from closet hatch (4950 -> 7300ms)
  const timBedroomOpacity = useTransform(elapsedMsMv, (ms) => {
    if (ms < 4950) return 0;
    if (ms >= 5220) return 1;
    return (ms - 4950) / 270;
  });
  const timBedroomX = useTransform(elapsedMsMv, (ms) => {
    if (ms <= 5000) return '66%';
    if (ms >= 7300) return '54%';
    const t = easeOutCubic((ms - 5000) / 2300);
    return `${(66 - t * 12).toFixed(2)}%`;
  });
  const timBedroomScale = useTransform(elapsedMsMv, (ms) => {
    if (ms <= 5000) return 0.72;
    if (ms >= 7300) return 1;
    const t = easeOutCubic((ms - 5000) / 2300);
    return 0.72 + t * 0.28;
  });

  // Smooth Act I -> Act II crossfade + subtle scale zoom (12850 -> 13350ms)
  const parkLayerOpacity = useTransform(elapsedMsMv, (ms) => {
    if (ms < 12850) return 0;
    if (ms >= 13320) return 1;
    return clamp01((ms - 12850) / 470);
  });
  const parkLayerScale = useTransform(elapsedMsMv, (ms) => {
    if (ms < 12850) return 1.05;
    if (ms >= 13320) return 1;
    const t = easeOutCubic((ms - 12850) / 470);
    return 1.05 - t * 0.05;
  });

  // Park background slow camera pan (13000 -> 18000ms)
  const parkBgX = useTransform(elapsedMsMv, (ms) => {
    if (ms <= 13000) return '1.2%';
    const t = clamp01((ms - 13000) / 5000);
    return `${(1.2 - t * 2.4).toFixed(3)}%`;
  });

  // Park march positions (13150 -> 16200ms)
  const parkIsaX = useTransform(elapsedMsMv, (ms) => {
    if (ms <= 13150) return '4%';
    const t = easeOutCubic((ms - 13150) / 3050);
    return `${(4 + t * 47).toFixed(2)}%`;
  });
  const parkTimX = useTransform(elapsedMsMv, (ms) => {
    if (ms <= 13150) return '-8%';
    const t = easeOutCubic((ms - 13150) / 3050);
    return `${(-8 + t * 41).toFixed(2)}%`;
  });

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#B86E14]">
      {/* =================== ACT I: BEDROOM & SECRET CLOSET =================== */}
      <motion.div
        style={{
          scale: bedroomCamScale,
          x: bedroomCamX,
          willChange: 'transform',
        }}
        className={`absolute inset-0 ${
          cues.isPark ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        {/* Full 16:9 Book Bedroom + Closet Background */}
        <img
          src="/assets/cartoon/bedroom_closet_wide.png"
          alt="Isabella's bedroom and wooden closet from the book"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Pulsing Cyan Glow inside Closet Cubby when hatch opens */}
        <motion.div
          style={{ opacity: closetGlowOpacity }}
          className="absolute inset-0 pointer-events-none"
        >
          <motion.div
            animate={GLOW_ANIMATE}
            transition={GLOW_TX}
            className="absolute rounded-2xl pointer-events-none"
            style={{
              left: '61%',
              top: '44%',
              width: '18%',
              height: '38%',
              background:
                'radial-gradient(circle, rgba(0,210,255,0.68) 0%, rgba(0,210,255,0) 75%)',
              willChange: 'transform, opacity',
            }}
          />
        </motion.div>

        {/* Sliding Wooden Closet Door / Hatch Panel */}
        <div
          className="absolute overflow-hidden pointer-events-none z-10"
          style={{
            left: '59.2%',
            top: '39.5%',
            width: '21.5%',
            height: '53%',
          }}
        >
          <motion.img
            src="/assets/cartoon/closet_hatch.png"
            alt="Secret closet wooden hatch"
            draggable={false}
            className="w-full h-full object-cover rounded-sm shadow-lg"
            style={{
              x: hatchX,
              opacity: hatchOpacity,
              willChange: 'transform, opacity',
            }}
          />
        </div>

        {/* Pulsing Sound Rings emanating from behind closed hatch */}
        {cues.showSoundRings && (
          <motion.div
            animate={RING_ANIMATE}
            transition={RING_TX}
            className="absolute z-15 left-[65%] top-[53%] w-24 h-24 rounded-full border-[4px] border-[#00D2FF] pointer-events-none"
            style={{ willChange: 'transform, opacity' }}
          />
        )}

        {/* Articulated T.I.M. stepping out & talking (kept mounted, GPU transform + opacity) */}
        <motion.div
          style={{
            x: timBedroomX,
            opacity: timBedroomOpacity,
            willChange: 'transform, opacity',
          }}
          className="absolute inset-0 z-20 pointer-events-none"
        >
          <motion.div
            className={`absolute left-0 bottom-[9.5%] w-[22%] ${
              !cues.isPark && cues.beatId !== 'ex-closet-sound'
                ? 'pointer-events-auto'
                : 'pointer-events-none'
            }`}
            style={{
              scale: timBedroomScale,
              transformOrigin: '50% 100%',
              willChange: 'transform',
            }}
          >
            <TimPuppet
              action={cues.timBedroomAction}
              facing="left"
              onClick={() => onTriggerBurst(t.bursts.beepHello, 'robotHello')}
            />
          </motion.div>
        </motion.div>

        {/* Walking Isabella (Beat 1, fades cleanly as Standing Isabella enters) */}
        <motion.div
          style={{
            x: walkIsaX,
            opacity: walkIsaOpacity,
            willChange: 'transform, opacity',
          }}
          className="absolute inset-0 z-20 pointer-events-none"
        >
          <div
            className={`absolute left-0 bottom-[9%] w-[26%] ${
              cues.beatId === 'ex-closet-sound'
                ? 'pointer-events-auto'
                : 'pointer-events-none'
            }`}
          >
            <WalkingIsabellaPuppet
              action={cues.isaWalkAction}
              facing="right"
              onClick={() => onTriggerBurst(t.bursts.tipToe, 'boing')}
            />
            {cues.showQBubble && (
              <motion.img
                src="/assets/ch1/p05_qbubble.png"
                alt="?"
                draggable={false}
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: [0, 1.12, 1], y: [0, -8, 0] }}
                transition={{
                  scale: { duration: 0.3 },
                  y: { repeat: Infinity, duration: 1.1 },
                }}
                className="absolute -top-[18%] -right-[16%] w-[38%] pointer-events-none"
              />
            )}
          </div>
        </motion.div>

        {/* Standing Isabella (Beats 2-3, pre-mounted & smoothly faded in at x=23%) */}
        <motion.div
          style={{
            opacity: standIsaOpacity,
            willChange: 'opacity',
          }}
          className="absolute inset-0 z-20 pointer-events-none"
        >
          <div
            className={`absolute left-[23%] -bottom-[2%] w-[27%] ${
              !cues.isPark && cues.beatId !== 'ex-closet-sound'
                ? 'pointer-events-auto'
                : 'pointer-events-none'
            }`}
          >
            <StandingIsabellaPuppet
              action={cues.isaStandAction}
              facing="right"
              onClick={() => onTriggerBurst(t.bursts.wow, 'giggle')}
            />
            {cues.showTimBubble && (
              <motion.img
                src="/assets/ch1/p13_bubble.png"
                alt="Tim?"
                draggable={false}
                initial={{ scale: 0, rotate: -12 }}
                animate={{ scale: [0, 1.15, 1], rotate: [-12, 4, 0] }}
                transition={{ duration: 0.4 }}
                className="absolute -top-[14%] -left-[18%] w-[44%] pointer-events-none"
              />
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* =================== ACT II: SUNLIT PARK WALK =================== */}
      <motion.div
        style={{
          opacity: parkLayerOpacity,
          scale: parkLayerScale,
          willChange: 'transform, opacity',
        }}
        className={`absolute inset-0 z-30 ${
          cues.isPark ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Full 16:9 Wide Park Background from Page 46 */}
        <motion.img
          src="/assets/cartoon/park_wide.png"
          alt="Sunlit playground park background from the book"
          draggable={false}
          style={{
            x: parkBgX,
            scale: 1.03,
            willChange: 'transform',
          }}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Subtle Golden Sunlight Shimmer around top-right sun */}
        <motion.div
          animate={SUN_ANIMATE}
          transition={SUN_TX}
          className="absolute right-[21%] top-[6%] w-40 h-40 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(255,210,63,0.55) 0%, rgba(255,210,63,0) 70%)',
            willChange: 'transform, opacity',
          }}
        />

        {/* T.I.M. walking / cheering right alongside Isabella! */}
        <motion.div
          style={{
            x: parkTimX,
            willChange: 'transform',
          }}
          className="absolute inset-0 z-20 pointer-events-none"
        >
          <div
            className={`absolute left-0 bottom-[8.5%] w-[21.5%] ${
              cues.isPark ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <TimPuppet
              action={cues.arrivedAtPark ? 'dance' : 'walk'}
              facing="right"
              onClick={() => onTriggerBurst(t.bursts.robotDance, 'robotHello')}
            />
          </div>
        </motion.div>

        {/* Walking Isabella marching across the grass with backpack */}
        <motion.div
          style={{
            x: parkIsaX,
            willChange: 'transform',
          }}
          className="absolute inset-0 z-25 pointer-events-none"
        >
          <div
            className={`absolute left-0 bottom-[8%] w-[25.5%] ${
              cues.isPark ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <WalkingIsabellaPuppet
              action={cues.arrivedAtPark ? 'cheer' : 'walk'}
              facing="right"
              onClick={() => onTriggerBurst(t.bursts.adventure, 'boing')}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
});

CartoonExampleScene.displayName = 'CartoonExampleScene';
