import React from 'react';
import { motion } from 'motion/react';
import type { SfxId } from '../audio/cartoonSynth';
import { useLanguage } from '../i18n/LanguageContext';

export interface ChapterOneBeat {
  id: string;
  number: string;
  title: string;
  startMs: number;
  durationMs: number;
  caption: string;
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

export const CHAPTER_ONE_BEATS: ChapterOneBeat[] = [
  {
    id: 'ch1-curious',
    number: '01',
    title: 'The Alarm Clock Mystery',
    startMs: 0,
    durationMs: 4200,
    caption:
      'Isabella unscrewed remote controls and alarm clocks—convinced tiny musicians lived inside!',
    onomatopoeia: [
      {
        id: 'ch1-tick',
        word: 'TICK-TOCK!',
        atMs: 300,
        x: 82,
        y: 22,
        rotate: -7,
        bg: '#FFFDF7',
        fg: '#1C1917',
        sfx: 'tickTock',
      },
      {
        id: 'ch1-boing',
        word: 'CLACK-BOING!',
        atMs: 2100,
        x: 20,
        y: 20,
        rotate: 8,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'boing',
      },
    ],
  },
  {
    id: 'ch1-brushing',
    number: '02',
    title: 'Beep. Beep. Whirrr-Click.',
    startMs: 4200,
    durationMs: 3600,
    caption:
      'One evening while brushing her teeth, a rhythmic sound pulsed from the back of her closet...',
    onomatopoeia: [
      {
        id: 'ch1-beep',
        word: 'WHIRRR-CLICK!',
        atMs: 400,
        x: 78,
        y: 24,
        rotate: 7,
        bg: '#00D2FF',
        fg: '#1C1917',
        sfx: 'beepWhirrClick',
      },
    ],
  },
  {
    id: 'ch1-hatch',
    number: '03',
    title: 'The Secret Closet Hatch',
    startMs: 7800,
    durationMs: 3400,
    caption:
      'Heart thumping with excitement, Isabella tiptoed to the closet and slid the hidden hatch open!',
    onomatopoeia: [
      {
        id: 'ch1-zap',
        word: 'CREAK-ZAP!',
        atMs: 650,
        x: 76,
        y: 28,
        rotate: -6,
        bg: '#2EE59D',
        fg: '#1C1917',
        sfx: 'zap',
      },
    ],
  },
  {
    id: 'ch1-tim-wakes',
    number: '04',
    title: 'T.I.M. Awakens',
    startMs: 11200,
    durationMs: 4400,
    caption:
      'Its head swivelled and two bright cyan lights focused on her: "HELLO, USER ISABELLA. I AM T.I.M.!"',
    onomatopoeia: [
      {
        id: 'ch1-hello',
        word: 'BEEP-CHIRP!',
        atMs: 500,
        x: 20,
        y: 24,
        rotate: -8,
        bg: '#00D2FF',
        fg: '#1C1917',
        sfx: 'robotHello',
      },
      {
        id: 'ch1-ping',
        word: 'PING!',
        atMs: 2500,
        x: 80,
        y: 26,
        rotate: 9,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'pop',
      },
    ],
  },
  {
    id: 'ch1-wait-tim',
    number: '05',
    title: '"Wait... Tim?"',
    startMs: 15600,
    durationMs: 3400,
    caption:
      'Isabella froze, toothbrush halfway to her mouth. "Wait... Tim?" she whispered.',
    onomatopoeia: [
      {
        id: 'ch1-gasp',
        word: 'GASP!',
        atMs: 450,
        x: 78,
        y: 24,
        rotate: 8,
        bg: '#FF5A36',
        fg: '#FFFDF7',
        sfx: 'pop',
      },
    ],
  },
  {
    id: 'ch1-friends',
    number: '06',
    title: 'Sent to Learn From You',
    startMs: 19000,
    durationMs: 4500,
    caption:
      '"I\'ve been sent to learn from you," T.I.M. chirped. "Human children are very good at... thinking!"',
    onomatopoeia: [
      {
        id: 'ch1-affirm',
        word: 'AFFIRMATIVE!',
        atMs: 450,
        x: 22,
        y: 20,
        rotate: -7,
        bg: '#2EE59D',
        fg: '#1C1917',
        sfx: 'robotHello',
      },
      {
        id: 'ch1-sparks',
        word: 'SMARTS & SPARKS!',
        atMs: 2450,
        x: 76,
        y: 22,
        rotate: 6,
        bg: '#FFD23F',
        fg: '#1C1917',
        sfx: 'titleSlam',
      },
    ],
  },
];

export const TOTAL_CH1_MS = CHAPTER_ONE_BEATS.reduce(
  (sum, b) => sum + b.durationMs,
  0
);

export const ChapterOneSceneRenderer: React.FC<{
  beatId: string;
  localMs: number;
  onTriggerBurst: (word: string, sfx: SfxId) => void;
}> = ({ beatId, localMs, onTriggerBurst }) => {
  const { t } = useLanguage();
  // Every book canvas is 1276x1290 (nearly 1:1 square), rendered inside a crisp square/framed viewport
  // over the matching warm book backdrop so coordinates align pixel-for-pixel!
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {beatId === 'ch1-curious' && (
        <div className="relative h-[95%] aspect-[1276/1290] rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[7px_7px_0px_#1C1917] bg-[#CE882D]">
          {/* Exact Page 5 Room Wall & Floor Background */}
          <img
            src="/assets/ch1/p05_bg.png"
            alt="Isabella's room background from the book"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Floating '?' Speech Bubble */}
          <motion.img
            src="/assets/ch1/p05_qbubble.png"
            alt="Question speech bubble"
            onClick={() => onTriggerBurst(t.bursts.huh, 'pop')}
            animate={{
              y: [0, -14, 0],
              rotate: [-6, 6, -6],
              scale: [0.92, 1.12, 0.96],
            }}
            transition={{ repeat: Infinity, duration: 1.1, ease: 'easeInOut' }}
            className="absolute cursor-pointer"
            style={{ left: '10.2%', top: '16.7%', width: '18%' }}
          />

          {/* Floating Musical Thought Cloud */}
          <motion.img
            src="/assets/ch1/p05_notecloud.png"
            alt="Musical note thought cloud"
            animate={{
              y: [4, -12, 4],
              scale: [0.95, 1.08, 0.95],
            }}
            transition={{ repeat: Infinity, duration: 1.35, ease: 'easeInOut' }}
            className="absolute pointer-events-none"
            style={{ left: '55.6%', top: '10.9%', width: '29%' }}
          />

          {/* Isabella Sitting with Remote & Screwdriver — actively rocking & bobbing */}
          <motion.img
            src="/assets/ch1/p05_isabella.png"
            alt="Isabella holding a remote control and screwdriver"
            onClick={() => onTriggerBurst(t.bursts.clack, 'pop')}
            animate={{
              y: [0, -8, 0],
              rotate: [-2.2, 2.2, -2.2],
              scale: [1, 1.025, 1],
            }}
            transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
            style={{
              left: '0.4%',
              top: '16.3%',
              width: '61.5%',
              transformOrigin: '50% 85%',
            }}
            className="absolute cursor-pointer"
          />

          {/* Disassembled Alarm Clock with Tiny Musicians — jumping & ringing! */}
          <motion.img
            src="/assets/ch1/p05_clock.png"
            alt="Alarm clock with tiny musicians inside"
            onClick={() => onTriggerBurst(t.bursts.ringDing, 'boing')}
            animate={{
              y: localMs > 1800 ? [0, -20, 0, -12, 0] : [0, -6, 0],
              rotate: localMs > 1800 ? [-6, 6, -5, 5, 0] : [-2, 2, -2],
              scale: localMs > 1800 ? [1, 1.07, 0.97, 1.04, 1] : 1,
            }}
            transition={{
              repeat: Infinity,
              duration: localMs > 1800 ? 0.55 : 0.8,
            }}
            style={{
              left: '62.7%',
              top: '31.8%',
              width: '37.6%',
              transformOrigin: '50% 80%',
            }}
            className="absolute cursor-pointer"
          />
        </div>
      )}

