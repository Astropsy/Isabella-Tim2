import React from 'react';
import { motion } from 'motion/react';

export const IsabellaSprite: React.FC<{
  mood?: 'curious' | 'shocked' | 'happy' | 'laughing';
  prop?: 'screwdriver' | 'toothbrush' | 'none';
  className?: string;
}> = ({ mood = 'happy', prop = 'none', className = 'w-44 h-52' }) => {
  return (
    <svg
      viewBox="0 0 220 260"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Isabella cartoon character"
    >
      {/* Back curly brown hair */}
      <path
        d="M52 92 C34 96, 30 124, 45 138 C35 152, 46 172, 68 168 L152 168 C174 172, 185 152, 175 138 C190 124, 186 96, 168 92 Z"
        fill="#4E2A1A"
        stroke="#1C1917"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* Legs & Shoes */}
      <rect x="78" y="200" width="22" height="36" rx="9" fill="#F2AA5E" stroke="#1C1917" strokeWidth="4" />
      <rect x="120" y="200" width="22" height="36" rx="9" fill="#F2AA5E" stroke="#1C1917" strokeWidth="4" />
      {/* Socks */}
      <rect x="78" y="220" width="22" height="14" fill="#FFFDF7" stroke="#1C1917" strokeWidth="4" />
      <rect x="120" y="220" width="22" height="14" fill="#FFFDF7" stroke="#1C1917" strokeWidth="4" />
      {/* Red Sneakers */}
      <path
        d="M68 234 H103 C106 234 108 248 100 248 H66 C60 248 61 234 68 234 Z"
        fill="#FF5A36"
        stroke="#1C1917"
        strokeWidth="4"
      />
      <path
        d="M117 234 H152 C159 234 160 248 154 248 H120 C112 248 114 234 117 234 Z"
        fill="#FF5A36"
        stroke="#1C1917"
        strokeWidth="4"
      />

      {/* Teal Shorts */}
      <path
        d="M72 178 H148 L154 208 H115 L110 194 L105 208 H66 Z"
        fill="#1E6B6B"
        stroke="#1C1917"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* Coral T-Shirt */}
      <path
        d="M66 128 L44 150 L62 164 L70 156 L70 182 H150 L150 156 L158 164 L176 150 L154 128 Z"
        fill="#FF5A36"
        stroke="#1C1917"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* Left Arm */}
      <path
        d="M52 154 C42 168, 42 184, 52 190 C60 194, 68 184, 66 168"
        fill="#F2AA5E"
        stroke="#1C1917"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Right Arm (raised if holding prop) */}
      <path
        d={
          prop !== 'none'
            ? 'M168 152 C188 144, 198 122, 186 112 C178 106, 168 118, 164 134'
            : 'M168 154 C178 168, 178 184, 168 190 C160 194, 152 184, 154 168'
        }
        fill="#F2AA5E"
        stroke="#1C1917"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Screwdriver Prop */}
      {prop === 'screwdriver' && (
        <g transform="translate(178, 72) rotate(16)">
          <rect x="7" y="0" width="6" height="28" rx="2" fill="#CBD5E1" stroke="#1C1917" strokeWidth="3" />
          <rect x="3" y="26" width="14" height="24" rx="5" fill="#FF5A36" stroke="#1C1917" strokeWidth="3.5" />
        </g>
      )}

      {/* Toothbrush Prop */}
      {prop === 'toothbrush' && (
        <g transform="translate(154, 96) rotate(-28)">
          <rect x="0" y="6" width="46" height="8" rx="4" fill="#2EE59D" stroke="#1C1917" strokeWidth="3" />
          <rect x="2" y="0" width="14" height="8" rx="2" fill="#FFFDF7" stroke="#1C1917" strokeWidth="2.5" />
        </g>
      )}

      {/* Head */}
      <circle cx="110" cy="88" r="50" fill="#F2AA5E" stroke="#1C1917" strokeWidth="4.5" />

      {/* Ears */}
      <circle cx="58" cy="92" r="10" fill="#F2AA5E" stroke="#1C1917" strokeWidth="4" />
      <circle cx="162" cy="92" r="10" fill="#F2AA5E" stroke="#1C1917" strokeWidth="4" />

      {/* Front Hair Bangs */}
      <path
        d="M58 84 C58 44, 92 32, 122 36 C152 40, 164 62, 162 84 C150 74, 140 60, 124 66 C112 52, 92 68, 82 58 C70 74, 64 78, 58 84 Z"
        fill="#4E2A1A"
        stroke="#1C1917"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* Eyes */}
      {mood === 'laughing' ? (
        <>
          <path d="M80 86 Q90 74 100 86" stroke="#1C1917" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M120 86 Q130 74 140 86" stroke="#1C1917" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="90" cy="84" rx="11" ry="13" fill="#FFFDF7" stroke="#1C1917" strokeWidth="3.5" />
          <ellipse cx="130" cy="84" rx="11" ry="13" fill="#FFFDF7" stroke="#1C1917" strokeWidth="3.5" />
          <circle cx={mood === 'curious' ? 93 : 91} cy="85" r="5.5" fill="#1C1917" />
          <circle cx={mood === 'curious' ? 133 : 131} cy="85" r="5.5" fill="#1C1917" />
          <circle cx="89" cy="82" r="2" fill="#FFFDF7" />
          <circle cx="129" cy="82" r="2" fill="#FFFDF7" />
        </>
      )}

      {/* Eyebrows */}
      <path d="M78 66 Q90 61 99 66" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M121 66 Q130 61 142 66" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />

      {/* Nose */}
      <path d="M108 94 Q115 98 108 103" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Mouth */}
      {mood === 'shocked' && (
        <ellipse cx="110" cy="116" rx="12" ry="10" fill="#63171B" stroke="#1C1917" strokeWidth="3.5" />
      )}
      {mood === 'curious' && (
        <path d="M98 115 Q110 111 120 116" stroke="#1C1917" strokeWidth="4" strokeLinecap="round" />
      )}
      {(mood === 'happy' || mood === 'laughing') && (
        <path
          d="M92 110 Q110 128 128 110 Z"
          fill="#FFFDF7"
          stroke="#1C1917"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

export const TimSprite: React.FC<{
  eyeMode?: 'normal' | 'happy' | 'zap' | 'dim';
  label?: boolean;
  className?: string;
}> = ({ eyeMode = 'normal', label = true, className = 'w-40 h-52' }) => {
  return (
    <svg
      viewBox="0 0 200 260"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="T.I.M. the Robot"
    >
      {/* Antenna */}
      <line x1="100" y1="38" x2="100" y2="16" stroke="#1C1917" strokeWidth="5" strokeLinecap="round" />
      <circle
        cx="100"
        cy="14"
        r="9"
        fill={eyeMode === 'zap' ? '#FFD23F' : '#00D2FF'}
        stroke="#1C1917"
        strokeWidth="4"
      />

      {/* Side Ear Dials */}
      <rect x="24" y="64" width="16" height="32" rx="7" fill="#5D8C86" stroke="#1C1917" strokeWidth="4" />
      <rect x="160" y="64" width="16" height="32" rx="7" fill="#5D8C86" stroke="#1C1917" strokeWidth="4" />

      {/* Head Shell */}
      <rect x="36" y="38" width="128" height="86" rx="34" fill="#88B2AC" stroke="#1C1917" strokeWidth="5" />

      {/* Screen Visor */}
      <rect x="50" y="52" width="100" height="58" rx="22" fill="#17252A" stroke="#1C1917" strokeWidth="4" />

      {/* Glowing Eyes */}
      {eyeMode === 'happy' ? (
        <>
          <path d="M68 78 Q78 65 88 78" stroke="#00D2FF" strokeWidth="6" strokeLinecap="round" />
          <path d="M112 78 Q122 65 132 78" stroke="#00D2FF" strokeWidth="6" strokeLinecap="round" />
        </>
      ) : eyeMode === 'zap' ? (
        <>
          <path d="M74 66 L86 78 L74 90" stroke="#FFD23F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M126 66 L114 78 L126 90" stroke="#FFD23F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <ellipse
            cx="78"
            cy="77"
            rx="10"
            ry="13"
            fill={eyeMode === 'dim' ? '#3B82F6' : '#00D2FF'}
            stroke="#FFFDF7"
            strokeWidth="2"
          />
          <ellipse
            cx="122"
            cy="77"
            rx="10"
            ry="13"
            fill={eyeMode === 'dim' ? '#3B82F6' : '#00D2FF'}
            stroke="#FFFDF7"
            strokeWidth="2"
          />
        </>
      )}

      {/* Digital Smile */}
      <path d="M84 95 Q100 105 116 95" stroke="#00D2FF" strokeWidth="4.5" strokeLinecap="round" />

      {/* Neck */}
      <rect x="86" y="124" width="28" height="12" fill="#475569" stroke="#1C1917" strokeWidth="4" />

      {/* Left & Right Arms */}
      <path
        d="M52 146 C30 152, 24 178, 36 196"
        stroke="#88B2AC"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M52 146 C30 152, 24 178, 36 196"
        stroke="#1C1917"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="36" cy="198" r="10" fill="#5D8C86" stroke="#1C1917" strokeWidth="4" />

      <path
        d="M148 146 C170 152, 178 134, 170 116"
        stroke="#88B2AC"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M148 146 C170 152, 178 134, 170 116"
        stroke="#1C1917"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="170" cy="114" r="10" fill="#5D8C86" stroke="#1C1917" strokeWidth="4" />

      {/* Torso */}
      <rect x="54" y="136" width="92" height="72" rx="22" fill="#88B2AC" stroke="#1C1917" strokeWidth="5" />

      {/* Pulsing Chest Core */}
      <circle cx="100" cy="168" r="22" fill="#17252A" stroke="#1C1917" strokeWidth="4" />
      <circle cx="100" cy="168" r="14" fill="#00D2FF" opacity="0.85" />
      {label && (
        <text
          x="100"
          y="201"
          textAnchor="middle"
          fill="#1C1917"
          fontSize="12"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
        >
          T.I.M.
        </text>
      )}

      {/* Legs & Boots */}
      <rect x="68" y="208" width="18" height="28" rx="6" fill="#5D8C86" stroke="#1C1917" strokeWidth="4" />
      <rect x="114" y="208" width="18" height="28" rx="6" fill="#5D8C86" stroke="#1C1917" strokeWidth="4" />
      <path d="M56 236 H92 C95 236 95 250 88 250 H56 C50 250 50 236 56 236 Z" fill="#5D8C86" stroke="#1C1917" strokeWidth="4" />
      <path d="M108 236 H144 C150 236 150 250 144 250 H112 C105 250 105 236 108 236 Z" fill="#5D8C86" stroke="#1C1917" strokeWidth="4" />
    </svg>
  );
};

export const MrQuestSprite: React.FC<{ className?: string }> = ({
  className = 'w-40 h-44',
}) => (
  <svg viewBox="0 0 200 220" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Legs leaping in air */}
    <path d="M76 154 L44 184" stroke="#5C4033" strokeWidth="18" strokeLinecap="round" />
    <path d="M124 154 L158 176" stroke="#5C4033" strokeWidth="18" strokeLinecap="round" />
    {/* Sweater Vest Body */}
    <rect x="64" y="100" width="72" height="62" rx="18" fill="#E09F3E" stroke="#1C1917" strokeWidth="4.5" />
    {/* White Shirt Collar & Red Tie */}
    <polygon points="84,100 116,100 100,118" fill="#FFFDF7" stroke="#1C1917" strokeWidth="3.5" />
    <polygon points="95,114 105,114 108,144 100,152 92,144" fill="#FF5A36" stroke="#1C1917" strokeWidth="3" />
    {/* Arms thrown up */}
    <path d="M64 114 L32 90" stroke="#E09F3E" strokeWidth="16" strokeLinecap="round" />
    <circle cx="28" cy="86" r="10" fill="#F2AA5E" stroke="#1C1917" strokeWidth="4" />
    <path d="M136 114 L168 88" stroke="#E09F3E" strokeWidth="16" strokeLinecap="round" />
    <circle cx="172" cy="84" r="10" fill="#F2AA5E" stroke="#1C1917" strokeWidth="4" />
    {/* Head */}
    <circle cx="100" cy="64" r="38" fill="#F2AA5E" stroke="#1C1917" strokeWidth="4.5" />
    {/* Brown Hair */}
    <path
      d="M64 56 C62 24, 108 16, 132 32 C142 40, 140 54, 134 56 C120 42, 82 42, 64 56 Z"
      fill="#6B3E26"
      stroke="#1C1917"
      strokeWidth="4"
    />
    {/* Wide Eyes */}
    <circle cx="86" cy="58" r="8" fill="#FFFDF7" stroke="#1C1917" strokeWidth="3" />
    <circle cx="114" cy="58" r="8" fill="#FFFDF7" stroke="#1C1917" strokeWidth="3" />
    <circle cx="86" cy="58" r="3.5" fill="#1C1917" />
    <circle cx="114" cy="58" r="3.5" fill="#1C1917" />
    {/* Iconic Big Mustache */}
    <path
      d="M72 78 C82 68, 95 72, 100 78 C105 72, 118 68, 128 78 C118 86, 106 84, 100 81 C94 84, 82 86, 72 78 Z"
      fill="#4E2A1A"
      stroke="#1C1917"
      strokeWidth="3.5"
    />
    {/* Flying Chalk */}
    <rect x="14" y="64" width="16" height="6" rx="2" transform="rotate(-24 14 64)" fill="#FFFDF7" stroke="#1C1917" strokeWidth="2.5" />
  </svg>
);

export const AlarmClockSprite: React.FC<{ className?: string }> = ({
  className = 'w-32 h-32',
}) => (
  <svg viewBox="0 0 150 150" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Bells */}
    <circle cx="34" cy="34" r="16" fill="#FFD23F" stroke="#1C1917" strokeWidth="4.5" />
    <circle cx="116" cy="34" r="16" fill="#FFD23F" stroke="#1C1917" strokeWidth="4.5" />
    <rect x="70" y="14" width="10" height="16" rx="3" fill="#CBD5E1" stroke="#1C1917" strokeWidth="3.5" />
    {/* Clock Body */}
    <circle cx="75" cy="82" r="50" fill="#FF5A36" stroke="#1C1917" strokeWidth="5" />
    <circle cx="75" cy="82" r="38" fill="#FFFDF7" stroke="#1C1917" strokeWidth="4" />
    {/* Tiny Musician Notes Inside */}
    <path d="M58 94 V72 L72 68 V90" stroke="#1C1917" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="54" cy="94" r="5" fill="#1C1917" />
    <circle cx="68" cy="90" r="5" fill="#1C1917" />
    <path d="M88 88 V66 L102 62 V84" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="84" cy="88" r="5" fill="#2563EB" />
    <circle cx="98" cy="84" r="5" fill="#2563EB" />
  </svg>
);

