import React from 'react';
import { motion } from 'motion/react';

export interface PuppetProps {
  facing?: 'left' | 'right';
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

const GPU_TRANSFORM_HINT: React.CSSProperties = {
  willChange: 'transform',
};

// Hoisted animation configs for WalkingIsabellaPuppet
const ISA_WALK_SHADOW = {
  walk: { scaleX: [0.92, 1.06, 0.92], opacity: [0.35, 0.45, 0.35] },
  cheer: { scaleX: [1, 0.82, 1], opacity: [0.42, 0.28, 0.42] },
  idle: { scaleX: 1, opacity: 0.4 },
};
const ISA_WALK_SHADOW_TX = {
  walk: { repeat: Infinity, duration: 0.56 },
  cheer: { repeat: Infinity, duration: 0.65 },
  idle: { repeat: Infinity, duration: 0.65 },
};

const ISA_WALK_BODY = {
  walk: { y: [0, -10, 0, -10, 0], rotate: [-1.2, 1.2, -1.2] },
  cheer: { y: [0, -18, 0], rotate: [-2.5, 2.5, -2.5] },
  idle: { y: [0, -3, 0], rotate: 0 },
};
const ISA_WALK_BODY_TX = {
  walk: { repeat: Infinity, duration: 0.58, ease: 'easeInOut' as const },
  cheer: { repeat: Infinity, duration: 0.6, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' as const },
};

const ISA_WALK_LEG_B = {
  walk: { rotate: [-18, 22, -18] },
  cheer: { rotate: [-6, 8, -6] },
  idle: { rotate: 6 },
};
const ISA_WALK_LEG_F = {
  walk: { rotate: [20, -20, 20] },
  cheer: { rotate: [8, -8, 8] },
  idle: { rotate: -6 },
};
const ISA_WALK_LEG_TX = {
  walk: { repeat: Infinity, duration: 0.58, ease: 'easeInOut' as const },
  cheer: { repeat: Infinity, duration: 0.6, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 0.6, ease: 'easeInOut' as const },
};

const ISA_WALK_ARM = {
  walk: { rotate: [-22, 16, -22] },
  cheer: { rotate: [-38, -14, -38] },
  idle: { rotate: [-4, 4, -4] },
};
const ISA_WALK_ARM_TX = {
  walk: { repeat: Infinity, duration: 0.58, ease: 'easeInOut' as const },
  cheer: { repeat: Infinity, duration: 0.48, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' as const },
};

const ISA_WALK_HEAD = {
  walk: { rotate: [-2.5, 2.5, -2.5], y: [0, -3, 0] },
  cheer: { rotate: [-4, 5, -4], y: [0, -5, 0] },
  idle: { rotate: [-1.5, 2, -1.5], y: 0 },
};
const ISA_WALK_HEAD_TX = {
  walk: { repeat: Infinity, duration: 0.58, ease: 'easeInOut' as const },
  cheer: { repeat: Infinity, duration: 1.2, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 1.2, ease: 'easeInOut' as const },
};

// Hoisted animation configs for StandingIsabellaPuppet
const ISA_STAND_BODY = {
  talk: { y: [0, -7, 0, -5, 0] },
  wave: { y: [0, -4, 0] },
  idle: { y: [0, -4, 0] },
};
const ISA_STAND_BODY_TX = {
  talk: { repeat: Infinity, duration: 0.65, ease: 'easeInOut' as const },
  wave: { repeat: Infinity, duration: 1.4, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 1.4, ease: 'easeInOut' as const },
};

const ISA_STAND_ARM = {
  wave: { rotate: [-14, 16, -10, 14, -14] },
  talk: { rotate: [-14, 16, -10, 14, -14] },
  idle: { rotate: [-3, 3, -3] },
};
const ISA_STAND_ARM_TX = {
  wave: { repeat: Infinity, duration: 0.72, ease: 'easeInOut' as const },
  talk: { repeat: Infinity, duration: 0.72, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 1.6, ease: 'easeInOut' as const },
};

const ISA_STAND_HEAD = {
  talk: { rotate: [-3, 4.5, -2.5, 3, -3], y: [0, -4, 0] },
  wave: { rotate: [-2, 2.5, -2], y: 0 },
  idle: { rotate: [-2, 2.5, -2], y: 0 },
};
const ISA_STAND_HEAD_TX = {
  repeat: Infinity,
  duration: 1.0,
  ease: 'easeInOut' as const,
};

// Hoisted animation configs for TimPuppet
const TIM_SHADOW_ACTIVE = {
  scaleX: [0.9, 1.08, 0.9],
  opacity: [0.35, 0.48, 0.35],
};
const TIM_SHADOW_IDLE = { scaleX: 1, opacity: 0.42 };
const TIM_SHADOW_TX = { repeat: Infinity, duration: 0.56 };

const TIM_BODY = {
  walk: { y: [0, -11, 0, -11, 0], rotate: [-1.5, 1.5, -1.5] },
  dance: { y: [0, -16, 0, -12, 0], rotate: [-3.5, 3.5, -3.5] },
  wave: { y: [0, -6, 0], rotate: 0 },
  talk: { y: [0, -6, 0], rotate: 0 },
  idle: { y: [0, -3, 0], rotate: 0 },
};
const TIM_BODY_TX = {
  walk: { repeat: Infinity, duration: 0.56, ease: 'easeInOut' as const },
  dance: { repeat: Infinity, duration: 0.56, ease: 'easeInOut' as const },
  wave: { repeat: Infinity, duration: 1.2, ease: 'easeInOut' as const },
  talk: { repeat: Infinity, duration: 1.2, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 1.2, ease: 'easeInOut' as const },
};

const TIM_LEG_L = {
  walk: { rotate: [-22, 20, -22] },
  dance: { rotate: [-12, 14, -12] },
  wave: { rotate: 0 },
  talk: { rotate: 0 },
  idle: { rotate: 0 },
};
const TIM_LEG_R = {
  walk: { rotate: [20, -22, 20] },
  dance: { rotate: [14, -12, 14] },
  wave: { rotate: 0 },
  talk: { rotate: 0 },
  idle: { rotate: 0 },
};
const TIM_LEG_TX = {
  repeat: Infinity,
  duration: 0.56,
  ease: 'easeInOut' as const,
};

const TIM_ARM_R = {
  wave: { rotate: [-12, 26, -12] },
  talk: { rotate: [-12, 26, -12] },
  walk: { rotate: [-22, 20, -22] },
  dance: { rotate: [-30, 12, -30] },
  idle: { rotate: [-4, 4, -4] },
};
const TIM_ARM_R_TX = {
  wave: { repeat: Infinity, duration: 0.7, ease: 'easeInOut' as const },
  talk: { repeat: Infinity, duration: 0.7, ease: 'easeInOut' as const },
  walk: { repeat: Infinity, duration: 0.56, ease: 'easeInOut' as const },
  dance: { repeat: Infinity, duration: 0.56, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 0.7, ease: 'easeInOut' as const },
};

const TIM_ARM_L = {
  wave: { rotate: [72, 108, 68, 106, 72] },
  talk: { rotate: [72, 108, 68, 106, 72] },
  walk: { rotate: [20, -22, 20] },
  dance: { rotate: [55, 95, 55] },
  idle: { rotate: [-5, 5, -5] },
};
const TIM_ARM_L_TX = {
  wave: { repeat: Infinity, duration: 0.62, ease: 'easeInOut' as const },
  talk: { repeat: Infinity, duration: 0.62, ease: 'easeInOut' as const },
  walk: { repeat: Infinity, duration: 0.56, ease: 'easeInOut' as const },
  dance: { repeat: Infinity, duration: 0.56, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 0.62, ease: 'easeInOut' as const },
};

const TIM_HEAD = {
  wave: { rotate: [-6, 6, -4, 4, -6], y: [0, -4, 0] },
  talk: { rotate: [-6, 6, -4, 4, -6], y: [0, -4, 0] },
  walk: { rotate: [-3.5, 3.5, -3.5], y: [0, -3, 0] },
  dance: { rotate: [-3.5, 3.5, -3.5], y: [0, -3, 0] },
  idle: { rotate: [-2.5, 2.5, -2.5], y: 0 },
};
const TIM_HEAD_TX = {
  walk: { repeat: Infinity, duration: 0.56, ease: 'easeInOut' as const },
  dance: { repeat: Infinity, duration: 0.56, ease: 'easeInOut' as const },
  wave: { repeat: Infinity, duration: 1.35, ease: 'easeInOut' as const },
  talk: { repeat: Infinity, duration: 1.35, ease: 'easeInOut' as const },
  idle: { repeat: Infinity, duration: 1.35, ease: 'easeInOut' as const },
};

const TIM_CORE_ANIMATE = {
  scale: [0.85, 1.35, 0.85],
  opacity: [0.25, 0.75, 0.25],
};
const TIM_CORE_TX = { repeat: Infinity, duration: 0.9 };

const TIM_BLINK_ANIMATE = { opacity: [0, 0, 0.96, 0, 0] };
const TIM_BLINK_TX = {
  repeat: Infinity,
  duration: 2.6,
  times: [0, 0.45, 0.48, 0.51, 1],
};

/**
 * Walking Isabella assembled cleanly from Page 21 book cutouts.
 * Native illustration orientation faces RIGHT.
 */
export const WalkingIsabellaPuppet: React.FC<
  PuppetProps & {
    action?: 'walk' | 'idle' | 'cheer';
  }
> = React.memo(({ action = 'walk', facing = 'right', onClick, className = '', style }) => {
  return (
    <motion.div
      onClick={onClick}
      whileTap={{ scale: 0.94 }}
      className={`relative select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{
        aspectRatio: '900 / 1220',
        ...GPU_TRANSFORM_HINT,
        ...style,
      }}
    >
      {/* Grounded Cartoon Contact Shadow */}
      <motion.div
        animate={ISA_WALK_SHADOW[action]}
        transition={ISA_WALK_SHADOW_TX[action]}
        className="absolute bottom-[1%] left-[12%] right-[10%] h-[6.5%] rounded-full bg-[#3B230E]/45 blur-[2px] pointer-events-none"
        style={GPU_TRANSFORM_HINT}
      />

      {/* Facing Flip Wrapper */}
      <div
        className="relative w-full h-full"
        style={{
          transform: facing === 'left' ? 'scaleX(-1)' : undefined,
          transformOrigin: '50% 85%',
        }}
      >
        {/* Body Bounce Wrapper */}
        <motion.div
          animate={ISA_WALK_BODY[action]}
          transition={ISA_WALK_BODY_TX[action]}
          className="relative w-full h-full"
          style={{
            transformOrigin: '50% 85%',
            ...GPU_TRANSFORM_HINT,
          }}
        >
          {/* Back Leg */}
          <motion.img
            src="/assets/cartoon/isa_walk_leg_b.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={ISA_WALK_LEG_B[action]}
            transition={ISA_WALK_LEG_TX[action]}
            className="absolute pointer-events-none"
            style={{
              left: '0%',
              top: '72.13%',
              width: '39.44%',
              transformOrigin: '80% 12%',
              ...GPU_TRANSFORM_HINT,
            }}
          />

          {/* Front Leg */}
          <motion.img
            src="/assets/cartoon/isa_walk_leg_f.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={ISA_WALK_LEG_F[action]}
            transition={ISA_WALK_LEG_TX[action]}
            className="absolute pointer-events-none"
            style={{
              left: '41.11%',
              top: '72.13%',
              width: '45.56%',
              transformOrigin: '24% 12%',
              ...GPU_TRANSFORM_HINT,
            }}
          />

          {/* Torso + Backpack */}
          <img
            src="/assets/cartoon/isa_walk_torso.png"
            alt="Isabella walking"
            draggable={false}
            className="absolute pointer-events-none"
            style={{
              left: '0%',
              top: '35.25%',
              width: '71.11%',
            }}
          />

          {/* Front Swinging Arm */}
          <motion.img
            src="/assets/cartoon/isa_walk_arm.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={ISA_WALK_ARM[action]}
            transition={ISA_WALK_ARM_TX[action]}
            className="absolute pointer-events-none"
            style={{
              left: '52.22%',
              top: '37.30%',
              width: '47.22%',
              transformOrigin: '18% 18%',
              ...GPU_TRANSFORM_HINT,
            }}
          />

          {/* Expressive Head */}
          <motion.img
            src="/assets/cartoon/isa_walk_head.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={ISA_WALK_HEAD[action]}
            transition={ISA_WALK_HEAD_TX[action]}
            className="absolute pointer-events-none"
            style={{
              left: '11.67%',
              top: '0%',
              width: '65.00%',
              transformOrigin: '58% 88%',
              ...GPU_TRANSFORM_HINT,
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
});

WalkingIsabellaPuppet.displayName = 'WalkingIsabellaPuppet';

/**
 * Standing / Reacting Isabella assembled from Page 17 book cutouts.
 * Native illustration faces LEFT; pass facing="right" to mirror toward closet/T.I.M.
 */
export const StandingIsabellaPuppet: React.FC<
  PuppetProps & {
    action?: 'wave' | 'talk' | 'idle';
  }
> = React.memo(({ action = 'wave', facing = 'left', onClick, className = '', style }) => {
  return (
    <motion.div
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className={`relative select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{
        aspectRatio: '745 / 1170',
        ...GPU_TRANSFORM_HINT,
        ...style,
      }}
    >
      <div
        className="relative w-full h-full"
        style={{
          transform: facing === 'right' ? 'scaleX(-1)' : undefined,
          transformOrigin: '50% 90%',
        }}
      >
        <motion.div
          animate={ISA_STAND_BODY[action]}
          transition={ISA_STAND_BODY_TX[action]}
          className="relative w-full h-full"
          style={{
            transformOrigin: '50% 90%',
            ...GPU_TRANSFORM_HINT,
          }}
        >
          {/* Torso + Shorts + Left Arm on Hip */}
          <img
            src="/assets/cartoon/isa_stand_body.png"
            alt="Isabella smiling and gesturing"
            draggable={false}
            className="absolute pointer-events-none"
            style={{
              left: '19.46%',
              top: '42.31%',
              width: '77.18%',
            }}
          />

          {/* Articulated Waving Right Hand */}
          <motion.img
            src="/assets/cartoon/isa_stand_wave_arm.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={ISA_STAND_ARM[action]}
            transition={ISA_STAND_ARM_TX[action]}
            className="absolute pointer-events-none"
            style={{
              left: '0%',
              top: '44.87%',
              width: '35.57%',
              transformOrigin: '86% 78%',
              ...GPU_TRANSFORM_HINT,
            }}
          />

          {/* Expressive Smiling Head */}
          <motion.img
            src="/assets/cartoon/isa_stand_head.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={ISA_STAND_HEAD[action]}
            transition={ISA_STAND_HEAD_TX}
            className="absolute pointer-events-none"
            style={{
              left: '9.40%',
              top: '0%',
              width: '90.60%',
              transformOrigin: '45% 88%',
              ...GPU_TRANSFORM_HINT,
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
});

StandingIsabellaPuppet.displayName = 'StandingIsabellaPuppet';

/**
 * Full-Body Articulated T.I.M. Robot Puppet assembled from Page 43 book cutouts.
 * Native illustration faces forward-LEFT; pass facing="right" to mirror right.
 */
export const TimPuppet: React.FC<
  PuppetProps & {
    action?: 'walk' | 'wave' | 'talk' | 'idle' | 'dance';
  }
> = React.memo(({ action = 'idle', facing = 'left', onClick, className = '', style }) => {
  const isWalking = action === 'walk';
  const isDancing = action === 'dance';

  return (
    <motion.div
      onClick={onClick}
      whileTap={{ scale: 0.94 }}
      className={`relative select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{
        aspectRatio: '675 / 1165',
        ...GPU_TRANSFORM_HINT,
        ...style,
      }}
    >
      {/* Grounded Shadow */}
      <motion.div
        animate={isWalking || isDancing ? TIM_SHADOW_ACTIVE : TIM_SHADOW_IDLE}
        transition={TIM_SHADOW_TX}
        className="absolute bottom-[0.5%] left-[12%] right-[12%] h-[6%] rounded-full bg-[#3B230E]/45 blur-[2px] pointer-events-none"
        style={GPU_TRANSFORM_HINT}
      />

      {/* Facing Flip Wrapper */}
      <div
        className="relative w-full h-full"
        style={{
          transform: facing === 'right' ? 'scaleX(-1)' : undefined,
          transformOrigin: '50% 90%',
        }}
      >
        {/* Overall Body Bounce & Tilt */}
        <motion.div
          animate={TIM_BODY[action]}
          transition={TIM_BODY_TX[action]}
          className="relative w-full h-full"
          style={{
            transformOrigin: '50% 90%',
            ...GPU_TRANSFORM_HINT,
          }}
        >
          {/* Left Leg */}
          <motion.img
            src="/assets/cartoon/tim_leg_l.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={TIM_LEG_L[action]}
            transition={TIM_LEG_TX}
            className="absolute pointer-events-none"
            style={{
              left: '10.37%',
              top: '77.25%',
              width: '29.63%',
              transformOrigin: '62% 16%',
              ...GPU_TRANSFORM_HINT,
            }}
          />

          {/* Right Leg */}
          <motion.img
            src="/assets/cartoon/tim_leg_r.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={TIM_LEG_R[action]}
            transition={TIM_LEG_TX}
            className="absolute pointer-events-none"
            style={{
              left: '45.19%',
              top: '77.68%',
              width: '28.15%',
              transformOrigin: '42% 16%',
              ...GPU_TRANSFORM_HINT,
            }}
          />

          {/* Right Arm */}
          <motion.img
            src="/assets/cartoon/tim_arm_r.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={TIM_ARM_R[action]}
            transition={TIM_ARM_R_TX[action]}
            className="absolute pointer-events-none"
            style={{
              left: '67.41%',
              top: '51.50%',
              width: '32.59%',
              transformOrigin: '30% 14%',
              ...GPU_TRANSFORM_HINT,
            }}
          />

          {/* Torso + Pulsing Cyan Heartbeat Core */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: '21.48%',
              top: '50.64%',
              width: '56.30%',
            }}
          >
            <img
              src="/assets/cartoon/tim_torso.png"
              alt="T.I.M. the robot"
              draggable={false}
              className="w-full h-auto block"
            />
            <motion.div
              animate={TIM_CORE_ANIMATE}
              transition={TIM_CORE_TX}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: '28%',
                top: '28%',
                width: '38%',
                height: '40%',
                background:
                  'radial-gradient(circle, rgba(0,210,255,0.65) 0%, rgba(0,210,255,0) 70%)',
                ...GPU_TRANSFORM_HINT,
              }}
            />
          </div>

          {/* Left Arm */}
          <motion.img
            src="/assets/cartoon/tim_arm_l.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            animate={TIM_ARM_L[action]}
            transition={TIM_ARM_L_TX[action]}
            className="absolute pointer-events-none"
            style={{
              left: '0%',
              top: '51.50%',
              width: '32.59%',
              transformOrigin: '66% 14%',
              ...GPU_TRANSFORM_HINT,
            }}
          />

          {/* Swiveling Head + Blinking Cyan Eyes */}
          <motion.div
            animate={TIM_HEAD[action]}
            transition={TIM_HEAD_TX[action]}
            className="absolute pointer-events-none"
            style={{
              left: '8.89%',
              top: '0%',
              width: '84.44%',
              transformOrigin: '52% 94%',
              ...GPU_TRANSFORM_HINT,
            }}
          >
            <img
              src="/assets/cartoon/tim_head.png"
              alt=""
              draggable={false}
              className="w-full h-auto block"
            />
            <motion.div
              animate={TIM_BLINK_ANIMATE}
              transition={TIM_BLINK_TX}
              className="absolute rounded-full bg-[#1C2F22] pointer-events-none"
              style={{ left: '22%', top: '57%', width: '44%', height: '19%' }}
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
});

TimPuppet.displayName = 'TimPuppet';