      {beatId === 'ch1-brushing' && (
        <div className="relative h-[95%] aspect-[1276/1290] rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[7px_7px_0px_#1C1917] bg-[#BA7922]">
          {/* Bathroom Scene with gentle camera bounce */}
          <motion.img
            src="/assets/ch1/p07_clean.png"
            alt="Isabella brushing her teeth in the bathroom"
            animate={{
              scale: [1, 1.035, 1],
              x: [-3, 3, -3],
            }}
            transition={{ repeat: Infinity, duration: 0.6 }}
            className="w-full h-full object-cover"
          />

          {/* Animated Sound Rings emanating from behind curtain */}
          <motion.div
            animate={{ scale: [0.6, 1.4], opacity: [0.75, 0] }}
            transition={{ repeat: Infinity, duration: 0.75 }}
            className="absolute left-[14%] top-[28%] w-28 h-28 rounded-full border-4 border-[#00D2FF] pointer-events-none"
          />

          {/* Moving & Pulsing 'BEEP WHIRR' Book Graphic */}
          <motion.img
            src="/assets/ch1/p07_beepwhirr.png"
            alt="BEEP WHIRR sound graphic"
            onClick={() => onTriggerBurst(t.bursts.beepWhirr, 'beepWhirrClick')}
            animate={{
              scale: [0.96, 1.15, 0.98],
              rotate: [-4, 4, -4],
              y: [0, -8, 0],
            }}
            transition={{ repeat: Infinity, duration: 0.5 }}
            className="absolute cursor-pointer drop-shadow-[4px_4px_0px_rgba(28,25,23,0.45)]"
            style={{ left: '2.7%', top: '13.6%', width: '34.5%' }}
          />
        </div>
      )}