export const IceCreamConeSprite: React.FC<{
  scoopColor: string;
  mood: 'happy' | 'surprised' | 'melted';
  className?: string;
}> = ({ scoopColor, mood, className = 'w-20 h-28' }) => (
  <svg viewBox="0 0 100 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="24,68 76,68 50,132" fill="#D97706" stroke="#1C1917" strokeWidth="4" strokeLinejoin="round" />
    <path
      d="M20 66 C14 40, 32 16, 50 16 C68 16, 86 40, 80 66 C74 74, 62 72, 56 68 C48 76, 36 74, 28 68 C24 72, 22 70, 20 66 Z"
      fill={scoopColor}
      stroke="#1C1917"
      strokeWidth="4"
    />
    {mood === 'happy' && (
      <>
        <path d="M34 45 Q40 38 46 45" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M54 45 Q60 38 66 45" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M40 54 Q50 64 60 54 Z" fill="#1C1917" />
      </>
    )}
    {mood === 'surprised' && (
      <>
        <circle cx="40" cy="43" r="4.5" fill="#1C1917" />
        <circle cx="60" cy="43" r="4.5" fill="#1C1917" />
        <circle cx="50" cy="56" r="6" fill="#1C1917" />
      </>
    )}
    {mood === 'melted' && (
      <>
        <circle cx="40" cy="43" r="4" fill="#1C1917" />
        <circle cx="60" cy="43" r="4" fill="#1C1917" />
        <path d="M40 58 Q50 50 60 58" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
      </>
    )}
  </svg>
);

