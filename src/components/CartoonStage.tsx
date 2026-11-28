import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from 'motion/react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { cartoonAudio, type SfxId } from '../audio/cartoonSynth';
import {
  CLIP_SCENES,
  TOTAL_CLIP_MS,
  type OnomatopoeiaEvent,
  type VisualBeat,
} from '../data/clipTimeline';
import { preloadCartoonStageAssets } from '../utils/preloadAssets';
import { ComicBurst } from './CartoonCharacters';
import {
  CHAPTER_ONE_BEATS,
  ChapterOneSceneRenderer,
  TOTAL_CH1_MS,
} from './ChapterOneAnimated';
import {
  CartoonExampleScene,
  EXAMPLE_BEATS,
  getExampleCueState,
  TOTAL_EXAMPLE_MS,
  type ExampleCueState,
} from './CartoonExampleScene';
import { useLanguage } from '../i18n/LanguageContext';

export type StageMode = 'example' | 'chapter1' | 'intro';

interface CartoonStageProps {
  selectedRequest: {
    mode: StageMode;
    index: number;
    nonce: number;
  } | null;
}

interface DiscreteStageSnapshot {
  key: string;
  beatIndex: number;
  subIndex: number;
  exampleCues: ExampleCueState;
  visibleOnomatopoeia: OnomatopoeiaEvent[];
}

const getBeatMotion = (style: VisualBeat['motionStyle']) => {
  switch (style) {
    case 'bounce':
      return {
        y: [0, -10, 0, -6, 0],
        scale: [0.96, 1.03, 0.99, 1.01, 1],
        transition: {
          repeat: Infinity,
          duration: 0.9,
          ease: 'easeInOut' as const,
        },
      };
    case 'zoomIn':
      return {
        scale: [0.94, 1.05],
        transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1] as const },
      };
    case 'shake':
      return {
        x: [0, -7, 7, -5, 5, 0],
        rotate: [0, -2, 2, -1.5, 1.5, 0],
        transition: { repeat: Infinity, duration: 0.45 },
      };
    case 'slideUp':
      return {
        y: [18, -6, 0],
        scale: [0.94, 1.04, 1],
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
      };
    case 'tilt':
      return {
        rotate: [-2.5, 2.5, -2.5],
        scale: [1, 1.03, 1],
        transition: { repeat: Infinity, duration: 1.1 },
      };
  }
};

function getTotalDuration(mode: StageMode): number {
  if (mode === 'example') return TOTAL_EXAMPLE_MS;
  if (mode === 'chapter1') return TOTAL_CH1_MS;
  return TOTAL_CLIP_MS;
}