      {beatId === 'ch1-hatch' && (
        <div className="relative h-[95%] aspect-[1276/1290] rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[7px_7px_0px_#1C1917] bg-[#9E5F1A]">
          {/* Isabella tiptoeing to the closet — creeping push-in */}
          <motion.img
            src="/assets/ch1/p09_clean.png"
            alt="Isabella sliding open the secret closet hatch"
            animate={{
              scale: [1, 1.08],
              y: [0, -6, 0, -4, 0],
            }}
            transition={{
              scale: { duration: 3.2, ease: 'easeOut' },
              y: { repeat: Infinity, duration: 0.7 },
            }}
            className="w-full h-full object-cover"
          />

          {/* Glowing Cyan Robot Light pulsing from inside the open hatch! */}
          <motion.div
            onClick={() => onTriggerBurst(t.bursts.zap, 'zap')}
            animate={{
              opacity: [0.15, 0.72, 0.25, 0.85],
              scale: [0.9, 1.12, 0.95, 1.15],
            }}
            transition={{ repeat: Infinity, duration: 0.9 }}
            className="absolute rounded-xl cursor-pointer"
            style={{
              left: '58%',
              top: '44%',
              width: '28%',
              height: '34%',
              background:
                'radial-gradient(circle, rgba(0,210,255,0.65) 0%, rgba(0,210,255,0) 72%)',
            }}
          />
        </div>
      )}

