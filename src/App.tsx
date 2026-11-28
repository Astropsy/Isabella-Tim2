/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { cartoonAudio, type SfxId } from './audio/cartoonSynth';
import { CartoonStage, type StageMode } from './components/CartoonStage';
import {
  CastSpotlight,
  OnomatopoeiaSoundboard,
  SeriesEpisodesGrid,
} from './components/SoundboardAndEpisodes';
import { useLanguage } from './i18n/LanguageContext';
import type { SupportedLang } from './i18n/translations';

const LANG_OPTIONS: { code: SupportedLang; label: string; title: string }[] = [
  { code: 'en', label: '🇺🇸', title: 'English (EN)' },
  { code: 'es', label: '🇦🇷', title: 'Español · Argentina (ES)' },
  { code: 'pt', label: '🇧🇷', title: 'Português · Brasil (PT)' },
  { code: 'cn', label: '🇨🇳', title: '中文 · Mandarin (CN)' },
];

export default function App() {
  const { lang, setLang, t } = useLanguage();
  const [stageRequest, setStageRequest] = useState<{
    mode: StageMode;
    index: number;
    nonce: number;
  } | null>(null);

  const handleWatchFromStart = () => {
    cartoonAudio.unlock();
    cartoonAudio.playSfx('titleSlam');
    setStageRequest({ mode: 'example', index: 0, nonce: Date.now() });
    document.getElementById('clip')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePreviewEpisode = (sceneIndex: number, sfx: SfxId) => {
    cartoonAudio.unlock();
    cartoonAudio.playSfx(sfx);
    setStageRequest({
      mode: sceneIndex === 1 ? 'example' : 'intro',
      index: sceneIndex === 1 ? 0 : sceneIndex,
      nonce: Date.now(),
    });
    document.getElementById('clip')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-[#1C1917]">
      {/* Top Bar Contract: 3 zones */}
      <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-sm border-b border-[#1C1917]/12">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-6 md:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display font-extrabold text-base sm:text-xl tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            Isabella &amp; T.I.M.
          </a>

          {/* Zone 2: 4 single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#57534E]">
            <a
              href="#clip"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.navScene}
            </a>
            <a
              href="#soundboard"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.navSoundboard}
            </a>
            <a
              href="#episodes"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.navEpisodes}
            </a>
            <a
              href="#characters"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.navCharacters}
            </a>
          </nav>

          {/* Zone 3: Compact Flag Language Switcher + Primary CTA */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center bg-[#EFE6D5] border-2 border-[#1C1917] rounded-lg p-0.5"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    title={opt.title}
                    aria-label={opt.title}
                    aria-pressed={active}
                    className={`px-1 sm:px-1.5 py-0.5 rounded text-sm sm:text-base leading-none transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1C1917] shadow-sm'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <span aria-hidden="true">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleWatchFromStart}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-[#FF5A36] hover:bg-[#e84b28] text-[#FFFDF7] font-bold text-xs sm:text-sm border-2 border-[#1C1917] shadow-[2px_2px_0px_#1C1917] sm:shadow-[3px_3px_0px_#1C1917] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-[#FFFDF7]" />
              <span className="sm:hidden">{t.header.playCtaShort}</span>
              <span className="hidden sm:inline">{t.header.playCta}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero & Main Animated Cartoon Stage */}
        <section id="clip" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10 pb-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF5A36]">
                {t.hero.eyebrow}
              </p>
              <h1
                className="mt-1.5 font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#1C1917] leading-[1.05]"
                style={{ textWrap: 'balance' }}
              >
                {t.hero.headline}
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#44403C] max-w-md leading-relaxed">
              {t.hero.descriptionBefore}
              <span className="font-semibold text-[#1C1917]">{t.hero.bookName}</span>
              {t.hero.descriptionAfter}
            </p>
          </div>

          <CartoonStage selectedRequest={stageRequest} />
        </section>

        {/* Playful Marquee Divider */}
        <div
          className="border-y-[2.5px] border-[#1C1917] bg-[#FFD23F] py-2.5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="flex whitespace-nowrap animate-marquee font-display font-extrabold text-sm sm:text-base tracking-wide text-[#1C1917] uppercase">
            <span className="mx-6">{t.marquee}</span>
            <span className="mx-6">{t.marquee}</span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <OnomatopoeiaSoundboard />
          <SeriesEpisodesGrid onPreviewEpisode={handlePreviewEpisode} />
          <CastSpotlight />
        </div>
      </main>

      <footer className="border-t border-[#1C1917]/12 bg-[#FFFDF7] py-8 mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E]">
          <p>
            {t.footer.basedOn}{' '}
            <a
              href="https://www.amazon.com/dp/1067085106"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1C1917] underline decoration-[#FF5A36]/60 underline-offset-4 hover:text-[#FF5A36] hover:decoration-[#FF5A36] transition-colors"
            >
              {t.footer.bookLinkText}
              <ExternalLink
                className="inline w-3 h-3 ml-1 -mt-0.5"
                aria-hidden="true"
              />
            </a>
          </p>
          <p className="font-mono">{t.footer.tagline}</p>
        </div>
      </footer>
    </div>
  );
}
