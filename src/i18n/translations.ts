import type { SfxId } from '../audio/cartoonSynth';

export type SupportedLang = 'en' | 'es' | 'pt' | 'cn';

export interface TranslationBundle {
  meta: {
    htmlLang: string;
    title: string;
  };
  header: {
    navScene: string;
    navSoundboard: string;
    navEpisodes: string;
    navCharacters: string;
    playCta: string;
    playCtaShort: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    descriptionBefore: string;
    bookName: string;
    descriptionAfter: string;
  };
  marquee: string;
  stage: {
    modes: {
      example: string;
      chapter1: string;
      intro: string;
    };
    modeHints: {
      example: string;
      chapter1: string;
      intro: string;
    };
    prefix: {
      episode1: string;
      ch1: string;
      scene: string;
    };
    speakers: {
      Narrator: string;
      Isabella: string;
      'T.I.M.': string;
    };
    overlay: {
      playButton: string;
      helperText: string;
    };
    controls: {
      play: string;
      pause: string;
      restart: string;
      soundOn: string;
      muted: string;
      speedTitle: string;
      enterFullscreen: string;
      exitFullscreen: string;
    };
    titleCard: {
      seriesTag: string;
      bookSubtitle: string;
      bookBy: string;
      clickWord: string;
    };
  };
  bursts: {
    tipToe: string;
    wow: string;
    beepHello: string;
    robotDance: string;
    adventure: string;
    smartsAndSparks: string;
    tuneIn: string;
    spark: string;
    boing: string;
    pop: string;
    huh: string;
    clack: string;
    ringDing: string;
    beepWhirr: string;
    zap: string;
    helloIsabella: string;
    timQuestion: string;
    affirmative: string;
  };
  exampleBeats: Record<
    string,
    {
      title: string;
      caption: string;
      onoma: Record<string, string>;
    }
  >;
  chapterOneBeats: Record<
    string,
    {
      title: string;
      caption: string;
      onoma: Record<string, string>;
    }
  >;
  introScenes: Record<
    string,
    {
      title: string;
      caption: string;
      onoma: Record<string, string>;
    }
  >;
  soundboard: {
    eyebrow: string;
    title: string;
    description: string;
    pads: Partial<Record<SfxId, { word: string; cue: string }>>;
  };
  episodes: {
    eyebrow: string;
    title: string;
    descriptionBefore: string;
    bookTitle: string;
    descriptionAfter: string;
    previewButton: string;
    items: Record<
      string,
      {
        number: string;
        title: string;
        runtime: string;
        theme: string;
        hook: string;
      }
    >;
  };
  cast: {
    eyebrow: string;
    title: string;
    isabella: {
      meta: string;
      name: string;
      bio: string;
    };
    tim: {
      meta: string;
      name: string;
      bio: string;
    };
  };
  footer: {
    basedOn: string;
    bookLinkText: string;
    tagline: string;
  };
}