      {beatId === 'ch1-tim-wakes' && (
        <div className="relative h-[95%] aspect-[1276/1290] rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[7px_7px_0px_#1C1917] bg-[#5D3B18]">
          {/* Closet Background + Seated T.I.M. Body */}
          <img
            src="/assets/ch1/p11_bg.png"
            alt="T.I.M. sitting between puzzle and board games in the closet"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Pulsing Cyan Chest Core */}
          <motion.div
            animate={{
              scale: [0.85, 1.35, 0.85],
              opacity: [0.35, 0.9, 0.35],
            }}
            transition={{ repeat: Infinity, duration: 0.9 }}
            className="absolute rounded-full pointer-events-none"
            style={{
              left: '44.8%',
              top: '49.8%',
              width: '7%',
              height: '7%',
              background:
                'radial-gradient(circle, rgba(0,210,255,0.95) 0%, rgba(0,210,255,0) 70%)',
            }}
          />

          {/* Swiveling & Bobbing T.I.M. Head Layer! */}
          <motion.div
            onClick={() => onTriggerBurst(t.bursts.helloIsabella, 'robotHello')}
            animate={{
              rotate: [-8, 8, -5, 5, 0],
              y: [0, -10, 0, -6, 0],
            }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            style={{
              left: '31.7%',
              top: '7.75%',
              width: '36.05%',
              transformOrigin: '50% 88%',
            }}
            className="absolute cursor-pointer"
          >
            <img
              src="/assets/ch1/p11_tim_head.png"
              alt="T.I.M. head swiveling"
              className="w-full h-auto block"
            />
            {/* Animated Cyan Blink Overlay */}
            <motion.div
              animate={{ opacity: [0, 0, 0.95, 0, 0] }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                times: [0, 0.44, 0.48, 0.52, 1],
              }}
              className="absolute rounded-full bg-[#152928] pointer-events-none"
              style={{ left: '26%', top: '62%', width: '48%', height: '14%' }}
            />
          </motion.div>
        </div>
      )}

      {beatId === 'ch1-wait-tim' && (
        <div className="relative h-[95%] aspect-[1276/1290] rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[7px_7px_0px_#1C1917] bg-[#9A621A]">
          {/* Shocked Isabella Trembling */}
          <motion.img
            src="/assets/ch1/p13_bg.png"
            alt="Isabella frozen in shock with toothbrush"
            animate={{
              x: [-3, 3, -2, 2, 0],
              y: [0, -4, 0],
              scale: [1, 1.03, 1],
            }}
            transition={{ repeat: Infinity, duration: 0.48 }}
            className="w-full h-full object-cover"
          />

          {/* Popping 'Tim?' Speech Bubble */}
          <motion.img
            src="/assets/ch1/p13_bubble.png"
            alt="Tim? speech bubble"
            onClick={() => onTriggerBurst(t.bursts.timQuestion, 'pop')}
            initial={{ scale: 0, rotate: -14 }}
            animate={{
              scale: [0, 1.15, 0.96, 1.04, 1],
              rotate: [-14, 5, -3, 2, 0],
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute cursor-pointer drop-shadow-[4px_4px_0px_rgba(28,25,23,0.4)]"
            style={{ left: '3.3%', top: '24.4%', width: '25.1%' }}
          />
        </div>
      )}

      {beatId === 'ch1-friends' && (
        <div className="relative h-[95%] aspect-[1276/1290] rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[7px_7px_0px_#1C1917] bg-[#BA7B23]">
          {localMs < 1800 ? (
            /* Quick-cut 1: T.I.M. peeking out from behind clothes (Page 15) */
            <motion.img
              src="/assets/ch1/p15_clean.png"
              alt="Isabella gasping as T.I.M. peeks out from the closet"
              initial={{ scale: 1.06 }}
              animate={{ scale: 1, x: [-3, 3, 0] }}
              transition={{ duration: 0.6 }}
              className="w-full h-full object-cover"
            />
          ) : (
            /* Quick-cut 2: T.I.M. & Isabella chatting together (Page 17) with animated T.I.M. bouncing! */
            <>
              <motion.img
                src="/assets/ch1/p17_clean.png"
                alt="Isabella smiling and talking with T.I.M. in the closet"
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 0.85 }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <motion.img
                src="/assets/ch1/p17_tim.png"
                alt="T.I.M. gesturing and bouncing happily"
                onClick={() => onTriggerBurst(t.bursts.affirmative, 'robotHello')}
                animate={{
                  y: [0, -14, 0],
                  rotate: [-3, 4, -3],
                }}
                transition={{ repeat: Infinity, duration: 0.7 }}
                style={{
                  left: '0%',
                  top: '20.1%',
                  width: '42.3%',
                  transformOrigin: '50% 90%',
                }}
                className="absolute cursor-pointer"
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};