export const PuppySprite: React.FC<{ className?: string }> = ({
  className = 'w-28 h-24',
}) => (
  <svg viewBox="0 0 140 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Body */}
    <ellipse cx="78" cy="76" rx="34" ry="22" fill="#F59E0B" stroke="#1C1917" strokeWidth="4" />
    {/* Tail */}
    <path d="M110 68 Q128 50 124 38" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" />
    <path d="M110 68 Q128 50 124 38" stroke="#1C1917" strokeWidth="4" strokeLinecap="round" />
    {/* Floppy tripping ears */}
    <ellipse cx="26" cy="56" rx="12" ry="24" transform="rotate(24 26 56)" fill="#78350F" stroke="#1C1917" strokeWidth="4" />
    {/* Head */}
    <circle cx="46" cy="58" r="24" fill="#F59E0B" stroke="#1C1917" strokeWidth="4" />
    <ellipse cx="64" cy="56" rx="11" ry="22" transform="rotate(-18 64 56)" fill="#78350F" stroke="#1C1917" strokeWidth="4" />
    {/* Eyes & Nose */}
    <circle cx="38" cy="52" r="4.5" fill="#1C1917" />
    <circle cx="52" cy="52" r="4.5" fill="#1C1917" />
    <ellipse cx="42" cy="62" rx="5.5" ry="4" fill="#1C1917" />
    <path d="M37 70 Q44 76 51 70" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" />
    {/* Paws */}
    <ellipse cx="46" cy="96" rx="10" ry="7" fill="#F59E0B" stroke="#1C1917" strokeWidth="3.5" />
    <ellipse cx="96" cy="94" rx="10" ry="7" fill="#F59E0B" stroke="#1C1917" strokeWidth="3.5" />
  </svg>
);

