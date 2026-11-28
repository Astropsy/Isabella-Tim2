import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Volume2 } from 'lucide-react';
import { cartoonAudio, type SfxId } from '../audio/cartoonSynth';
import { SERIES_EPISODES, type SeriesEpisode } from '../data/clipTimeline';
import { useLanguage } from '../i18n/LanguageContext';

interface SoundPad {
  id: SfxId;
  word: string;
  cue: string;
  bg: string;
  fg: string;
}

const SOUND_PADS: SoundPad[] = [
  { id: 'tickTock', word: 'TICK-TOCK!', cue: 'Alarm Clock', bg: '#FFFDF7', fg: '#1C1917' },
  { id: 'beepWhirrClick', word: 'BEEP-WHIRR!', cue: 'Closet Hatch', bg: '#FFD23F', fg: '#1C1917' },
  { id: 'robotHello', word: 'CHIRP-DING!', cue: 'T.I.M. Voice', bg: '#00D2FF', fg: '#1C1917' },
  { id: 'boing', word: 'BOING!', cue: 'Spring Jump', bg: '#FF5A36', fg: '#FFFDF7' },
  { id: 'zip', word: 'ZIP-ZOOM!', cue: 'Backpack Zip', bg: '#2EE59D', fg: '#1C1917' },
  { id: 'boomSplat', word: 'KRA-BOOM!', cue: 'Robo-Pedia', bg: '#2563EB', fg: '#FFFDF7' },
  { id: 'whoosh', word: 'WHOOSH!', cue: 'Slide Rush', bg: '#00D2FF', fg: '#1C1917' },
  { id: 'bonk', word: 'BONK!', cue: 'Puppy Trip', bg: '#FFD23F', fg: '#1C1917' },
];

const ISABELLA_FRAMES = [
  { src: '/assets/book/page-05.png', alt: 'Isabella examining a remote control and alarm clock' },
  { src: '/assets/book/page-13.png', alt: 'Isabella surprised with her toothbrush asking Tim?' },
  { src: '/assets/book/page-49.png', alt: 'Isabella laughing while sliding down the playground slide' },
];

const TIM_FRAMES = [
  { src: '/assets/book/page-11.png', alt: 'T.I.M. glowing inside the closet between board games' },
  { src: '/assets/book/page-43.png', alt: 'T.I.M. outside with a pulsing heartbeat waveform on his chest' },
  { src: '/assets/book/page-25.png', alt: 'T.I.M. enthusiastically answering 4! ROBO-PEDIA' },
];