export const TRANSLATIONS: Record<SupportedLang, TranslationBundle> = {
  en: {
    meta: {
      htmlLang: 'en',
      title: 'Isabella & T.I.M. — Animated Cartoon Intro Clip',
    },
    header: {
      navScene: 'Cartoon Scene',
      navSoundboard: 'Soundboard',
      navEpisodes: 'Episodes',
      navCharacters: 'Characters',
      playCta: 'Play Cartoon',
      playCtaShort: 'Play',
    },
    hero: {
      eyebrow: 'Episode 1 Example · Book 1: The Closet Code',
      headline: 'Smarts, Sparks & Secret Robots',
      descriptionBefore:
        'Watch Isabella and T.I.M. walk, wave, blink, and explore across wide book backgrounds—animated directly from the original illustrations of ',
      bookName: 'Isabella & T.I.M.',
      descriptionAfter: '',
    },
    marquee:
      'TICK-TOCK! · BEEP-WHIRR-CLICK! · BOING! · ZIP-ZOOM! · KRA-BOOM! · SCOOP-POP! · WHEEE-WHOOSH! · BONK! · ISABELLA & T.I.M.',
    stage: {
      modes: {
        example: 'Cartoon Example Scene',
        chapter1: 'Chapter 1 Storybook',
        intro: 'Series Intro Trailer',
      },
      modeHints: {
        example:
          'Articulated book characters walking & interacting across wide book backgrounds',
        chapter1: 'Layered Chapter 1 book pages with animated props & pop-ups',
        intro: 'Fast-cut trailer introducing Book 1 episodes',
      },
      prefix: {
        episode1: 'EPISODE 1',
        ch1: 'CH.1',
        scene: 'SCENE',
      },
      speakers: {
        Narrator: 'Narrator',
        Isabella: 'Isabella',
        'T.I.M.': 'T.I.M.',
      },
      overlay: {
        playButton: 'Play Cartoon Scene',
        helperText:
          'Original book characters walking & interacting · Tap characters for live bursts!',
      },
      controls: {
        play: 'Play',
        pause: 'Pause',
        restart: 'Restart',
        soundOn: 'Sound On',
        muted: 'Muted',
        speedTitle: 'Toggle clip speed',
        enterFullscreen: 'Enter fullscreen',
        exitFullscreen: 'Exit fullscreen',
      },
      titleCard: {
        seriesTag: 'Original Short Cartoon Series',
        bookSubtitle: 'A Trilogy Of Smarts And Sparks',
        bookBy: 'Book 1: The Closet Code · By Pat E',
        clickWord: 'TUNE IN!',
      },
    },
    bursts: {
      tipToe: 'TIP-TOE!',
      wow: 'WOW!',
      beepHello: 'BEEP-HELLO!',
      robotDance: 'ROBOT DANCE!',
      adventure: 'ADVENTURE!',
      smartsAndSparks: 'SMARTS & SPARKS!',
      tuneIn: 'TUNE IN!',
      spark: 'SPARK!',
      boing: 'BOING!',
      pop: 'POP!',
      huh: 'HUH?!',
      clack: 'CLACK!',
      ringDing: 'RING-DING!',
      beepWhirr: 'BEEP WHIRR!',
      zap: 'ZAP!',
      helloIsabella: 'HELLO ISABELLA!',
      timQuestion: 'TIM?!',
      affirmative: 'AFFIRMATIVE!',
    },
    exampleBeats: {
      'ex-closet-sound': {
        title: 'The Closet Sound',
        caption:
          'Isabella crept across her bedroom when a mysterious sound pulsed from inside the closet...',
        onoma: {
          'ex-whirr': 'WHIRRR-CLICK!',
          'ex-huh': 'HUH?!',
        },
      },
      'ex-hatch-opens': {
        title: 'Out Steps T.I.M.',
        caption:
          'The secret hatch slid open! Out stepped a glowing green robot. "Wait... Tim?" Isabella gasped.',
        onoma: {
          'ex-creak-zap': 'CREAK-ZAP!',
          'ex-tim-q': 'BEEP-CHIRP!',
        },
      },
      'ex-hello-tim': {
        title: 'Smarts Meet Sparks',
        caption:
          '"HELLO, USER ISABELLA!" T.I.M. chirped, waving. "I\'ve been sent to learn from your thinking!"',
        onoma: {
          'ex-hello-sfx': 'AFFIRMATIVE!',
          'ex-giggle': 'HAHAHA!',
        },
      },
      'ex-park-walk': {
        title: 'Park Adventure',
        caption:
          'Together they marched out into the sunlit park—ready to turn every question into an adventure!',
        onoma: {
          'ex-whoosh': 'WHEEE-WHOOSH!',
          'ex-sparks': 'SMARTS & SPARKS!',
        },
      },
    },
    chapterOneBeats: {
      'ch1-curious': {
        title: 'The Alarm Clock Mystery',
        caption:
          'Isabella unscrewed remote controls and alarm clocks—convinced tiny musicians lived inside!',
        onoma: {
          'ch1-tick': 'TICK-TOCK!',
          'ch1-boing': 'CLACK-BOING!',
        },
      },
      'ch1-brushing': {
        title: 'Beep. Beep. Whirrr-Click.',
        caption:
          'One evening while brushing her teeth, a rhythmic sound pulsed from the back of her closet...',
        onoma: {
          'ch1-beep': 'WHIRRR-CLICK!',
        },
      },
      'ch1-hatch': {
        title: 'The Secret Closet Hatch',
        caption:
          'Heart thumping with excitement, Isabella tiptoed to the closet and slid the hidden hatch open!',
        onoma: {
          'ch1-zap': 'CREAK-ZAP!',
        },
      },
      'ch1-tim-wakes': {
        title: 'T.I.M. Awakens',
        caption:
          'Its head swivelled and two bright cyan lights focused on her: "HELLO, USER ISABELLA. I AM T.I.M.!"',
        onoma: {
          'ch1-hello': 'BEEP-CHIRP!',
          'ch1-ping': 'PING!',
        },
      },
      'ch1-wait-tim': {
        title: '"Wait... Tim?"',
        caption:
          'Isabella froze, toothbrush halfway to her mouth. "Wait... Tim?" she whispered.',
        onoma: {
          'ch1-gasp': 'GASP!',
        },
      },
      'ch1-friends': {
        title: 'Sent to Learn From You',
        caption:
          '"I\'ve been sent to learn from you," T.I.M. chirped. "Human children are very good at... thinking!"',
        onoma: {
          'ch1-affirm': 'AFFIRMATIVE!',
          'ch1-sparks': 'SMARTS & SPARKS!',
        },
      },
    },
    introScenes: {
      'curious-sparks': {
        title: 'Curious Sparks',
        caption:
          'Isabella unscrewed alarm clocks to find the tiny musicians inside!',
        onoma: {
          'tick-tock': 'TICK-TOCK!',
          'clack-pop': 'CLACK-POP!',
          'boing-clock': 'BOING!',
        },
      },
      'closet-code': {
        title: 'The Closet Code',
        caption: '"HELLO, USER ISABELLA. I AM T.I.M. — SENT TO LEARN FROM YOU!"',
        onoma: {
          'beep-whirr': 'BEEP! WHIRRR-CLICK!',
          'zap-hatch': 'ZAP!',
          'robo-chirp': 'CHIRP-DING!',
        },
      },
      'robot-school': {
        title: 'Robot School Chaos',
        caption: '"THE ANSWER IS 4! SOURCE: ROBO-PEDIA!" — Mr. Quest jumped!',
        onoma: {
          'zip-bag': 'ZIP-ZOOM!',
          'boom-answer': 'KRA-BOOM!',
          'class-haha': 'HAHAHA!',
        },
      },
      'feelings-flavours': {
        title: 'Feelings & Flavours',
        caption:
          'Some feelings melt if you do not catch them in time — taste them yourself!',
        onoma: {
          'scoop-pop': 'SCOOP-POP!',
          'slide-whoosh': 'WHEEE-WHOOSH!',
          'puppy-bonk': 'BONK!',
        },
      },
      'title-slam': {
        title: 'Isabella & T.I.M.',
        caption:
          'New Short Cartoon Series · Question Kindly · Think Bravely!',
        onoma: {
          'title-pow': 'SPARKS!',
          'title-smarts': 'SMARTS!',
          'title-ding': 'TUNE IN!',
        },
      },
    },
    soundboard: {
      eyebrow: 'Interactive Audio Deck',
      title: 'Tap the buttons!',
      description:
        'Every cartoon beat pops with synthesized retro-robot chirps, springy boings, and comic impact bursts.',
      pads: {
        tickTock: { word: 'TICK-TOCK!', cue: 'Alarm Clock' },
        beepWhirrClick: { word: 'BEEP-WHIRR!', cue: 'Closet Hatch' },
        robotHello: { word: 'CHIRP-DING!', cue: 'T.I.M. Voice' },
        boing: { word: 'BOING!', cue: 'Spring Jump' },
        zip: { word: 'ZIP-ZOOM!', cue: 'Backpack Zip' },
        boomSplat: { word: 'KRA-BOOM!', cue: 'Robo-Pedia' },
        whoosh: { word: 'WHOOSH!', cue: 'Slide Rush' },
        bonk: { word: 'BONK!', cue: 'Puppy Trip' },
      },
    },
    episodes: {
      eyebrow: 'Book 1 · Short Cartoon Series',
      title: 'Episodes Introduced in This Clip',
      descriptionBefore: "Adapted from Pat E's ",
      bookTitle: 'Isabella & T.I.M.: The Closet Code',
      descriptionAfter: '. Select any short to jump to its preview beat.',
      previewButton: 'Preview Scene',
      items: {
        'ep-1': {
          number: 'Short 01',
          title: 'The Closet Code',
          runtime: '3 min',
          theme: 'Curiosity & Discovery',
          hook: 'A rhythmic Beep-Whirr-Click behind old sweaters reveals a hidden hatch and a sleek blue-eyed robot.',
        },
        'ep-2': {
          number: 'Short 02',
          title: 'Robot School Begins',
          runtime: '4 min',
          theme: 'Critical Thinking',
          hook: 'Zipped inside a school backpack, T.I.M. trusts bold Robo-Pedia text until Isabella teaches him to question the source.',
        },
        'ep-3': {
          number: 'Short 03',
          title: 'The Feeling-Sensation Finder',
          runtime: '3.5 min',
          theme: 'Emotions & Wonder',
          hook: 'Can a robot taste happiness like weird lemon ice cream or feel the rush of arms-up playground slides?',
        },
      },
    },
    cast: {
      eyebrow: 'Meet the Co-Stars',
      title: 'Smarts Meet Sparks',
      isabella: {
        meta: 'Age 9 · Human Inventor · Tap to switch scene',
        name: 'Isabella',
        bio: 'Intensely curious! Unscrews remote controls and alarm clocks to see what makes the world tick, and teaches a robot how to think for itself.',
      },
      tim: {
        meta: 'Thinking Interface Module · Tap to switch scene',
        name: 'T.I.M.',
        bio: 'Found behind a hidden closet hatch. Speaks in synthesized melodies, blinks like bicycle lights, and wants to learn how feelings taste!',
      },
    },
    footer: {
      basedOn: 'Based on',
      bookLinkText:
        'Isabella & T.I.M.: A Trilogy Of Smarts And Sparks (Book 1: The Closet Code) by Pat E.',
      tagline: 'Question kindly · Think bravely',
    },
  },

  es: {
    meta: {
      htmlLang: 'es-AR',
      title: 'Isabella & T.I.M. — Clip Animado de la Serie',
    },
    header: {
      navScene: 'Escena Animada',
      navSoundboard: 'Sonidos',
      navEpisodes: 'Episodios',
      navCharacters: 'Personajes',
      playCta: 'Ver Dibujo',
      playCtaShort: 'Ver',
    },
    hero: {
      eyebrow: 'Ejemplo Episodio 1 · Libro 1: El Código del Closet',
      headline: 'Ingenio, Chispas y Robots Secretos',
      descriptionBefore:
        'Mirá a Isabella y a T.I.M. caminar, saludar y explorar los escenarios del libro—animados directamente con las ilustraciones originales de ',
      bookName: 'Isabella & T.I.M.',
      descriptionAfter: '',
    },
    marquee:
      'TIC-TAC! · BIP-ZUMBIDO-CLIC! · BOING! · ZIP-ZUM! · KRA-BUM! · PLAF-HELADO! · FIUUU! · BONK! · ISABELLA Y T.I.M.',
    stage: {
      modes: {
        example: 'Escena Animada',
        chapter1: 'Capítulo 1 del Libro',
        intro: 'Tráiler de la Serie',
      },
      modeHints: {
        example:
          'Personajes del libro articulados caminando e interactuando por los fondos',
        chapter1: 'Páginas del Capítulo 1 con objetos y globos animados',
        intro: 'Avance rápido con los cortos del Libro 1',
      },
      prefix: {
        episode1: 'EPISODIO 1',
        ch1: 'CAP. 1',
        scene: 'ESCENA',
      },
      speakers: {
        Narrator: 'Narrador',
        Isabella: 'Isabella',
        'T.I.M.': 'T.I.M.',
      },
      overlay: {
        playButton: 'Reproducir Escena',
        helperText:
          'Personajes originales del libro en movimiento · ¡Tocá los personajes para ver efectos!',
      },
      controls: {
        play: 'Reproducir',
        pause: 'Pausar',
        restart: 'Reiniciar',
        soundOn: 'Sonido',
        muted: 'Silencio',
        speedTitle: 'Cambiar velocidad',
        enterFullscreen: 'Pantalla completa',
        exitFullscreen: 'Salir de pantalla completa',
      },
      titleCard: {
        seriesTag: 'Serie Original de Cortos Animados',
        bookSubtitle: 'Una Trilogía de Ingenio y Chispas',
        bookBy: 'Libro 1: El Código del Closet · Por Pat E',
        clickWord: 'NO TE LO PIERDAS!',
      },
    },
    bursts: {
      tipToe: 'EN PUNTITAS!',
      wow: 'GUAU!',
      beepHello: 'BIP-HOLA!',
      robotDance: 'BAILE ROBOT!',
      adventure: 'AVENTURA!',
      smartsAndSparks: 'INGENIO Y CHISPAS!',
      tuneIn: 'PRENDETE!',
      spark: 'CHISPA!',
      boing: 'BOING!',
      pop: 'POP!',
      huh: 'EH?!',
      clack: 'CLAC!',
      ringDing: 'RING-DING!',
      beepWhirr: 'BIP ZUMBIDO!',
      zap: 'ZAP!',
      helloIsabella: 'HOLA ISABELLA!',
      timQuestion: 'TIM?!',
      affirmative: 'AFIRMATIVO!',
    },
    exampleBeats: {
      'ex-closet-sound': {
        title: 'El Sonido en el Closet',
        caption:
          'Isabella cruzó despacito su habitación cuando un sonido misterioso vibró desde adentro del closet...',
        onoma: {
          'ex-whirr': 'ZUMBIDO-CLIC!',
          'ex-huh': 'EH?!',
        },
      },
      'ex-hatch-opens': {
        title: 'Sale T.I.M.',
        caption:
          'La compuerta secreta se deslizó! Salió un robot brillante. «Esperá... Tim?», susurró Isabella.',
        onoma: {
          'ex-creak-zap': 'CRIC-ZAP!',
          'ex-tim-q': 'BIP-PIU!',
        },
      },
      'ex-hello-tim': {
        title: 'Ingenio y Chispas',
        caption:
          '«HOLA, USUARIA ISABELLA!», saludó T.I.M. «Me enviaron para aprender de tu forma de pensar!»',
        onoma: {
          'ex-hello-sfx': 'AFIRMATIVO!',
          'ex-giggle': 'JAJAJA!',
        },
      },
      'ex-park-walk': {
        title: 'Aventura en la Plaza',
        caption:
          'Juntos salieron marchando hacia el parque soleado, listos para transformar cada pregunta en una aventura.',
        onoma: {
          'ex-whoosh': 'FIUUU-ZUM!',
          'ex-sparks': 'INGENIO Y CHISPAS!',
        },
      },
    },
    chapterOneBeats: {
      'ch1-curious': {
        title: 'El Misterio del Reloj Despertador',
        caption:
          'Isabella desarmaba controles remotos y relojes despertadores, convencida de que vivían músicos pequeños adentro!',
        onoma: {
          'ch1-tick': 'TIC-TAC!',
          'ch1-boing': 'CLAC-BOING!',
        },
      },
      'ch1-brushing': {
        title: 'Bip. Bip. Zumbido-Clic.',
        caption:
          'Una noche mientras se lavaba los dientes, un ritmo extraño sonó desde el fondo de su placard...',
        onoma: {
          'ch1-beep': 'ZUMBIDO-CLIC!',
        },
      },
      'ch1-hatch': {
        title: 'La Compuerta Secreta',
        caption:
          'Con el corazón latiendo a mil, Isabella caminó en puntitas hasta el closet y corrió la compuerta oculta.',
        onoma: {
          'ch1-zap': 'CRIC-ZAP!',
        },
      },
      'ch1-tim-wakes': {
        title: 'T.I.M. Despierta',
        caption:
          'Giró la cabeza y dos luces celestes la enfocaron: «HOLA, USUARIA ISABELLA. SOY T.I.M.!»',
        onoma: {
          'ch1-hello': 'BIP-PIU!',
          'ch1-ping': 'PING!',
        },
      },
      'ch1-wait-tim': {
        title: '«Esperá... Tim?»',
        caption:
          'Isabella se quedó helada, con el cepillo a mitad de camino. «Esperá... Tim?», susurró.',
        onoma: {
          'ch1-gasp': 'AY!',
        },
      },
      'ch1-friends': {
        title: 'Enviado para Aprender de Vos',
        caption:
          '«Me enviaron para aprender de vos», dijo T.I.M. «Los chicos humanos son buenísimos para... pensar!»',
        onoma: {
          'ch1-affirm': 'AFIRMATIVO!',
          'ch1-sparks': 'INGENIO Y CHISPAS!',
        },
      },
    },
    introScenes: {
      'curious-sparks': {
        title: 'Chispas de Curiosidad',
        caption:
          'Isabella desarmaba despertadores para buscar a los músicos pequeños adentro!',
        onoma: {
          'tick-tock': 'TIC-TAC!',
          'clack-pop': 'CLAC-POP!',
          'boing-clock': 'BOING!',
        },
      },
      'closet-code': {
        title: 'El Código del Closet',
        caption:
          '«HOLA, USUARIA ISABELLA! SOY T.I.M. — ME ENVIARON PARA APRENDER DE VOS!»',
        onoma: {
          'beep-whirr': 'BIP! ZUMBIDO-CLIC!',
          'zap-hatch': 'ZAP!',
          'robo-chirp': 'PIU-DING!',
        },
      },
      'robot-school': {
        title: 'Caos en la Escuela',
        caption:
          '«LA RESPUESTA ES 4! ¡FUENTE: ROBO-PEDIA!» — El profe Quest pegó un salto!',
        onoma: {
          'zip-bag': 'ZIP-ZUM!',
          'boom-answer': 'KRA-BUM!',
          'class-haha': 'JAJAJA!',
        },
      },
      'feelings-flavours': {
        title: 'Sentimientos y Sabores',
        caption:
          'Algunos sentimientos se derriten si no los atrapás a tiempo, probalos vos mismo!',
        onoma: {
          'scoop-pop': 'PLAF-HELADO!',
          'slide-whoosh': 'FIUUU-ZUM!',
          'puppy-bonk': 'BONK!',
        },
      },
      'title-slam': {
        title: 'Isabella & T.I.M.',
        caption:
          'Nueva Serie de Cortos Animados · Preguntá con Amabilidad · Pensá con Valentía!',
        onoma: {
          'title-pow': 'CHISPAS!',
          'title-smarts': 'INGENIO!',
          'title-ding': 'PRENDETE!',
        },
      },
    },
    soundboard: {
      eyebrow: 'Consola de Audio Interactiva',
      title: 'Tocá los botones!',
      description:
        'Cada escena estalla con pitidos robóticos retro, resortes saltarines y explosiones de cómic.',
      pads: {
        tickTock: { word: 'TIC-TAC!', cue: 'Despertador' },
        beepWhirrClick: { word: 'BIP-CLIC!', cue: 'Puerta Secreta' },
        robotHello: { word: 'PIU-DING!', cue: 'Voz de T.I.M.' },
        boing: { word: 'BOING!', cue: 'Salto Resorte' },
        zip: { word: 'ZIP-ZUM!', cue: 'Cierre Mochila' },
        boomSplat: { word: 'KRA-BUM!', cue: 'Robo-Pedia' },
        whoosh: { word: 'FIUUU!', cue: 'Tobogán' },
        bonk: { word: 'BONK!', cue: 'Perrito Torpe' },
      },
    },
    episodes: {
      eyebrow: 'Libro 1 · Serie de Cortos Animados',
      title: 'Episodios Presentados en Este Clip',
      descriptionBefore: 'Adaptado del libro de Pat E ',
      bookTitle: 'Isabella & T.I.M.: El Código del Closet',
      descriptionAfter: '. Elegí cualquier corto para saltar directo a su escena.',
      previewButton: 'Ver Escena',
      items: {
        'ep-1': {
          number: 'Corto 01',
          title: 'El Código del Closet',
          runtime: '3 min',
          theme: 'Curiosidad y Descubrimiento',
          hook: 'Un rítmico Bip-Zumbido-Clic detrás de los suéteres viejos revela una compuerta oculta y un robot de ojos celestes.',
        },
        'ep-2': {
          number: 'Corto 02',
          title: 'Empieza la Escuela Robot',
          runtime: '4 min',
          theme: 'Pensamiento Crítico',
          hook: 'Escondido en la mochila, T.I.M. confía ciegamente en la Robo-Pedia hasta que Isabella le enseña a cuestionar las fuentes.',
        },
        'ep-3': {
          number: 'Corto 03',
          title: 'El Detector de Emociones',
          runtime: '3.5 min',
          theme: 'Emociones y Asombro',
          hook: 'Puede un robot saborear la alegría como un helado raro de limón o sentir la adrenalina de tirarse por el tobogán?',
        },
      },
    },
    cast: {
      eyebrow: 'Conocé a los Protagonistas',
      title: 'Cuando el Ingenio Encuentra Chispas',
      isabella: {
        meta: '9 años · Inventora Humana · Tocá para cambiar escena',
        name: 'Isabella',
        bio: 'Súper curiosa! Desarma controles remotos y relojes para descubrir cómo funciona el mundo, y le enseña a un robot a pensar por sí mismo.',
      },
      tim: {
        meta: 'Módulo de Interfaz Pensante · Tocá para cambiar escena',
        name: 'T.I.M.',
        bio: 'Hallado detrás de una compuerta secreta del placard. Habla con melodías sintetizadas, titila como luz de bici y quiere probar a qué saben las emociones.',
      },
    },
    footer: {
      basedOn: 'Basado en',
      bookLinkText:
        'Isabella & T.I.M.: Una Trilogía de Ingenio y Chispas (Libro 1: El Código del Closet) por Pat E.',
      tagline: 'Preguntá con amabilidad · Pensá con valentía',
    },
  },

  pt: {
    meta: {
      htmlLang: 'pt-BR',
      title: 'Isabella & T.I.M. — Clipe Animado da Série',
    },
    header: {
      navScene: 'Cena Animada',
      navSoundboard: 'Sons',
      navEpisodes: 'Episódios',
      navCharacters: 'Personagens',
      playCta: 'Ver Desenho',
      playCtaShort: 'Ver',
    },
    hero: {
      eyebrow: 'Exemplo Episódio 1 · Livro 1: O Código do Armário',
      headline: 'Esperteza, Faíscas e Robôs Secretos no Armário',
      descriptionBefore:
        'Assista Isabella e T.I.M. andando, acenando, piscando e explorando os cenários do livro—animados diretamente das ilustrações originais de ',
      bookName: 'Isabella & T.I.M.',
      descriptionAfter: '',
    },
    marquee:
      'TIC-TAC! · BIP-ZUM-CLIQUE! · BOING! · ZIP-ZUM! · KRA-BUM! · PLOF-SORVETE! · VUUUSH! · BONK! · ISABELLA E T.I.M.',
    stage: {
      modes: {
        example: 'Cena de Desenho',
        chapter1: 'Capítulo 1 do Livro',
        intro: 'Trailer da Série',
      },
      modeHints: {
        example:
          'Personagens articulados do livro andando e interagindo pelos cenários',
        chapter1: 'Páginas do Capítulo 1 com objetos e balões animados',
        intro: 'Trailer rápido apresentando os episódios do Livro 1',
      },
      prefix: {
        episode1: 'EPISÓDIO 1',
        ch1: 'CAP. 1',
        scene: 'CENA',
      },
      speakers: {
        Narrator: 'Narrador',
        Isabella: 'Isabella',
        'T.I.M.': 'T.I.M.',
      },
      overlay: {
        playButton: 'Assistir Cena Animada',
        helperText:
          'Personagens originais do livro em movimento · Toque nos personagens para efeitos!',
      },
      controls: {
        play: 'Reproduzir',
        pause: 'Pausar',
        restart: 'Reiniciar',
        soundOn: 'Som Ligado',
        muted: 'Sem Som',
        speedTitle: 'Alternar velocidade',
        enterFullscreen: 'Tela cheia',
        exitFullscreen: 'Sair da tela cheia',
      },
      titleCard: {
        seriesTag: 'Série Original de Curtas Animados',
        bookSubtitle: 'Uma Trilogia de Esperteza e Faíscas',
        bookBy: 'Livro 1: O Código do Armário · Por Pat E',
        clickWord: 'CONFIRA!',
      },
    },
    bursts: {
      tipToe: 'NA PONTINHA!',
      wow: 'UAU!',
      beepHello: 'BIP-OLÁ!',
      robotDance: 'DANÇA ROBÔ!',
      adventure: 'AVENTURA!',
      smartsAndSparks: 'ESPERTEZA E FAÍSCAS!',
      tuneIn: 'LIGUE AÍ!',
      spark: 'FAÍSCA!',
      boing: 'BOING!',
      pop: 'POP!',
      huh: 'UÉ?!',
      clack: 'CLAC!',
      ringDing: 'TRIM-DIM!',
      beepWhirr: 'BIP ZUM!',
      zap: 'ZAP!',
      helloIsabella: 'OLÁ ISABELLA!',
      timQuestion: 'TIM?!',
      affirmative: 'AFIRMATIVO!',
    },
    exampleBeats: {
      'ex-closet-sound': {
        title: 'O Som no Armário',
        caption:
          'Isabella atravessava o quarto devagar quando um som misterioso pulsou lá de dentro do armário...',
        onoma: {
          'ex-whirr': 'ZUMMM-CLIQUE!',
          'ex-huh': 'UÉ?!',
        },
      },
      'ex-hatch-opens': {
        title: 'Lá Vem o T.I.M.',
        caption:
          'A portinha secreta deslizou! De lá saiu um robô brilhante. "Espera... Tim?", sussurrou Isabella.',
        onoma: {
          'ex-creak-zap': 'CREC-ZAP!',
          'ex-tim-q': 'BIP-PIU!',
        },
      },
      'ex-hello-tim': {
        title: 'Esperteza e Faíscas',
        caption:
          '"OLÁ, USUÁRIA ISABELLA!", disse T.I.M., acenando. "Fui enviado para aprender com o seu jeito de pensar!"',
        onoma: {
          'ex-hello-sfx': 'AFIRMATIVO!',
          'ex-giggle': 'HAHAHA!',
        },
      },
      'ex-park-walk': {
        title: 'Aventura no Parque',
        caption:
          'Juntos, marcharam para o parque ensolarado—prontos para transformar cada pergunta em uma aventura!',
        onoma: {
          'ex-whoosh': 'VUUUSH-ZUM!',
          'ex-sparks': 'ESPERTEZA E FAÍSCAS!',
        },
      },
    },
    chapterOneBeats: {
      'ch1-curious': {
        title: 'O Mistério do Despertador',
        caption:
          'Isabella desmontava controles remotos e despertadores—convencida de que moravam pequenos músicos lá dentro!',
        onoma: {
          'ch1-tick': 'TIC-TAC!',
          'ch1-boing': 'CLAC-BOING!',
        },
      },
      'ch1-brushing': {
        title: 'Bip. Bip. Zummm-Clique.',
        caption:
          'Certa noite, enquanto escovava os dentes, um som rítmico pulsou do fundo do armário...',
        onoma: {
          'ch1-beep': 'ZUMMM-CLIQUE!',
        },
      },
      'ch1-hatch': {
        title: 'A Portinha Secreta do Armário',
        caption:
          'Com o coração batendo forte de emoção, Isabella foi na ponta dos pés até o armário e abriu a portinha secreta!',
        onoma: {
          'ch1-zap': 'CREC-ZAP!',
        },
      },
      'ch1-tim-wakes': {
        title: 'T.I.M. Desperta',
        caption:
          'Sua cabeça girou e duas luzes azul-ciano focaram nela: "OLÁ, USUÁRIA ISABELLA. EU SOU T.I.M.!"',
        onoma: {
          'ch1-hello': 'BIP-PIU!',
          'ch1-ping': 'PLIM!',
        },
      },
      'ch1-wait-tim': {
        title: '"Espera... Tim?"',
        caption:
          'Isabella congelou, com a escova de dentes no meio do caminho. "Espera... Tim?", sussurrou ela.',
        onoma: {
          'ch1-gasp': 'OPA!',
        },
      },
      'ch1-friends': {
        title: 'Enviado para Aprender com Você',
        caption:
          '"Fui enviado para aprender com você", disse T.I.M. "Crianças humanas são muito boas em...pensar!"',
        onoma: {
          'ch1-affirm': 'AFIRMATIVO!',
          'ch1-sparks': 'ESPERTEZA E FAÍSCAS!',
        },
      },
    },
    introScenes: {
      'curious-sparks': {
        title: 'Faíscas de Curiosidade',
        caption:
          'Isabella desmontava despertadores para encontrar os pequenos músicos lá dentro!',
        onoma: {
          'tick-tock': 'TIC-TAC!',
          'clack-pop': 'CLAC-POP!',
          'boing-clock': 'BOING!',
        },
      },
      'closet-code': {
        title: 'O Código do Armário',
        caption:
          '"OLÁ, USUÁRIA ISABELLA. EU SOU T.I.M. — ENVIADO PARA APRENDER COM VOCÊ!"',
        onoma: {
          'beep-whirr': 'BIP! ZUMMM-CLIQUE!',
          'zap-hatch': 'ZAP!',
          'robo-chirp': 'PIU-DIM!',
        },
      },
      'robot-school': {
        title: 'Confusão na Escola',
        caption:
          '"A RESPOSTA É 4! FONTE: ROBO-PÉDIA!" — O professor Quest deu um pulo!',
        onoma: {
          'zip-bag': 'ZIP-ZUM!',
          'boom-answer': 'KRA-BUM!',
          'class-haha': 'HAHAHA!',
        },
      },
      'feelings-flavours': {
        title: 'Sentimentos e Sabores',
        caption:
          'Alguns sentimentos derretem se você não pegar a tempo — prove você mesmo!',
        onoma: {
          'scoop-pop': 'PLOF-SORVETE!',
          'slide-whoosh': 'VUUUSH-ZUM!',
          'puppy-bonk': 'BONK!',
        },
      },
      'title-slam': {
        title: 'Isabella & T.I.M.',
        caption:
          'Nova Série de Curtas Animados · Pergunte com Carinho · Pense com Coragem!',
        onoma: {
          'title-pow': 'FAÍSCAS!',
          'title-smarts': 'ESPERTEZA!',
          'title-ding': 'CONFIRA!',
        },
      },
    },
    soundboard: {
      eyebrow: 'Mesa de Áudio Interativa',
      title: 'Toque nos Botões!',
      description:
        'Cada cena explode com bipes robóticos retrô, molas saltitantes e efeitos sonoros de quadrinhos.',
      pads: {
        tickTock: { word: 'TIC-TAC!', cue: 'Despertador' },
        beepWhirrClick: { word: 'BIP-CLIQUE!', cue: 'Portinha Secreta' },
        robotHello: { word: 'PIU-DIM!', cue: 'Voz do T.I.M.' },
        boing: { word: 'BOING!', cue: 'Pulo de Mola' },
        zip: { word: 'ZIP-ZUM!', cue: 'Zíper Mochila' },
        boomSplat: { word: 'KRA-BUM!', cue: 'Robo-Pédia' },
        whoosh: { word: 'VUUUSH!', cue: 'Escorregador' },
        bonk: { word: 'BONK!', cue: 'Cachorrinho' },
      },
    },
    episodes: {
      eyebrow: 'Livro 1 · Série de Curtas Animados',
      title: 'Episódios Apresentados Neste Clipe',
      descriptionBefore: 'Adaptado do livro de Pat E ',
      bookTitle: 'Isabella & T.I.M.: O Código do Armário',
      descriptionAfter: '. Escolha qualquer curta para pular direto para a prévia.',
      previewButton: 'Ver Cena',
      items: {
        'ep-1': {
          number: 'Curta 01',
          title: 'O Código do Armário',
          runtime: '3 min',
          theme: 'Curiosidade e Descoberta',
          hook: 'Um rítmico Bip-Zummm-Clique atrás dos casacos velhos revela uma portinha oculta e um robô de olhos azuis.',
        },
        'ep-2': {
          number: 'Curta 02',
          title: 'Começa a Escola do Robô',
          runtime: '4 min',
          theme: 'Pensamento Crítico',
          hook: 'Guardado na mochila escolar, T.I.M. confia cegamente na Robo-Pédia até Isabella ensiná-lo a questionar a fonte.',
        },
        'ep-3': {
          number: 'Curta 03',
          title: 'O Detector de Emoções',
          runtime: '3.5 min',
          theme: 'Emoções e Descobertas',
          hook: 'Será que um robô sente o gosto da felicidade como um sorvete diferente de limão ou a emoção do escorregador?',
        },
      },
    },
    cast: {
      eyebrow: 'Conheça os Protagonistas',
      title: 'Esperteza Encontra Faíscas',
      isabella: {
        meta: '9 anos · Inventora Humana · Toque para trocar de cena',
        name: 'Isabella',
        bio: 'Super curiosa! Desmonta controles remotos e despertadores para descobrir como o mundo funciona e ensina um robô a pensar por conta própria.',
      },
      tim: {
        meta: 'Módulo de Interface Pensante · Toque para trocar de cena',
        name: 'T.I.M.',
        bio: 'Encontrado atrás de uma portinha secreta do armário. Fala em melodias sintetizadas, pisca como farol de bicicleta e quer saber qual é o sabor das emoções!',
      },
    },
    footer: {
      basedOn: 'Baseado em',
      bookLinkText:
        'Isabella & T.I.M.: Uma Trilogia de Esperteza e Faíscas (Livro 1: O Código do Armário) por Pat E.',
      tagline: 'Pergunte com carinho · Pense com coragem',
    },
  },

  cn: {
    meta: {
      htmlLang: 'zh-CN',
      title: '伊莎贝拉与 T.I.M. — 动画短片系列',
    },
    header: {
      navScene: '动画场景',
      navSoundboard: '音效板',
      navEpisodes: '剧集',
      navCharacters: '角色介绍',
      playCta: '播放动画',
      playCtaShort: '播放',
    },
    hero: {
      eyebrow: '第1集示例 · 第一册：衣柜密码',
      headline: '智慧、火花与衣柜里的秘密机器人',
      descriptionBefore:
        '观看伊莎贝拉和 T.I.M. 在原版绘本背景中走动、挥手、眨眼并探索冒险——完全由原著插画直接制作而成的',
      bookName: '《伊莎贝拉与 T.I.M.》',
      descriptionAfter: '动画短片',
    },
    marquee:
      '滴答！ · 嘀-嗡-咔嗒！ · 咣当！ · 唰-咻！ · 轰隆！ · 啪唧-冰淇淋！ · 呼呼-咻！ · 咚！ · 伊莎贝拉与 T.I.M.',
    stage: {
      modes: {
        example: '动画示例场景',
        chapter1: '第一章有声绘本',
        intro: '系列预告短片',
      },
      modeHints: {
        example: '绘本原版角色在宽屏场景中走动与互动',
        chapter1: '第一章分层绘本画面配动态道具与气泡',
        intro: '快节奏预告片，带你抢先看第一册各集精彩内容',
      },
      prefix: {
        episode1: '第1集',
        ch1: '第1章',
        scene: '场景',
      },
      speakers: {
        Narrator: '旁白',
        Isabella: '伊莎贝拉',
        'T.I.M.': 'T.I.M.',
      },
      overlay: {
        playButton: '播放动画场景',
        helperText: '原版绘本角色动起来 · 点击角色即可触发趣味音效气泡！',
      },
      controls: {
        play: '播放',
        pause: '暂停',
        restart: '重播',
        soundOn: '声音开启',
        muted: '已静音',
        speedTitle: '切换播放速度',
        enterFullscreen: '全屏播放',
        exitFullscreen: '退出全屏',
      },
      titleCard: {
        seriesTag: '原创动画短片系列',
        bookSubtitle: '智慧与火花三部曲',
        bookBy: '第一册：衣柜密码 · 作者 Pat E',
        clickWord: '敬请期待！',
      },
    },
    bursts: {
      tipToe: '蹑手蹑脚！',
      wow: '哇塞！',
      beepHello: '嘀—你好！',
      robotDance: '机器人舞！',
      adventure: '出发探险！',
      smartsAndSparks: '智慧与火花！',
      tuneIn: '马上收看！',
      spark: '火花！',
      boing: '咣当！',
      pop: '啪！',
      huh: '咦？！',
      clack: '咔哒！',
      ringDing: '叮铃铃！',
      beepWhirr: '嘀—嗡嗡！',
      zap: '滋啦！',
      helloIsabella: '你好，伊莎贝拉！',
      timQuestion: '蒂姆？！',
      affirmative: '收到确认！',
    },
    exampleBeats: {
      'ex-closet-sound': {
        title: '衣柜里的神秘声响',
        caption: '伊莎贝拉悄悄走过卧室时，衣柜里面突然传出一阵神秘的响声……',
        onoma: {
          'ex-whirr': '嗡—咔嗒！',
          'ex-huh': '咦？！',
        },
      },
      'ex-hatch-opens': {
        title: 'T.I.M. 走了出来',
        caption:
          '秘密暗门缓缓滑开！一个闪着绿光的机器人走了出来。“等等……蒂姆？”伊莎贝拉惊呼道。',
        onoma: {
          'ex-creak-zap': '吱呀-滋啦！',
          'ex-tim-q': '嘀嘀-啾！',
        },
      },
      'ex-hello-tim': {
        title: '当智慧遇见火花',
        caption:
          '“你好，用户伊莎贝拉！”T.I.M. 挥着手发出清脆的声音，“我被派来向你的思考方式学习！”',
        onoma: {
          'ex-hello-sfx': '收到确认！',
          'ex-giggle': '哈哈哈！',
        },
      },
      'ex-park-walk': {
        title: '阳光公园大冒险',
        caption:
          '他们一起大步走进阳光灿烂的公园——准备好把每一个问题都变成一场精彩冒险！',
        onoma: {
          'ex-whoosh': '呼—咻！',
          'ex-sparks': '智慧与火花！',
        },
      },
    },
    chapterOneBeats: {
      'ch1-curious': {
        title: '闹钟里的小秘密',
        caption:
          '伊莎贝拉喜欢拧开遥控器和闹钟——她坚信里面一定住着小小的音乐家！',
        onoma: {
          'ch1-tick': '滴答-滴答！',
          'ch1-boing': '咔哒-咣当！',
        },
      },
      'ch1-brushing': {
        title: '嘀。嘀。嗡—咔嗒。',
        caption: '一天晚上刷牙的时候，她的衣柜深处传出了一阵有节奏的奇怪声响……',
        onoma: {
          'ch1-beep': '嗡—咔嗒！',
        },
      },
      'ch1-hatch': {
        title: '衣柜里的秘密暗门',
        caption: '心跳加速、满怀兴奋的伊莎贝拉踮起脚尖走到衣柜前，拉开了隐藏的暗门！',
        onoma: {
          'ch1-zap': '吱呀-滋啦！',
        },
      },
      'ch1-tim-wakes': {
        title: 'T.I.M. 苏醒了',
        caption:
          '它的脑袋轻轻转动，两道明亮的青色目光聚焦在她身上：“你好，用户伊莎贝拉。我是 T.I.M.！”',
        onoma: {
          'ch1-hello': '嘀嘀-啾！',
          'ch1-ping': '叮！',
        },
      },
      'ch1-wait-tim': {
        title: '“等等……蒂姆？”',
        caption: '伊莎贝拉愣在原地，牙刷停在半空中。“等等……蒂姆？”她轻声问道。',
        onoma: {
          'ch1-gasp': '哇啊！',
        },
      },
      'ch1-friends': {
        title: '派来向你学习',
        caption: '“我被派来向你学习，”T.I.M. 轻快地说道，“人类小孩非常擅长……思考！”',
        onoma: {
          'ch1-affirm': '收到确认！',
          'ch1-sparks': '智慧与火花！',
        },
      },
    },
    introScenes: {
      'curious-sparks': {
        title: '好奇的火花',
        caption: '伊莎贝拉拆开闹钟，想找找里面住着的小小音乐家！',
        onoma: {
          'tick-tock': '滴答-滴答！',
          'clack-pop': '咔哒-啪！',
          'boing-clock': '咣当！',
        },
      },
      'closet-code': {
        title: '衣柜密码',
        caption: '“你好，用户伊莎贝拉！我是 T.I.M.——派来向你学习的机器人！”',
        onoma: {
          'beep-whirr': '嘀！嗡—咔嗒！',
          'zap-hatch': '滋啦！',
          'robo-chirp': '啾-叮！',
        },
      },
      'robot-school': {
        title: '校园大闹剧',
        caption: '“答案是 4！来源：机器人百科！”——奎斯特老师吓了一跳！',
        onoma: {
          'zip-bag': '唰-咻！',
          'boom-answer': '轰隆！',
          'class-haha': '哈哈哈！',
        },
      },
      'feelings-flavours': {
        title: '心情与味道',
        caption: '有些心情如果不及时抓住就会融化哦——快来亲自尝一尝吧！',
        onoma: {
          'scoop-pop': '啪唧-冰淇淋！',
          'slide-whoosh': '呼—咻！',
          'puppy-bonk': '咚！',
        },
      },
      'title-slam': {
        title: '伊莎贝拉与 T.I.M.',
        caption: '全新动画短片系列 · 友善发问 · 勇敢思考！',
        onoma: {
          'title-pow': '火花！',
          'title-smarts': '智慧！',
          'title-ding': '马上收看！',
        },
      },
    },
    soundboard: {
      eyebrow: '互动音效控制台',
      title: '点击按钮！',
      description: '每个动画节拍都配有复古机器人电子音、弹跳声和趣味漫画拟声词。',
      pads: {
        tickTock: { word: '滴答！', cue: '小闹钟' },
        beepWhirrClick: { word: '嘀-咔嗒！', cue: '秘密暗门' },
        robotHello: { word: '啾-叮！', cue: 'T.I.M. 声音' },
        boing: { word: '咣当！', cue: '弹簧跳跃' },
        zip: { word: '唰-咻！', cue: '书包拉链' },
        boomSplat: { word: '轰隆！', cue: '机器人百科' },
        whoosh: { word: '呼—咻！', cue: '滑梯冲刺' },
        bonk: { word: '咚！', cue: '小狗绊倒' },
      },
    },
    episodes: {
      eyebrow: '第一册 · 动画短片系列',
      title: '本片中登场的精彩剧集',
      descriptionBefore: '改编自 Pat E 作品',
      bookTitle: '《伊莎贝拉与 T.I.M.：衣柜密码》',
      descriptionAfter: '。点击任意短片即可跳转预览片段。',
      previewButton: '预览场景',
      items: {
        'ep-1': {
          number: '短片 01',
          title: '衣柜密码',
          runtime: '3 分钟',
          theme: '好奇与发现',
          hook: '旧毛衣后面传来有节奏的“嘀—嗡—咔嗒”声，揭开了一扇秘密暗门和一个亮着蓝眼睛的机器人。',
        },
        'ep-2': {
          number: '短片 02',
          title: '机器人上学记',
          runtime: '4 分钟',
          theme: '独立思考',
          hook: '躲在书包里的 T.I.M. 对机器人百科全盘相信，直到伊莎贝拉教会它如何独立思考并追问来源。',
        },
        'ep-3': {
          number: '短片 03',
          title: '情绪味觉探测器',
          runtime: '3.5 分钟',
          theme: '情绪与惊奇',
          hook: '机器人能像品尝奇怪的柠檬冰淇淋那样尝出快乐，或感受到高高举起双手滑下溜滑梯的心跳吗？',
        },
      },
    },
    cast: {
      eyebrow: '认识主角拍档',
      title: '智慧遇见火花',
      isabella: {
        meta: '9 岁 · 人类小发明家 · 点击切换画面',
        name: '伊莎贝拉',
        bio: '充满好奇心！喜欢拆开遥控器和闹钟研究世界是怎么运转的，还教会了一个机器人如何独立思考。',
      },
      tim: {
        meta: '思考交互模块 · 点击切换画面',
        name: 'T.I.M.',
        bio: '在衣柜秘密暗门后被发现。用合成旋律说话，像自行车车灯一样眨眼，最想尝尝情绪是什么味道！',
      },
    },
    footer: {
      basedOn: '改编自',
      bookLinkText: '《伊莎贝拉与 T.I.M.：智慧与火花三部曲（第一册：衣柜密码）》Pat E 著',
      tagline: '友善发问 · 勇敢思考',
    },
  },
};