function computeDiscreteSnapshot(
  mode: StageMode,
  ms: number
): DiscreteStageSnapshot {
  if (mode === 'example') {
    let beatIndex = EXAMPLE_BEATS.length - 1;
    let beat = EXAMPLE_BEATS[beatIndex];
    let localMs = beat.durationMs;

    for (let i = 0; i < EXAMPLE_BEATS.length; i++) {
      const b = EXAMPLE_BEATS[i];
      if (ms >= b.startMs && ms < b.startMs + b.durationMs) {
        beatIndex = i;
        beat = b;
        localMs = ms - b.startMs;
        break;
      }
    }

    const exampleCues = getExampleCueState(ms);
    const visibleOnomatopoeia = beat.onomatopoeia.filter(
      (ev) => localMs >= ev.atMs && localMs <= ev.atMs + 1900
    );
    const cueSig = `${exampleCues.beatId}|${exampleCues.isaWalkAction}|${Number(
      exampleCues.showQBubble
    )}|${Number(exampleCues.showSoundRings)}|${exampleCues.timBedroomAction}|${
      exampleCues.isaStandAction
    }|${Number(exampleCues.showTimBubble)}|${Number(
      exampleCues.arrivedAtPark
    )}`;
    const onomaSig = visibleOnomatopoeia.map((ev) => ev.id).join(',');

    return {
      key: `ex:${beatIndex}:${cueSig}:${onomaSig}`,
      beatIndex,
      subIndex: 0,
      exampleCues,
      visibleOnomatopoeia,
    };
  }

  if (mode === 'chapter1') {
    let beatIndex = CHAPTER_ONE_BEATS.length - 1;
    let beat = CHAPTER_ONE_BEATS[beatIndex];
    let localMs = beat.durationMs;

    for (let i = 0; i < CHAPTER_ONE_BEATS.length; i++) {
      const b = CHAPTER_ONE_BEATS[i];
      if (ms >= b.startMs && ms < b.startMs + b.durationMs) {
        beatIndex = i;
        beat = b;
        localMs = ms - b.startMs;
        break;
      }
    }

    const subIndex = localMs >= 1800 ? 1 : 0;
    const visibleOnomatopoeia = beat.onomatopoeia.filter(
      (ev) => localMs >= ev.atMs && localMs <= ev.atMs + 1900
    );
    const onomaSig = visibleOnomatopoeia.map((ev) => ev.id).join(',');

    return {
      key: `ch1:${beatIndex}:${subIndex}:${onomaSig}`,
      beatIndex,
      subIndex,
      exampleCues: getExampleCueState(0),
      visibleOnomatopoeia,
    };
  }

  let beatIndex = CLIP_SCENES.length - 1;
  let scene = CLIP_SCENES[beatIndex];
  let localMs = scene.durationMs;

  for (let i = 0; i < CLIP_SCENES.length; i++) {
    const s = CLIP_SCENES[i];
    if (ms >= s.startMs && ms < s.startMs + s.durationMs) {
      beatIndex = i;
      scene = s;
      localMs = ms - s.startMs;
      break;
    }
  }

  let subIndex = 0;
  for (let b = 0; b < scene.beats.length; b++) {
    if (localMs >= scene.beats[b].atMs) {
      subIndex = b;
    }
  }

  const visibleOnomatopoeia = scene.onomatopoeia.filter(
    (ev) => localMs >= ev.atMs && localMs <= ev.atMs + 1900
  );
  const onomaSig = visibleOnomatopoeia.map((ev) => ev.id).join(',');

  return {
    key: `intro:${beatIndex}:${subIndex}:${onomaSig}`,
    beatIndex,
    subIndex,
    exampleCues: getExampleCueState(0),
    visibleOnomatopoeia,
  };
}

function fireSyncedSfxForTime(
  mode: StageMode,
  ms: number,
  firedCues: Set<string>
) {
  if (mode === 'example') {
    for (const b of EXAMPLE_BEATS) {
      if (ms >= b.startMs && ms < b.startMs + b.durationMs) {
        const localMs = ms - b.startMs;
        for (const ev of b.onomatopoeia) {
          const key = `ex:${b.id}:${ev.id}`;
          if (localMs >= ev.atMs && !firedCues.has(key)) {
            firedCues.add(key);
            cartoonAudio.playSfx(ev.sfx);
          }
        }
        return;
      }
    }
  } else if (mode === 'chapter1') {
    for (const b of CHAPTER_ONE_BEATS) {
      if (ms >= b.startMs && ms < b.startMs + b.durationMs) {
        const localMs = ms - b.startMs;
        for (const ev of b.onomatopoeia) {
          const key = `ch1:${b.id}:${ev.id}`;
          if (localMs >= ev.atMs && !firedCues.has(key)) {
            firedCues.add(key);
            cartoonAudio.playSfx(ev.sfx);
          }
        }
        return;
      }
    }
  } else {
    for (const s of CLIP_SCENES) {
      if (ms >= s.startMs && ms < s.startMs + s.durationMs) {
        const localMs = ms - s.startMs;
        for (const ev of s.onomatopoeia) {
          const key = `intro:${s.id}:${ev.id}`;
          if (localMs >= ev.atMs && !firedCues.has(key)) {
            firedCues.add(key);
            cartoonAudio.playSfx(ev.sfx);
          }
        }
        return;
      }
    }
  }
}