export const ComicBurst: React.FC<{
  word: string;
  bg: string;
  fg: string;
  rotate?: number;
  scale?: number;
  onClick?: () => void;
}> = ({ word, bg, fg, rotate = 0, scale = 1, onClick }) => {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ scale: 0, rotate: rotate - 18, opacity: 0 }}
      animate={{
        scale: [0, scale * 1.24, scale * 0.94, scale],
        rotate: [rotate - 18, rotate + 6, rotate],
        opacity: 1,
      }}
      exit={{ scale: 0.4, opacity: 0 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: scale * 1.08 }}
      whileTap={{ scale: scale * 0.92 }}
      className="relative cursor-pointer select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1C1917]"
      style={{ transformOrigin: 'center' }}
    >
      <div
        className="relative px-3.5 py-2 sm:px-6 sm:py-3.5 font-display font-extrabold tracking-tight text-xs sm:text-lg md:text-2xl uppercase border-[2.5px] sm:border-[3px] border-[#1C1917] shadow-[3px_3px_0px_#1C1917] sm:shadow-[4px_4px_0px_#1C1917]"
        style={{
          backgroundColor: bg,
          color: fg,
          clipPath:
            'polygon(4% 12%, 18% 0%, 34% 10%, 52% 0%, 68% 11%, 86% 2%, 96% 18%, 100% 42%, 93% 62%, 100% 84%, 84% 96%, 64% 89%, 48% 100%, 30% 90%, 12% 98%, 2% 80%, 7% 56%, 0% 34%)',
        }}
      >
        <span className="drop-shadow-[1px_1px_0px_rgba(0,0,0,0.18)] whitespace-nowrap">
          {word}
        </span>
      </div>
    </motion.button>
  );
};