export const OnomatopoeiaSoundboard: React.FC = () => {
  const { t } = useLanguage();
  const [activePad, setActivePad] = useState<string | null>(null);

  const handleTrigger = (pad: SoundPad) => {
    cartoonAudio.unlock();
    cartoonAudio.playSfx(pad.id);
    setActivePad(pad.id);
    window.setTimeout(() => {
      setActivePad((curr) => (curr === pad.id ? null : curr));
    }, 260);
  };

  return (
    <section id="soundboard" className="py-12 border-t border-[#1C1917]/10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF5A36]">
            {t.soundboard.eyebrow}
          </p>
          <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#1C1917]">
            {t.soundboard.title}
          </h2>
        </div>
        <p className="text-sm text-[#57534E] max-w-md">
          {t.soundboard.description}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {SOUND_PADS.map((pad) => {
          const isPopping = activePad === pad.id;
          const localizedPad = t.soundboard.pads[pad.id];
          const word = localizedPad?.word ?? pad.word;
          const cue = localizedPad?.cue ?? pad.cue;
          return (
            <motion.button
              key={pad.id}
              type="button"
              onClick={() => handleTrigger(pad)}
              animate={isPopping ? { scale: [1, 1.07, 0.96, 1], rotate: [-2, 2, 0] } : {}}
              transition={{ duration: 0.22 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative text-left rounded-xl border-[2.5px] border-[#1C1917] p-4 shadow-[4px_4px_0px_#1C1917] cursor-pointer transition-transform focus:outline-none focus-visible:ring-4 focus-visible:ring-[#00D2FF]"
              style={{ backgroundColor: pad.bg, color: pad.fg }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap">
                  {word}
                </span>
                <Volume2 className="w-4 h-4 shrink-0 opacity-75 group-hover:opacity-100" />
              </div>
              <p className="mt-1.5 text-xs font-medium opacity-80">{cue}</p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};

export const SeriesEpisodesGrid: React.FC<{
  onPreviewEpisode: (sceneIndex: number, sfx: SfxId) => void;
}> = ({ onPreviewEpisode }) => {
  const { t } = useLanguage();

  return (
    <section id="episodes" className="py-12 border-t border-[#1C1917]/10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#2563EB]">
            {t.episodes.eyebrow}
          </p>
          <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#1C1917]">
            {t.episodes.title}
          </h2>
        </div>
        <p className="text-sm text-[#57534E] max-w-md">
          {t.episodes.descriptionBefore}
          <span className="font-semibold text-[#1C1917]">{t.episodes.bookTitle}</span>
          {t.episodes.descriptionAfter}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SERIES_EPISODES.map((ep: SeriesEpisode) => {
          const localizedEp = t.episodes.items[ep.id];
          const number = localizedEp?.number ?? ep.number;
          const title = localizedEp?.title ?? ep.title;
          const runtime = localizedEp?.runtime ?? ep.runtime;
          const theme = localizedEp?.theme ?? ep.theme;
          const hook = localizedEp?.hook ?? ep.hook;
          return (
            <article
              key={ep.id}
              className="flex flex-col justify-between bg-white rounded-2xl border-[2.5px] border-[#1C1917] shadow-[5px_5px_0px_#1C1917] overflow-hidden"
            >
              <div>
                {/* Original Book Illustration Frame */}
                <div className="aspect-[4/3] w-full overflow-hidden border-b-[2.5px] border-[#1C1917] bg-[#B86E14]">
                  <img
                    src={ep.coverImage}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 pb-0">
                  {/* Zero-pill metadata */}
                  <div className="flex items-center gap-2 text-xs font-medium text-[#57534E]">
                    <span className="font-mono font-bold text-[#1C1917]">{number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{runtime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{theme}</span>
                  </div>

                  <h3 className="mt-2 font-display font-extrabold text-xl tracking-tight text-[#1C1917]">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                    {hook}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-4 mt-4 border-t border-[#1C1917]/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onPreviewEpisode(ep.jumpToSceneIndex, ep.leadSfx)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-[#1C1917] border-2 border-[#1C1917] shadow-[2px_2px_0px_#1C1917] hover:translate-x-[1px] hover:translate-y-[1px] transition-transform cursor-pointer whitespace-nowrap shrink-0"
                  style={{ backgroundColor: ep.accent }}
                >
                  <Play className="w-3.5 h-3.5 fill-[#1C1917]" />
                  <span>{t.episodes.previewButton}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export const CastSpotlight: React.FC = () => {
  const { t } = useLanguage();
  const [isaFrame, setIsaFrame] = useState(0);
  const [timFrame, setTimFrame] = useState(0);

  const cycleIsabella = () => {
    cartoonAudio.unlock();
    cartoonAudio.playSfx('boing');
    setIsaFrame((prev) => (prev + 1) % ISABELLA_FRAMES.length);
  };

  const cycleTim = () => {
    cartoonAudio.unlock();
    cartoonAudio.playSfx('robotHello');
    setTimFrame((prev) => (prev + 1) % TIM_FRAMES.length);
  };

  return (
    <section id="characters" className="py-12 border-t border-[#1C1917]/10">
      <div className="mb-7">
        <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E6B6B]">
          {t.cast.eyebrow}
        </p>
        <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#1C1917]">
          {t.cast.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          onClick={cycleIsabella}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              cycleIsabella();
            }
          }}
          className="flex flex-col sm:flex-row items-center gap-5 bg-[#FFD23F]/25 rounded-2xl border-[2.5px] border-[#1C1917] p-5 cursor-pointer hover:bg-[#FFD23F]/35 transition-colors"
        >
          <div className="w-36 h-36 rounded-xl overflow-hidden border-[2.5px] border-[#1C1917] shadow-[3px_3px_0px_#1C1917] shrink-0 bg-[#B86E14]">
            <img
              src={ISABELLA_FRAMES[isaFrame].src}
              alt={ISABELLA_FRAMES[isaFrame].alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="text-xs font-medium text-[#57534E]">
              {t.cast.isabella.meta}
            </div>
            <h3 className="mt-1 font-display font-extrabold text-2xl text-[#1C1917]">
              {t.cast.isabella.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
              {t.cast.isabella.bio}
            </p>
          </div>
        </div>

        <div
          onClick={cycleTim}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              cycleTim();
            }
          }}
          className="flex flex-col sm:flex-row items-center gap-5 bg-[#00D2FF]/15 rounded-2xl border-[2.5px] border-[#1C1917] p-5 cursor-pointer hover:bg-[#00D2FF]/25 transition-colors"
        >
          <div className="w-36 h-36 rounded-xl overflow-hidden border-[2.5px] border-[#1C1917] shadow-[3px_3px_0px_#1C1917] shrink-0 bg-[#B86E14]">
            <img
              src={TIM_FRAMES[timFrame].src}
              alt={TIM_FRAMES[timFrame].alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="text-xs font-medium text-[#57534E]">
              {t.cast.tim.meta}
            </div>
            <h3 className="mt-1 font-display font-extrabold text-2xl text-[#1C1917]">
              {t.cast.tim.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
              {t.cast.tim.bio}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