export const CartoonStage: React.FC<CartoonStageProps> = ({
  selectedRequest,
}) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<StageMode>('example');
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasStartedOnce, setHasStartedOnce] = useState(true);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState<1 | 1.25>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [manualBurst, setManualBurst] = useState<{
    id: string;
    word: string;
    sfx: SfxId;
  } | null>(null);
  const [snapshot, setSnapshot] = useState<DiscreteStageSnapshot>(() =>
    computeDiscreteSnapshot('example', 0)
  );

  // High-frequency GPU clock — updates at 60fps without triggering React re-renders
  const elapsedMsMv = useMotionValue(0);
  const totalDurationMs = getTotalDuration(mode);
  const totalDurationMv = useMotionValue(totalDurationMs);

  const progressScaleX = useTransform(
    [elapsedMsMv, totalDurationMv],
    (latest: number[]) => {
      const ms = latest[0] ?? 0;
      const dur = latest[1] || 1;
      return Math.min(1, Math.max(0, ms / dur));
    }
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const timeLabelRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const firedCuesRef = useRef<Set<string>>(new Set());
  const lastFrameRef = useRef<number | null>(null);
  const snapshotKeyRef = useRef<string>(snapshot.key);
  const lastTimeTextRef = useRef<string>('');
  const burstTimeoutRef = useRef<number | null>(null);
  const exampleReadyPromiseRef = useRef<Promise<void> | null>(null);

  const modeRef = useRef(mode);
  const speedRef = useRef(speed);
  const isPlayingRef = useRef(isPlaying);
  modeRef.current = mode;
  speedRef.current = speed;
  isPlayingRef.current = isPlaying;

  useEffect(() => {
    totalDurationMv.set(totalDurationMs);
  }, [totalDurationMs, totalDurationMv]);

  // Preload & decode all cartoon assets immediately on mount
  useEffect(() => {
    const { exampleReady } = preloadCartoonStageAssets();
    exampleReadyPromiseRef.current = exampleReady;
  }, []);

  // Unlock browser audio cleanly on the visitor's very first tap or key press anywhere
  useEffect(() => {
    const unlockOnFirstGesture = () => {
      cartoonAudio.unlock();
      if (isPlayingRef.current) {
        cartoonAudio.startMusic(speedRef.current);
      }
      window.removeEventListener('pointerdown', unlockOnFirstGesture);
      window.removeEventListener('keydown', unlockOnFirstGesture);
    };

    window.addEventListener('pointerdown', unlockOnFirstGesture, { passive: true });
    window.addEventListener('keydown', unlockOnFirstGesture);
    return () => {
      window.removeEventListener('pointerdown', unlockOnFirstGesture);
      window.removeEventListener('keydown', unlockOnFirstGesture);
    };
  }, []);

  const syncPlayhead = useCallback(
    (nextMode: StageMode, targetMs: number) => {
      const dur = getTotalDuration(nextMode);
      const clamped = Math.max(0, Math.min(dur, targetMs));
      elapsedMsMv.set(clamped);

      const nextSnap = computeDiscreteSnapshot(nextMode, clamped);
      if (nextSnap.key !== snapshotKeyRef.current) {
        snapshotKeyRef.current = nextSnap.key;
        setSnapshot(nextSnap);
      }

      const nextTimeText = `${(clamped / 1000).toFixed(1)}s / ${(
        dur / 1000
      ).toFixed(1)}s`;
      if (
        timeLabelRef.current &&
        lastTimeTextRef.current !== nextTimeText
      ) {
        lastTimeTextRef.current = nextTimeText;
        timeLabelRef.current.textContent = nextTimeText;
      }
    },
    [elapsedMsMv]
  );

  // External jump handler
  useEffect(() => {
    if (!selectedRequest) return;
    firedCuesRef.current.clear();
    const nextMode = selectedRequest.mode;
    setMode(nextMode);
    totalDurationMv.set(getTotalDuration(nextMode));

    let targetMs = 0;
    if (nextMode === 'example') {
      targetMs =
        (EXAMPLE_BEATS[selectedRequest.index] ?? EXAMPLE_BEATS[0]).startMs;
    } else if (nextMode === 'chapter1') {
      targetMs =
        (CHAPTER_ONE_BEATS[selectedRequest.index] ?? CHAPTER_ONE_BEATS[0])
          .startMs;
    } else {
      targetMs = (CLIP_SCENES[selectedRequest.index] ?? CLIP_SCENES[0]).startMs;
    }

    syncPlayhead(nextMode, targetMs);
    setHasStartedOnce(true);
    setIsPlaying(true);
    cartoonAudio.unlock();
    cartoonAudio.startMusic(speedRef.current);
  }, [selectedRequest, syncPlayhead, totalDurationMv]);

  // Keep music tempo synced when speed toggles mid-play
  useEffect(() => {
    if (isPlaying) {
      cartoonAudio.startMusic(speed);
    }
  }, [isPlaying, speed]);

  // Main 60fps requestAnimationFrame timer writing directly to MotionValue
  useEffect(() => {
    if (!isPlaying) {
      lastFrameRef.current = null;
      cartoonAudio.stopMusic();
      return;
    }

    cartoonAudio.unlock();
    cartoonAudio.startMusic(speedRef.current);
    // Catch any cue at the exact start frame
    fireSyncedSfxForTime(
      modeRef.current,
      elapsedMsMv.get(),
      firedCuesRef.current
    );

    let rafId = 0;
    const step = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      // Clamp frame delta to <= 50ms so tab switches or GC pauses never cause giant visual leaps
      const rawDt = Math.min(50, Math.max(0, now - lastFrameRef.current));
      const delta = rawDt * speedRef.current;
      lastFrameRef.current = now;

      const currentMode = modeRef.current;
      const dur = getTotalDuration(currentMode);
      let nextMs = elapsedMsMv.get() + delta;

      if (nextMs >= dur) {
        firedCuesRef.current.clear();
        cartoonAudio.resetMusicStep();
        nextMs = 0;
      }

      elapsedMsMv.set(nextMs);
      fireSyncedSfxForTime(currentMode, nextMs, firedCuesRef.current);

      const nextSnap = computeDiscreteSnapshot(currentMode, nextMs);
      if (nextSnap.key !== snapshotKeyRef.current) {
        snapshotKeyRef.current = nextSnap.key;
        setSnapshot(nextSnap);
      }

      const nextTimeText = `${(nextMs / 1000).toFixed(1)}s / ${(
        dur / 1000
      ).toFixed(1)}s`;
      if (
        timeLabelRef.current &&
        lastTimeTextRef.current !== nextTimeText
      ) {
        lastTimeTextRef.current = nextTimeText;
        timeLabelRef.current.textContent = nextTimeText;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      cartoonAudio.stopMusic();
    };
  }, [isPlaying, elapsedMsMv]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      if (burstTimeoutRef.current !== null) {
        window.clearTimeout(burstTimeoutRef.current);
      }
    };
  }, []);

  const handleSwitchMode = (nextMode: StageMode) => {
    if (nextMode === mode) return;
    cartoonAudio.unlock();
    firedCuesRef.current.clear();
    cartoonAudio.resetMusicStep();
    setMode(nextMode);
    totalDurationMv.set(getTotalDuration(nextMode));
    syncPlayhead(nextMode, 0);
    setHasStartedOnce(true);
    setIsPlaying(true);
  };

  const handleTogglePlay = async () => {
    cartoonAudio.unlock();
    if (!hasStartedOnce && mode === 'example' && exampleReadyPromiseRef.current) {
      await exampleReadyPromiseRef.current;
    }
    if (!hasStartedOnce) {
      setHasStartedOnce(true);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleRestart = () => {
    cartoonAudio.unlock();
    firedCuesRef.current.clear();
    cartoonAudio.resetMusicStep();
    syncPlayhead(mode, 0);
    setHasStartedOnce(true);
    setIsPlaying(true);
  };

  const handleJumpIndex = (idx: number) => {
    cartoonAudio.unlock();
    firedCuesRef.current.clear();
    let targetMs = 0;
    if (mode === 'example') {
      targetMs = (EXAMPLE_BEATS[idx] ?? EXAMPLE_BEATS[0]).startMs;
    } else if (mode === 'chapter1') {
      targetMs = (CHAPTER_ONE_BEATS[idx] ?? CHAPTER_ONE_BEATS[0]).startMs;
    } else {
      targetMs = (CLIP_SCENES[idx] ?? CLIP_SCENES[0]).startMs;
    }
    syncPlayhead(mode, targetMs);
    setHasStartedOnce(true);
    setIsPlaying(true);
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width))
    );
    const targetMs = ratio * totalDurationMs;
    cartoonAudio.unlock();
    firedCuesRef.current.clear();
    syncPlayhead(mode, targetMs);
    if (!hasStartedOnce) {
      setHasStartedOnce(true);
    }
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    cartoonAudio.setMuted(next);
  };

  const handleToggleFullscreen = () => {
    if (!stageRef.current) return;
    if (!document.fullscreenElement) {
      void stageRef.current.requestFullscreen().catch(() => {});
    } else {
      void document.exitFullscreen().catch(() => {});
    }
  };

  const triggerInteractiveBurst = useCallback((word: string, sfx: SfxId) => {
    cartoonAudio.unlock();
    cartoonAudio.playSfx(sfx);
    setManualBurst({ id: `${Date.now()}`, word, sfx });
    if (burstTimeoutRef.current !== null) {
      window.clearTimeout(burstTimeoutRef.current);
    }
    burstTimeoutRef.current = window.setTimeout(() => {
      setManualBurst(null);
    }, 900);
  }, []);

  const activeItems = useMemo(
    () =>
      mode === 'example'
        ? EXAMPLE_BEATS
        : mode === 'chapter1'
          ? CHAPTER_ONE_BEATS
          : CLIP_SCENES,
    [mode]
  );

  const activeIdx = snapshot.beatIndex;
  const exampleBeat = EXAMPLE_BEATS[activeIdx] ?? EXAMPLE_BEATS[0];
  const ch1Beat = CHAPTER_ONE_BEATS[activeIdx] ?? CHAPTER_ONE_BEATS[0];
  const introScene = CLIP_SCENES[activeIdx] ?? CLIP_SCENES[0];
  const introBeat = introScene.beats[snapshot.subIndex] ?? introScene.beats[0];

  const localizedExampleBeat = t.exampleBeats[exampleBeat.id];
  const localizedCh1Beat = t.chapterOneBeats[ch1Beat.id];
  const localizedIntroScene = t.introScenes[introScene.id];

  const activeTitle =
    mode === 'example'
      ? `${t.stage.prefix.episode1} · ${exampleBeat.number} ${
          localizedExampleBeat?.title ?? exampleBeat.title
        }`
      : mode === 'chapter1'
        ? `${t.stage.prefix.ch1} · ${ch1Beat.number} ${
            localizedCh1Beat?.title ?? ch1Beat.title
          }`
        : `${t.stage.prefix.scene} ${introScene.number} / ${
            localizedIntroScene?.title ?? introScene.title
          }`;
  const activeCaption =
    mode === 'example'
      ? localizedExampleBeat?.caption ?? exampleBeat.caption
      : mode === 'chapter1'
        ? localizedCh1Beat?.caption ?? ch1Beat.caption
        : localizedIntroScene?.caption ?? introScene.caption;

  const getLocalizedOnomaWord = (ev: OnomatopoeiaEvent): string => {
    if (mode === 'example') {
      return localizedExampleBeat?.onoma[ev.id] ?? ev.word;
    }
    if (mode === 'chapter1') {
      return localizedCh1Beat?.onoma[ev.id] ?? ev.word;
    }
    return localizedIntroScene?.onoma[ev.id] ?? ev.word;
  };

  const backdropSrc =
    mode === 'chapter1' ? '/assets/book/page-46.png' : introBeat.primaryImage;

  const initialTimeText = `0.0s / ${(totalDurationMs / 1000).toFixed(1)}s`;

  return (
    <div className="w-full space-y-3">
      {/* Mode Selector Bar above the stage */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EFE6D5] border-2 border-[#1C1917]">
          <button
            type="button"
            onClick={() => handleSwitchMode('example')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'example'
                ? 'bg-[#2EE59D] text-[#1C1917] shadow-[2px_2px_0px_#1C1917]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {t.stage.modes.example}
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode('chapter1')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'chapter1'
                ? 'bg-[#FFD23F] text-[#1C1917] shadow-[2px_2px_0px_#1C1917]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {t.stage.modes.chapter1}
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode('intro')}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'intro'
                ? 'bg-[#00D2FF] text-[#1C1917] shadow-[2px_2px_0px_#1C1917]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {t.stage.modes.intro}
          </button>
        </div>

        <p className="text-xs font-medium text-[#57534E]">
          {t.stage.modeHints[mode]}
        </p>
      </div>

      {/* Main 16:9 Cartoon Stage */}
      <div
        ref={stageRef}
        className="w-full bg-[#1C1917] rounded-2xl overflow-hidden border-[3px] border-[#1C1917] shadow-[8px_8px_0px_#1C1917]"
      >
        <div className="relative w-full bg-[#1C1917]">
          <div className="relative w-full aspect-video overflow-hidden select-none bg-[#B86E14]">
          {mode !== 'example' && (
            <>
              {/* Book Background Layer */}
              <img
                src={backdropSrc}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-[6px] saturate-125 opacity-50 pointer-events-none scale-105"
              />

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(217,130,30,0.16) 0%, rgba(164,69,31,0.5) 100%)',
                }}
              />

              {/* Subtle Radial Cartoon Speed Lines */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-20 animate-spin-slow"
                viewBox="0 0 800 450"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <g transform="translate(400,225)">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <polygon
                      key={i}
                      points="0,0 520,-16 520,16"
                      fill="#FFD23F"
                      transform={`rotate(${i * 15})`}
                    />
                  ))}
                </g>
              </svg>
            </>
          )}

          {/* Animated Stage Content */}
          <div
            className={
              mode === 'example'
                ? 'relative z-10 w-full h-full'
                : 'relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-10 pt-8 pb-16'
            }
          >
            {mode === 'example' ? (
              <CartoonExampleScene
                elapsedMsMv={elapsedMsMv}
                cues={snapshot.exampleCues}
                onTriggerBurst={triggerInteractiveBurst}
              />
            ) : mode === 'chapter1' ? (
              <ChapterOneSceneRenderer
                beatId={ch1Beat.id}
                localMs={snapshot.subIndex === 1 ? 2000 : 0}
                onTriggerBurst={triggerInteractiveBurst}
              />
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${introScene.id}-${snapshot.subIndex}`}
                  initial={{
                    opacity: 0,
                    scale: 0.88,
                    rotate: snapshot.subIndex % 2 === 0 ? -3 : 3,
                  }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.06 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full flex items-center justify-center gap-4 sm:gap-6"
                >
                  {introScene.id === 'title-slam' ? (
                    <div className="flex items-center justify-center gap-4 sm:gap-7 w-full max-w-4xl h-full">
                      <motion.div
                        animate={getBeatMotion(introBeat.motionStyle)}
                        onClick={() =>
                          triggerInteractiveBurst(
                            t.bursts.smartsAndSparks,
                            'titleSlam'
                          )
                        }
                        className="h-[88%] aspect-square rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[6px_6px_0px_#1C1917] cursor-pointer shrink-0 bg-[#B86E14]"
                      >
                        <img
                          src={introBeat.primaryImage}
                          alt={introBeat.alt}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      <motion.button
                        type="button"
                        onClick={() =>
                          triggerInteractiveBurst(
                            t.stage.titleCard.clickWord,
                            'titleSlam'
                          )
                        }
                        initial={{ scale: 0.5, rotate: -4 }}
                        animate={{
                          scale: [0.5, 1.06, 1],
                          rotate: [-4, 1.5, 0],
                        }}
                        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        className="bg-[#FFFDF7] border-[4px] border-[#1C1917] shadow-[7px_7px_0px_#1C1917] rounded-2xl px-5 py-4 sm:px-8 sm:py-6 text-left cursor-pointer"
                      >
                        <p className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#FF5A36]">
                          {t.stage.titleCard.seriesTag}
                        </p>
                        <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-4xl md:text-5xl tracking-tight text-[#1C1917] leading-none">
                          ISABELLA &amp; T.I.M.
                        </h2>
                        <p className="mt-2 font-display font-bold text-xs sm:text-lg text-[#A4451F]">
                          {t.stage.titleCard.bookSubtitle}
                        </p>
                        <p className="mt-1 text-[11px] sm:text-xs font-semibold text-[#57534E]">
                          {t.stage.titleCard.bookBy}
                        </p>
                      </motion.button>
                    </div>
                  ) : introBeat.secondaryImage ? (
                    <div className="flex items-center justify-center gap-3 sm:gap-5 w-full h-full max-w-4xl">
                      <motion.div
                        animate={getBeatMotion(introBeat.motionStyle)}
                        onClick={() => {
                          const first = introScene.onomatopoeia[0];
                          triggerInteractiveBurst(
                            first
                              ? getLocalizedOnomaWord(first)
                              : t.bursts.spark,
                            first?.sfx ?? 'pop'
                          );
                        }}
                        className="h-[92%] aspect-square rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[6px_6px_0px_#1C1917] cursor-pointer bg-[#B86E14]"
                      >
                        <img
                          src={introBeat.primaryImage}
                          alt={introBeat.alt}
                          className="w-full h-full object-cover"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ x: 40, opacity: 0, rotate: 4 }}
                        animate={{ x: 0, opacity: 1, rotate: -2 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        onClick={() => {
                          const second = introScene.onomatopoeia[1];
                          triggerInteractiveBurst(
                            second
                              ? getLocalizedOnomaWord(second)
                              : t.bursts.boing,
                            second?.sfx ?? 'boing'
                          );
                        }}
                        className="hidden sm:block h-[76%] aspect-square rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[6px_6px_0px_#1C1917] cursor-pointer bg-[#B86E14]"
                      >
                        <img
                          src={introBeat.secondaryImage}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </motion.div>
                    </div>
                  ) : (
                    <motion.div
                      animate={getBeatMotion(introBeat.motionStyle)}
                      onClick={() => {
                        const first = introScene.onomatopoeia[0];
                        triggerInteractiveBurst(
                          first ? getLocalizedOnomaWord(first) : t.bursts.pop,
                          first?.sfx ?? 'pop'
                        );
                      }}
                      className="h-[95%] aspect-square rounded-2xl overflow-hidden border-[4px] border-[#1C1917] shadow-[7px_7px_0px_#1C1917] cursor-pointer bg-[#B86E14]"
                    >
                      <img
                        src={introBeat.primaryImage}
                        alt={introBeat.alt}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>

          {/* Timed Onomatopoeia Bursts */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            <AnimatePresence>
              {snapshot.visibleOnomatopoeia.map((ev) => {
                const word = getLocalizedOnomaWord(ev);
                return (
                  <div
                    key={`${mode}-${activeIdx}-${ev.id}`}
                    className="absolute pointer-events-auto"
                    style={{
                      left: `${ev.x}%`,
                      top: `${ev.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <ComicBurst
                      word={word}
                      bg={ev.bg}
                      fg={ev.fg}
                      rotate={ev.rotate}
                      scale={ev.scale ?? 1}
                      onClick={() => triggerInteractiveBurst(word, ev.sfx)}
                    />
                  </div>
                );
              })}
              {manualBurst && (
                <div
                  key={manualBurst.id}
                  className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                >
                  <ComicBurst
                    word={manualBurst.word}
                    bg="#FFD23F"
                    fg="#1C1917"
                    rotate={-4}
                    scale={1.15}
                  />
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Top-Left Scene Index */}
          <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-20 bg-[#1C1917]/88 text-[#FFFDF7] px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-md sm:rounded-lg text-[10px] sm:text-xs font-mono tracking-tight flex items-center gap-2 border border-white/15">
            <span className="text-[#FFD23F] font-bold">{activeTitle}</span>
          </div>

          {/* Initial Launch Overlay */}
          {!hasStartedOnce && (
            <div className="absolute inset-0 z-30 bg-[#1C1917]/48 backdrop-blur-[2px] flex flex-col items-center justify-center p-3 sm:p-6 text-center">
              <motion.button
                type="button"
                onClick={handleTogglePlay}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="group flex items-center gap-2 sm:gap-3 bg-[#FFD23F] hover:bg-[#ffe066] text-[#1C1917] font-display font-extrabold text-sm sm:text-2xl px-4 py-2.5 sm:px-7 sm:py-4 rounded-xl sm:rounded-2xl border-[2.5px] sm:border-[3px] border-[#1C1917] shadow-[4px_4px_0px_#1C1917] sm:shadow-[6px_6px_0px_#1C1917] cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4 sm:w-6 sm:h-6 fill-[#1C1917]" />
                <span>{t.stage.overlay.playButton}</span>
              </motion.button>
              <p className="mt-2.5 sm:mt-4 text-[10px] sm:text-sm font-semibold text-[#FFFDF7] bg-[#1C1917]/85 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-lg">
                {t.stage.overlay.helperText}
              </p>
            </div>
          )}
          </div>

          {/* Live Subtitle Banner: compact & lower below the stage on mobile, floating bottom overlay on sm+ */}
          <div className="px-2.5 pt-2 sm:p-0 sm:absolute sm:bottom-3 sm:left-1/2 sm:-translate-x-1/2 sm:z-20 sm:w-[92%] sm:max-w-2xl">
            <div className="bg-[#FFFDF7] border-2 sm:border-[3px] border-[#1C1917] shadow-[2px_2px_0px_#1C1917] sm:shadow-[4px_4px_0px_#1C1917] rounded-lg sm:rounded-xl px-2.5 py-1 sm:px-4 sm:py-2 text-center">
              <p className="text-[10px] sm:text-sm md:text-base font-bold text-[#1C1917] leading-tight sm:leading-snug">
                {mode === 'example' && exampleBeat.speaker && (
                  <span
                    className="inline-block mr-1.5 sm:mr-2 px-1 sm:px-1.5 py-0 sm:py-0.5 rounded text-[9px] sm:text-[11px] font-mono font-extrabold uppercase tracking-wider border border-[#1C1917]"
                    style={{ backgroundColor: exampleBeat.speaker.color }}
                  >
                    {t.stage.speakers[exampleBeat.speaker.name]}
                  </span>
                )}
                {activeCaption}
              </p>
            </div>
          </div>
        </div>

        {/* Scrubbable Progress Bar (60fps GPU scaleX) */}
        <div className="bg-[#1C1917] px-4 pt-3 pb-1">
          <div
            ref={progressBarRef}
            onClick={handleScrub}
            role="slider"
            aria-label="Cartoon timeline"
            aria-valuemin={0}
            aria-valuemax={Math.round(totalDurationMs / 1000)}
            tabIndex={0}
            className="relative h-2.5 w-full bg-white/15 rounded-full overflow-hidden cursor-pointer"
          >
            <motion.div
              className="h-full w-full origin-left bg-[#FFD23F]"
              style={{
                scaleX: progressScaleX,
                willChange: 'transform',
              }}
            />
            {activeItems.slice(1).map((item) => (
              <div
                key={item.id}
                className="absolute top-0 bottom-0 w-0.5 bg-[#1C1917] pointer-events-none"
                style={{
                  left: `${(item.startMs / totalDurationMs) * 100}%`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Broadcast Transport Controls */}
        <div className="bg-[#1C1917] text-[#FFFDF7] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FFD23F] text-[#1C1917] font-bold text-xs sm:text-sm hover:bg-[#ffe066] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 fill-[#1C1917]" />
                  <span>{t.stage.controls.pause}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-[#1C1917]" />
                  <span>{t.stage.controls.play}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              aria-label={t.stage.controls.restart}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">{t.stage.controls.restart}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={
                muted ? t.stage.controls.soundOn : t.stage.controls.muted
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-[#FF5A36]" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#2EE59D]" />
              )}
              <span className="hidden sm:inline">
                {muted ? t.stage.controls.muted : t.stage.controls.soundOn}
              </span>
            </button>
          </div>

          {/* Scene Quick-Jump Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {activeItems.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJumpIndex(idx)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#00D2FF] text-[#1C1917]'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  {item.number}
                </button>
              );
            })}
          </div>

          {/* Speed, Timecode & Fullscreen */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSpeed((s) => (s === 1 ? 1.25 : 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title={t.stage.controls.speedTitle}
            >
              <Zap className="w-3.5 h-3.5 text-[#FFD23F]" />
              <span>{speed}x</span>
            </button>

            <span
              ref={timeLabelRef}
              className="text-xs font-mono tabular-nums text-white/75 hidden md:inline"
            >
              {initialTimeText}
            </span>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={
                isFullscreen
                  ? t.stage.controls.exitFullscreen
                  : t.stage.controls.enterFullscreen
              }
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
