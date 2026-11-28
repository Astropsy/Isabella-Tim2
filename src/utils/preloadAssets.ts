import { CLIP_SCENES } from '../data/clipTimeline';

export const EXAMPLE_SCENE_ASSETS: string[] = [
  '/assets/cartoon/bedroom_closet_wide.png',
  '/assets/cartoon/closet_hatch.png',
  '/assets/cartoon/park_wide.png',
  '/assets/cartoon/isa_walk_head.png',
  '/assets/cartoon/isa_walk_torso.png',
  '/assets/cartoon/isa_walk_arm.png',
  '/assets/cartoon/isa_walk_leg_b.png',
  '/assets/cartoon/isa_walk_leg_f.png',
  '/assets/cartoon/isa_stand_head.png',
  '/assets/cartoon/isa_stand_body.png',
  '/assets/cartoon/isa_stand_wave_arm.png',
  '/assets/cartoon/tim_head.png',
  '/assets/cartoon/tim_torso.png',
  '/assets/cartoon/tim_arm_l.png',
  '/assets/cartoon/tim_arm_r.png',
  '/assets/cartoon/tim_leg_l.png',
  '/assets/cartoon/tim_leg_r.png',
  '/assets/ch1/p05_qbubble.png',
  '/assets/ch1/p13_bubble.png',
];

export const CHAPTER_ONE_ASSETS: string[] = [
  '/assets/book/page-46.png',
  '/assets/ch1/p05_bg.png',
  '/assets/ch1/p05_qbubble.png',
  '/assets/ch1/p05_notecloud.png',
  '/assets/ch1/p05_isabella.png',
  '/assets/ch1/p05_clock.png',
  '/assets/ch1/p07_clean.png',
  '/assets/ch1/p07_beepwhirr.png',
  '/assets/ch1/p09_clean.png',
  '/assets/ch1/p11_bg.png',
  '/assets/ch1/p11_tim_head.png',
  '/assets/ch1/p13_bg.png',
  '/assets/ch1/p13_bubble.png',
  '/assets/ch1/p15_clean.png',
  '/assets/ch1/p17_clean.png',
  '/assets/ch1/p17_tim.png',
];

export const INTRO_TRAILER_ASSETS: string[] = Array.from(
  new Set(
    CLIP_SCENES.flatMap((scene) => [
      scene.backdropImage,
      ...scene.beats.flatMap((b) =>
        b.secondaryImage ? [b.primaryImage, b.secondaryImage] : [b.primaryImage]
      ),
    ])
  )
);

const inflightCache = new Map<string, Promise<void>>();
const decodedSet = new Set<string>();

function preloadAndDecodeOne(src: string): Promise<void> {
  if (decodedSet.has(src)) {
    return Promise.resolve();
  }
  const existing = inflightCache.get(src);
  if (existing) {
    return existing;
  }

  const promise = new Promise<void>((resolve) => {
    const img = new Image();
    img.decoding = 'async';

    const finish = () => {
      decodedSet.add(src);
      resolve();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = src;

    if (img.complete) {
      if (typeof img.decode === 'function') {
        img.decode().then(finish, finish);
      } else {
        finish();
      }
    }
  });

  inflightCache.set(src, promise);
  return promise;
}

export function preloadImageList(urls: string[]): Promise<void> {
  return Promise.all(urls.map(preloadAndDecodeOne)).then(() => undefined);
}

let bootPromise: Promise<void> | null = null;

export function preloadCartoonStageAssets(): {
  exampleReady: Promise<void>;
  allReady: Promise<void>;
} {
  const exampleReady = preloadImageList(EXAMPLE_SCENE_ASSETS);

  if (!bootPromise) {
    bootPromise = exampleReady.then(() =>
      preloadImageList([...CHAPTER_ONE_ASSETS, ...INTRO_TRAILER_ASSETS])
    );
  }

  return {
    exampleReady,
    allReady: bootPromise,
  };
}
