import { PHOTOS } from "../data/photos";

const asset = (rel) => `${import.meta.env.BASE_URL}assets/${rel}`;

/* =========================================================
   CONFIG — EDIT EVERYTHING HERE!
   Every piece of text, song info, photo list, and DOB hash
   lives in this single CONFIG object.
   ========================================================= */
const CONFIG = {
  sisterName: "Sammu",
  myName: "Shrihan",

  // Store ONLY the SHA-256 hex hash of her DOB in DDMMYYYY format (digits only).
  // See README.md if you ever need to regenerate this hash.
  dobHash: "c0468fff90ff61d042e8e81caefcf67d4c61a5d3ebb46efbd318fb9d6f13bc1e",

  songTitle: "Chanda Mama Ve",
  artist: "Shrihan",
  songSrc: asset("song.mp3"),
  songCoverSrc: asset("song-cover.jpg"),
  memoriesSongSrc: asset("memories-song.mp3"),
  catSrc: asset("cat.png"),

  // Different cat reaction & scrapbook stickers used across screens
  cats: {
    party: asset("cat.png"),
    happy: asset("cats/cat-happy.png"),
    smile: asset("cats/cat-smile.png"),
    laugh: asset("cats/cat-laugh.png"),
    grumpy: asset("cats/cat-grumpy.png"),
    angry: asset("cats/cat-angry.png"),
    shy: asset("cats/cat-shy.png"),
    standing: asset("cats/cat-standing.png"),
    bee: asset("cats/cat-bee.png"),
    matcha: asset("cats/cat-matcha.png"),
    coffee: asset("cats/cat-coffee.png"),
    shark: asset("cats/cat-shark.png")
  },

  // Photo memories sourced from /public/assets/photo1.jpg ... photo24.jpg
  photos: PHOTOS.map((p) => ({ ...p, src: p.image })),

  loadingText: "loading...",

  lockScreen: {
    heading: "Enter your full birthday to unlock! 🎂",
    placeholder: "DD-MM-YYYY",
    buttonText: "UNLOCK 🎀",
    initialCatLine: "The most important date ever — yes, include the year too (DD-MM-YYYY), don't get lazy now! 🐾",
    initialCatMood: "party",
    wrongLines: [
      "Wrong date! Did you seriously forget your own birthday? 😾",
      "Your brother literally bet you'd get this wrong. Don't prove him right.",
      "Hint: the exact day your brother lost his peaceful life (full DD-MM-YYYY!). 😌"
    ],
    wrongMoods: ["grumpy", "angry", "coffee"]
  },

  questions: [
    {
      prompt: "Were you expecting a surprise today?",
      initialCatLine: "Be honest now... 👀",
      initialMood: "happy",
      goodLabel: "YES!",
      dodgeLabel: "NOT REALLY",
      dodgeLines: [
        "Not really? Your face says you've been waiting since morning. 😼",
        "The button disagrees with you. Press YES.",
        "Be honest. You checked your phone 10 times today."
      ],
      dodgeMoods: ["grumpy", "shy", "angry"],
      afterClickLine: "I knew it. You can't fool your brother. 😎",
      afterClickMood: "coffee"
    },
    {
      prompt: "Do you think your brother forgot your birthday?",
      initialCatLine: "Choose carefully, your brother is watching... 😼",
      initialMood: "bee",
      goodLabel: "NO, HE NEVER FORGETS",
      dodgeLabel: "YES, HE FORGOT",
      dodgeLines: [
        "Ouch. After everything I've done for you? 🥲",
        "Wrong button. Try the other one before I cry.",
        "I even set an alarm for this. Please."
      ],
      dodgeMoods: ["grumpy", "angry", "shy"],
      afterClickLine: "Correct. Brother of the year. 🏆",
      afterClickMood: "smile"
    },
    {
      prompt: "How much do you love your brother?",
      initialCatLine: "Don't break his heart on your birthday 🥺",
      initialMood: "standing",
      goodLabel: "100%",
      dodgeLabel: "50%",
      dodgeLines: [
        "50%?! I'm telling Mom. 😤",
        "Be careful, this answer is being recorded.",
        "Birthday rule: only 100% is allowed today."
      ],
      dodgeMoods: ["angry", "shark", "grumpy"],
      afterClickLine: "Aww. I'll remember this the next time we fight. 😌",
      afterClickMood: "smile"
    },
    {
      prompt: "Promise you won't get angry at what comes next?",
      initialCatLine: "Pinky promise required 🎀",
      initialMood: "shy",
      goodLabel: "I PROMISE",
      dodgeLabel: "NO",
      dodgeLines: [
        "That button has been banned. 😌",
        "You're already making the angry face, aren't you?",
        "Just press promise. You can break it later."
      ],
      dodgeMoods: ["coffee", "laugh", "grumpy"],
      afterClickLine: "Promise saved. Terms and conditions apply. 😂",
      afterClickMood: "laugh"
    },
    {
      prompt: "Ready for your gift?",
      initialCatLine: "Deep breath. No throwing things at your brother.",
      initialMood: "party",
      goodLabel: "OPEN",
      isFinalQuestion: true
    }
  ],

  giftScreen: {
    initialCatLine: "You have 1 gift 🎁. No refunds, no returns, no angry faces.",
    initialMood: "party",
    buttonText: "ACCEPT YOUR GIFT",
    openingCatLine: "Opening gift... please do not throw it at your brother.",
    openingMood: "smile",
    closedSrc: asset("gift-closed.png"),
    openSrc: asset("gift-open.png"),
    confettiEmojis: ["🎀", "🌷", "🐾", "💗", "✨"],
    shakeMs: 600,
    flashMs: 300,
    swapAtMs: 750,
    burstAtMs: 900,
    popCardAtMs: 1600,
    advanceAtMs: 2600,
    confettiCount: 52
  },

  ageScreen: {
    heading: "AGE UNLOCKED",
    mood: "laugh",
    catTemplate: "You've been alive for {days} days and been angry for {angryDays} of them. 😂",
    buttonText: "CONTINUE"
  },

  envelopeScreen: {
    title: "CLICK ANY CARD FOR YOU!",
    catLine: "Pick an envelope. Choose wisely, like a kdrama female lead.",
    mood: "matcha",
    couponCatLine: "Coupons! Valid only when your brother is not being annoying.",
    couponMood: "grumpy",
    labels: {
      letter: "my letter for you",
      coupons: "memory coupons",
      music: "a song for you"
    },
    finishButton: "FINISH ✨"
  },

  letter: {
    headerTemplate: "Dear {sisterName},",
    skipHint: "tap letter to skip",
    bodyTemplate: `Happy birthday, you menace! 🎂

Another year older, and still not taller than me. Respect. 😎

Let me say a few things before you get angry (I know you will, but let me finish first):

1. Thank you for being the only person who can say "I'm not angry" while looking like a volcano about to erupt. 🌋

2. Thank you for never sharing your snacks, but always sharing your opinions. I have learned to accept both.

3. Thank you for being so silent in public and so LOUD at home. Two different people. One sister. I still haven't figured out which is the real one. 😂

Jokes aside, I've learned a lot from you, little one. You never pretend, you love quietly, and you stay simple in a world that keeps trying to make everyone fake. You're like Sang Zhi: quiet and shy on the outside, but strong where it counts. I secretly look up to that, and I'll deny it if you ever repeat it.

Yes, you get angry in two seconds. But you also forgive in three. That's the best part of you, and honestly, someone has to put up with my nonsense too. 💗

Remember, no matter how much we fight over the remote, the charger or who ate what, I'm always on your side. Always. If anyone troubles you, just tell your brother. I'll handle it (or at least stand behind you and look scary).

I hope this year gives you a happy ending like in your dramas: good food, good people, zero drama in real life, and all your wishes coming true. 🎀

Your annoying but loyal brother,
{myName}

P.S. Don't be angry about the photos coming next. It's not my fault you look cute in them. 😂`
  },

  coupons: {
    heading: "MEMORY COUPONS",
    hint: "Drag or tap a stub to tear & redeem! ✂️",
    stampText: "REDEEMED",
    items: [
      {
        theme: "pink",
        topLine: "free ticket for",
        bigTitle: "SNACK",
        subLine: "no sharing needed",
        footerLine: "uses: 1 only • expires: never",
        stubText: "961004",
        leftSerial: "961004"
      },
      {
        theme: "sage",
        topLine: "1 free",
        bigTitle: "FAVOR",
        subLine: "brother handles it",
        footerLine: "available for 1-time use <3",
        stubText: "0560418",
        hearts: true
      },
      {
        theme: "kraft",
        topLine: "1 free",
        bigTitle: "SLEEP-IN PASS",
        subLine: "no waking you up",
        footerLine: "uses: 1 only • expires: never",
        stubText: "KEEP THIS COUPON"
      },
      {
        theme: "pink",
        topLine: "free ticket for",
        bigTitle: "YOU WIN THE ARGUMENT",
        subLine: "card — just use it to win instantly",
        footerLine: "uses: 1 only",
        stubText: "961004",
        leftSerial: "961004"
      }
    ]
  },

  musicPlayer: {
    heading: "A SONG FOR YOU",
    playLabel: "▶ PLAY",
    pauseLabel: "⏸ PAUSE",
    missingAudioText: "Drop your song at assets/song.mp3 to play it here 🎵"
  },

  finaleScreen: {
    titleTemplate: "Happy Birthday, {sisterName}!",
    subtitleTemplate: "Made with love by {myName} ♥",
    cakeSrc: asset("cake.png"),
    backToMemoriesButton: "← BACK TO MEMORIES",
    backButton: "← BACK TO CARDS"
  },

  easterEgg: {
    tapsRequired: 5,
    message: "Okay okay, stop poking me! A secret: your brother is proud of you. Don't tell him I said that.",
    buttonText: "SHHH! OKAY 🎀"
  },

  // Sound effects map (optional MP3 overrides in /assets/sfx/ + Web Audio fallbacks)
  sfx: {
    keyTick:         { src: asset("sfx/keyTick.mp3"),         volume: 0.1 },
    unlock:          { src: asset("sfx/unlock.mp3"),          volume: 0.38 },
    wrong:           { src: asset("sfx/wrong.mp3"),           volume: 0.4 },
    success:         { src: asset("sfx/success.mp3"),         volume: 0.42 },
    click:           { src: asset("sfx/click.mp3"),           volume: 0.32 },
    whoosh:          { src: asset("sfx/whoosh.mp3"),          volume: 0.36 },
    meow1:           { src: asset("sfx/meow1.mp3"),           volume: 0.35 },
    meow2:           { src: asset("sfx/meow2.mp3"),           volume: 0.35 },
    meow3:           { src: asset("sfx/meow3.mp3"),           volume: 0.35 },
    meowBig:         { src: asset("sfx/meowBig.mp3"),         volume: 0.44 },
    tada:            { src: asset("sfx/tada.mp3"),            volume: 0.42 },
    ribbon:          { src: asset("sfx/ribbon.mp3"),          volume: 0.36 },
    partyHorn:       { src: asset("sfx/partyHorn.mp3"),       volume: 0.45 },
    confettiPop:     { src: asset("sfx/confettiPop.mp3"),     volume: 0.4 },
    ageTick:         { src: asset("sfx/ageTick.mp3"),         volume: 0.32 },
    ding:            { src: asset("sfx/ding.mp3"),            volume: 0.4 },
    curtains:        { src: asset("sfx/curtains.mp3"),        volume: 0.4 },
    paper:           { src: asset("sfx/paper.mp3"),           volume: 0.38 },
    typewriter:      { src: asset("sfx/typewriter.mp3"),      volume: 0.1 },
    stamp:           { src: asset("sfx/stamp.mp3"),           volume: 0.46 },
    tapePlay:        { src: asset("sfx/tapePlay.mp3"),        volume: 0.35 },
    shutter:         { src: asset("sfx/shutter.mp3"),         volume: 0.34 },
    blow:            { src: asset("sfx/blow.mp3"),            volume: 0.4 },
    fireworkLaunch:  { src: asset("sfx/fireworkLaunch.mp3"),  volume: 0.34 },
    fireworkBoom:    { src: asset("sfx/fireworkBoom.mp3"),    volume: 0.46 },
    fireworkCrackle: { src: asset("sfx/fireworkCrackle.mp3"), volume: 0.38 },
    back:            { src: asset("sfx/back.mp3"),            volume: 0.32 }
  }
};

/* =========================================================
   APPLICATION STATE & HELPERS
   ========================================================= */
const state = {
  currentScreen: "lock",
  wrongTries: 0,
  questionIndex: 0,
  dodgeCount: 0,
  questionLocked: false,
  unlockedDob: null, // { day, month, year } stored in memory only after hash match
  ageTimer: null,
  openedCards: new Set(),
  envelopesEnteredOnce: false,
  redeemedCoupons: new Set(),
  letterTimer: null,
  letterFullText: "",
  letterTypedIndex: 0,
  letterTypingDone: false,
  catTapCount: 0,
  meowIndex: 0,
  candleBlown: false,
  isBlowing: false,
  hasCelebratedFireworks: false,
  micCleanup: null,
  onScreenChange: null,
  sfxMuted: false,
  audioUnlocked: false
};

const $ = (id) => document.getElementById(id);

function fillTokens(str, extra = {}) {
  return String(str)
    .replaceAll("{sisterName}", CONFIG.sisterName)
    .replaceAll("{myName}", CONFIG.myName)
    .replaceAll("{days}", extra.days ?? "")
    .replaceAll("{angryDays}", extra.angryDays ?? "");
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* =========================================================
   SOUND EFFECTS SYSTEM (playSfx + Web Audio API fallbacks)
   ========================================================= */
let audioCtx = null;
const sfxLastPlayed = {};
const sfxMissingFiles = new Set();
const sfxAudioProbe = {};

function getAudioContext() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

function unlockAudio() {
  state.audioUnlocked = true;
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  } catch {
    // Ignore audio context errors silently
  }
}

function initMuteButton() {
  try {
    state.sfxMuted = sessionStorage.getItem("birthday_sfx_muted") === "1";
  } catch {
    state.sfxMuted = false;
  }

  const btn = $("mute-btn");
  const syncMuteBtn = () => {
    btn.textContent = state.sfxMuted ? "🔇" : "🔊";
    btn.setAttribute("aria-pressed", String(state.sfxMuted));
    btn.setAttribute("aria-label", state.sfxMuted ? "Unmute sound effects" : "Mute sound effects");
    const memAudio = $("memories-audio");
    if (memAudio) memAudio.muted = state.sfxMuted;
  };
  syncMuteBtn();

  btn.addEventListener("click", () => {
    unlockAudio();
    state.sfxMuted = !state.sfxMuted;
    try {
      sessionStorage.setItem("birthday_sfx_muted", state.sfxMuted ? "1" : "0");
    } catch {
      // Ignore storage errors
    }
    syncMuteBtn();
    if (!state.sfxMuted) {
      playSfx("click");
      if (state.currentScreen === "memories") playMemoriesSong();
    }
  });

  // Unlock Web Audio on first user gesture as backup for UNLOCK tap
  const firstGesture = () => unlockAudio();
  document.addEventListener("pointerdown", firstGesture, { once: true, passive: true });
  document.addEventListener("keydown", firstGesture, { once: true, passive: true });
}

function isSongPlaying() {
  const audio = $("birthday-audio");
  const memAudio = $("memories-audio");
  return Boolean(
    (audio && !audio.paused && !audio.ended) ||
      (memAudio && !memAudio.paused && !memAudio.ended && !memAudio.muted)
  );
}

function playMemoriesSong() {
  const memAudio = $("memories-audio");
  if (!memAudio) return;
  const playerAudio = $("birthday-audio");
  if (playerAudio && !playerAudio.paused) playerAudio.pause();

  if (!memAudio.getAttribute("src")) {
    memAudio.src = CONFIG.memoriesSongSrc;
  }
  memAudio.loop = true;
  memAudio.volume = 0.72;
  memAudio.muted = state.sfxMuted;
  if (memAudio.paused) {
    memAudio.play().catch(() => {});
  }
}

function pauseMemoriesSong() {
  const memAudio = $("memories-audio");
  if (memAudio && !memAudio.paused) {
    memAudio.pause();
  }
}

function playSfx(name) {
  if (state.sfxMuted || document.hidden) return;
  const entry = CONFIG.sfx && CONFIG.sfx[name];
  if (!entry) return;

  const now = performance.now();
  if (now - (sfxLastPlayed[name] || 0) < 80) return;
  sfxLastPlayed[name] = now;

  let vol = typeof entry.volume === "number" ? entry.volume : 0.35;
  if (isSongPlaying()) vol *= 0.2;
  vol = Math.max(0, Math.min(1, vol));

  const src = entry.src;
  if (src && !sfxMissingFiles.has(src)) {
    const cached = sfxAudioProbe[src];
    if (cached === "ready") {
      try {
        const clip = new Audio(src);
        clip.volume = vol;
        clip.play().catch(() => {
          sfxMissingFiles.add(src);
          playSynthSfx(name, vol);
        });
        return;
      } catch {
        sfxMissingFiles.add(src);
      }
    } else if (!cached) {
      sfxAudioProbe[src] = "loading";
      try {
        const probe = new Audio(src);
        probe.preload = "auto";
        probe.addEventListener(
          "canplaythrough",
          () => {
            sfxAudioProbe[src] = "ready";
          },
          { once: true }
        );
        probe.addEventListener(
          "error",
          () => {
            sfxMissingFiles.add(src);
            sfxAudioProbe[src] = "missing";
          },
          { once: true }
        );
      } catch {
        sfxMissingFiles.add(src);
      }
    }
  }

  playSynthSfx(name, vol);
}

function playSynthSfx(name, vol) {
  if (!state.audioUnlocked) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state === "suspended") return;

  const t = ctx.currentTime;

  const tone = (freqStart, freqEnd, dur, type = "sine", gainPeak = vol, delay = 0) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    const start = t + delay;
    osc.frequency.setValueAtTime(freqStart, start);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), start + dur);
    }
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gainPeak, start + Math.min(0.015, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  };

  const noiseBurst = (dur, filterFreq, filterType = "bandpass", gainPeak = vol, delay = 0, q = 1.4) => {
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, t + delay);
    filter.Q.value = q;
    const g = ctx.createGain();
    const start = t + delay;
    g.gain.setValueAtTime(gainPeak, start);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start(start);
  };

  const playKittenMeow = (fStart, fPeak, fEnd, dur, gainMul = 0.72) => {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const formant = ctx.createBiquadFilter();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();

    osc.type = "sawtooth";
    osc2.type = "triangle";

    // Natural kitten meow pitch contour: soft rise -> sweet falling slide
    osc.frequency.setValueAtTime(fStart, t);
    osc.frequency.exponentialRampToValueAtTime(fPeak, t + dur * 0.28);
    osc.frequency.exponentialRampToValueAtTime(fEnd, t + dur);

    osc2.frequency.setValueAtTime(fStart * 2, t);
    osc2.frequency.exponentialRampToValueAtTime(fPeak * 2, t + dur * 0.28);
    osc2.frequency.exponentialRampToValueAtTime(fEnd * 1.9, t + dur);

    // Vocal formant resonance ("mee-oww")
    formant.type = "bandpass";
    formant.Q.setValueAtTime(2.4, t);
    formant.frequency.setValueAtTime(1250, t);
    formant.frequency.exponentialRampToValueAtTime(2150, t + dur * 0.3);
    formant.frequency.exponentialRampToValueAtTime(920, t + dur);

    lp.type = "lowpass";
    lp.frequency.setValueAtTime(2800, t);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol * gainMul, t + dur * 0.18);
    g.gain.setValueAtTime(vol * gainMul * 0.85, t + dur * 0.52);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(formant);
    osc2.connect(formant);
    formant.connect(lp);
    lp.connect(g);
    g.connect(ctx.destination);

    osc.start(t);
    osc2.start(t);
    osc.stop(t + dur + 0.03);
    osc2.stop(t + dur + 0.03);
    // Tiny soft breath onset
    noiseBurst(0.05, 1900, "bandpass", vol * 0.14, 0, 2.0);
  };

  const playDreamyShimmer = (baseDelay = 0, peak = 0.22) => {
    [1174.66, 1567.98, 2093.0, 2637.02].forEach((f, i) => {
      tone(f, f * 1.01, 0.24, "sine", vol * peak, baseDelay + i * 0.065);
    });
  };

  switch (name) {
    case "keyTick":
      tone(980, 720, 0.028, "triangle", vol);
      break;
    case "unlock":
      tone(660, 880, 0.09, "square", vol * 0.45);
      tone(990, 1180, 0.12, "triangle", vol * 0.6, 0.05);
      break;
    case "wrong":
      tone(190, 110, 0.18, "sawtooth", vol * 0.55);
      tone(145, 95, 0.2, "square", vol * 0.35, 0.12);
      break;
    case "success":
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, f, 0.14, "triangle", vol * 0.75, i * 0.075));
      playDreamyShimmer(0.18, 0.2);
      break;
    case "click":
      tone(520, 760, 0.06, "sine", vol * 0.7);
      break;
    case "back":
      tone(620, 360, 0.075, "sine", vol * 0.65);
      break;
    case "whoosh":
      tone(340, 880, 0.14, "sine", vol * 0.55);
      noiseBurst(0.12, 1400, "bandpass", vol * 0.35);
      break;
    case "meow1":
      playKittenMeow(490, 790, 440, 0.32, 0.85);
      break;
    case "meow2":
      playKittenMeow(560, 890, 520, 0.28, 0.85);
      break;
    case "meow3":
      playKittenMeow(430, 710, 390, 0.36, 0.85);
      break;
    case "meowBig":
      playKittenMeow(510, 940, 460, 0.46, 0.95);
      playDreamyShimmer(0.14, 0.26);
      break;
    case "tada":
      tone(523.25, 523.25, 0.12, "triangle", vol * 0.65);
      tone(659.25, 659.25, 0.12, "triangle", vol * 0.65, 0.09);
      tone(783.99, 783.99, 0.28, "triangle", vol * 0.8, 0.18);
      playDreamyShimmer(0.2, 0.22);
      break;
    case "ribbon":
      noiseBurst(0.28, 1900, "bandpass", vol * 0.45, 0, 1.8);
      tone(420, 740, 0.22, "sine", vol * 0.25);
      break;
    case "partyHorn":
      tone(392, 523, 0.18, "sawtooth", vol * 0.35);
      tone(523, 659, 0.26, "sawtooth", vol * 0.38, 0.08);
      break;
    case "confettiPop":
      tone(280, 920, 0.07, "sine", vol * 0.7);
      noiseBurst(0.11, 2400, "highpass", vol * 0.5, 0.02);
      playDreamyShimmer(0.05, 0.25);
      break;
    case "ageTick":
      tone(880, 620, 0.035, "square", vol * 0.35);
      break;
    case "ding":
      tone(1046.5, 1046.5, 0.36, "sine", vol * 0.75);
      playDreamyShimmer(0.04, 0.24);
      break;
    case "curtains":
      noiseBurst(0.55, 950, "bandpass", vol * 0.45, 0, 0.9);
      playDreamyShimmer(0.16, 0.28);
      break;
    case "paper":
      noiseBurst(0.16, 2200, "bandpass", vol * 0.55, 0, 1.2);
      break;
    case "typewriter":
      tone(760, 420, 0.02, "triangle", vol * 0.8);
      break;
    case "stamp":
      tone(140, 58, 0.14, "sine", vol * 0.95);
      noiseBurst(0.08, 600, "lowpass", vol * 0.55);
      break;
    case "tapePlay":
      tone(420, 260, 0.045, "square", vol * 0.45);
      tone(660, 540, 0.035, "triangle", vol * 0.4, 0.03);
      break;
    case "shutter":
      noiseBurst(0.035, 3000, "highpass", vol * 0.55);
      noiseBurst(0.04, 1800, "bandpass", vol * 0.45, 0.055);
      break;
    case "blow":
      noiseBurst(0.36, 700, "lowpass", vol * 0.55);
      break;
    case "fireworkLaunch":
      tone(320, 1450, 0.48, "sine", vol * 0.42);
      noiseBurst(0.45, 1800, "bandpass", vol * 0.22);
      break;
    case "fireworkBoom":
      tone(115, 36, 0.45, "sine", vol * 0.95);
      noiseBurst(0.42, 420, "lowpass", vol * 0.75);
      break;
    case "fireworkCrackle":
      for (let i = 0; i < 6; i++) {
        noiseBurst(0.05, 2800 + i * 250, "highpass", vol * 0.45, i * 0.065);
      }
      break;
    default:
      tone(540, 680, 0.07, "sine", vol * 0.6);
  }
}

function playRotatingMeow() {
  const keys = ["meow1", "meow2", "meow3"];
  const key = keys[state.meowIndex % keys.length];
  state.meowIndex += 1;
  playSfx(key);
}

/* ---------- SHA-256 (Web Crypto primary + pure-JS fallback if file:// blocks subtle) ---------- */
async function sha256Hex(text) {
  if (window.crypto && window.crypto.subtle) {
    const bytes = new TextEncoder().encode(text);
    const digest = await window.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return sha256Fallback(text);
}

// Compact synchronous SHA-256 fallback only used when crypto.subtle is unavailable
function sha256Fallback(ascii) {
  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }
  const maxWord = Math.pow(2, 32);
  let result = "";
  const words = [];
  const asciiBitLength = ascii.length * 8;
  const hash = [];
  const k = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  ascii += "\x80";
  while ((ascii.length % 64) - 56) ascii += "\x00";
  for (let i = 0; i < ascii.length; i++) {
    const j = ascii.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

/* ---------- PRELOADER & SUSPENSEFUL PEEK CURTAINS ---------- */
let curtainTimers = [];

function spawnCurtainSparkles() {
  const container = $("curtain-sparkles");
  if (!container || prefersReducedMotion()) return;
  container.innerHTML = "";
  const icons = ["✨", "💗", "✨", "🎀", "✨"];
  for (let i = 0; i < 16; i++) {
    const dot = document.createElement("span");
    dot.className = "curtain-sparkle-dot";
    dot.textContent = icons[i % icons.length];
    dot.style.left = `${12 + Math.random() * 76}%`;
    dot.style.top = `${14 + Math.random() * 70}%`;
    dot.style.animationDelay = `${(i * 0.08).toFixed(2)}s`;
    container.appendChild(dot);
  }
}

function playPeekCurtains(holdMs = 650, withEffects = false) {
  const overlay = $("entrance-curtains");
  if (!overlay) return;

  curtainTimers.forEach((t) => clearTimeout(t));
  curtainTimers = [];

  if (prefersReducedMotion()) {
    overlay.hidden = true;
    return;
  }

  // Reset closed peek state cleanly before opening
  overlay.classList.remove("is-opening");
  overlay.hidden = false;
  void overlay.offsetWidth;

  const openTimer = setTimeout(() => {
    overlay.classList.add("is-opening");
    if (withEffects) {
      playSfx("curtains");
      spawnCurtainSparkles();
    }
    const hideTimer = setTimeout(() => {
      overlay.hidden = true;
      overlay.classList.remove("is-opening");
      const sparkles = $("curtain-sparkles");
      if (sparkles) sparkles.innerHTML = "";
    }, 2700);
    curtainTimers.push(hideTimer);
  }, holdMs);

  curtainTimers.push(openTimer);
}

const preloadedUrls = new Set();

function preloadUrlBatch(urls) {
  urls.forEach((src) => {
    if (!src || preloadedUrls.has(src)) return;
    preloadedUrls.add(src);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.src = src;
  });
}

function preloadNextScreenAssets(screenName) {
  if (screenName === "lock") {
    preloadUrlBatch([
      CONFIG.cats.happy,
      CONFIG.cats.smile,
      CONFIG.cats.laugh,
      CONFIG.cats.standing,
      CONFIG.cats.bee
    ]);
  } else if (screenName === "questions") {
    preloadUrlBatch([CONFIG.giftScreen.closedSrc, CONFIG.giftScreen.openSrc, CONFIG.cats.matcha]);
  } else if (screenName === "gift" || screenName === "age") {
    preloadUrlBatch([CONFIG.cats.shy, CONFIG.cats.coffee, CONFIG.songCoverSrc]);
  } else if (screenName === "envelopes") {
    preloadUrlBatch([CONFIG.finaleScreen.cakeSrc, CONFIG.cats.shark]);
    // Preload sphere photos lazily during idle time so InfiniteMenu atlas is warm
    const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 120));
    schedule(() => {
      preloadUrlBatch(CONFIG.photos.slice(0, 12).map((p) => p.src));
      setTimeout(() => preloadUrlBatch(CONFIG.photos.slice(12).map((p) => p.src)), 280);
    });
  }
}

function preloadImages() {
  const preloader = $("preloader");
  const fill = $("preloader-fill");
  $("preloader-text").textContent = CONFIG.loadingText;

  // Boot fast: preload only immediate Lock + first Question assets
  const sources = [
    CONFIG.catSrc,
    asset("curtain.png"),
    CONFIG.cats.angry,
    CONFIG.cats.grumpy,
    CONFIG.cats.coffee
  ];
  const uniqueSources = [...new Set(sources)];
  uniqueSources.forEach((s) => preloadedUrls.add(s));

  let loaded = 0;
  const total = Math.max(1, uniqueSources.length);

  const updateProgress = () => {
    loaded += 1;
    const pct = Math.min(100, Math.round((loaded / total) * 100));
    fill.style.width = `${pct}%`;
  };

  const loaders = uniqueSources.map(
    (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          updateProgress();
          resolve();
        };
        img.onerror = () => {
          updateProgress();
          resolve();
        };
        img.src = src;
      })
  );

  const safetyTimeout = new Promise((resolve) => setTimeout(resolve, 2500));

  Promise.race([Promise.all(loaders), safetyTimeout]).then(() => {
    fill.style.width = "100%";
    setTimeout(() => {
      preloader.classList.add("is-done");
      playPeekCurtains(650);
      preloadNextScreenAssets("lock");
    }, 150);
  });
}

/* ---------- CAT COMPANION & EASTER EGG ---------- */
function setCatMood(mood = "party") {
  const img = $("cat-img");
  const nextSrc = CONFIG.cats[mood] || CONFIG.catSrc;
  if (img.getAttribute("src") !== nextSrc) {
    img.src = nextSrc;
  }
}

function spawnCatShimmers(count = 4) {
  const cat = $("cat-companion");
  if (!cat || prefersReducedMotion()) return;
  const marks = ["✦", "✨", "✧", "💗"];
  for (let i = 0; i < count; i++) {
    const sp = document.createElement("span");
    sp.className = "cat-shimmer-pop";
    sp.textContent = marks[i % marks.length];
    sp.style.left = `${22 + Math.random() * 56}%`;
    sp.style.top = `${36 + Math.random() * 44}%`;
    sp.style.animationDelay = `${(i * 0.07).toFixed(2)}s`;
    cat.appendChild(sp);
    setTimeout(() => sp.remove(), 1100);
  }
}

function mountCat(slotId, speechText, mood = "party", shouldMeow = true) {
  const cat = $("cat-companion");
  const slot = $(slotId);
  if (!slot) {
    cat.hidden = true;
    return;
  }
  slot.appendChild(cat);
  cat.hidden = false;
  setCatMood(mood);
  if (typeof speechText === "string") {
    $("cat-bubble-text").textContent = speechText;
    if (shouldMeow && speechText) {
      playRotatingMeow();
      spawnCatShimmers(3);
    }
  }
}

function setCatSpeech(text, mood, shouldMeow = false) {
  $("cat-bubble-text").textContent = text;
  if (mood) setCatMood(mood);
  if (shouldMeow && text) {
    playRotatingMeow();
    spawnCatShimmers(3);
  }
}

function initCatEasterEgg() {
  $("cat-img").src = CONFIG.catSrc;
  $("easter-cat-img").src = CONFIG.cats.shy || CONFIG.catSrc;
  $("letter-cat-sticker").src = CONFIG.cats.shy;
  $("music-cat-sticker").src = CONFIG.cats.coffee;
  $("memories-cat-sticker-left").src = CONFIG.cats.smile;
  $("memories-cat-sticker-right").src = CONFIG.cats.shark;

  $("cat-tap-btn").addEventListener("click", () => {
    unlockAudio();
    state.catTapCount += 1;
    spawnCatShimmers(5);
    if (state.catTapCount >= CONFIG.easterEgg.tapsRequired) {
      state.catTapCount = 0;
      playSfx("meowBig");
      $("easter-text").textContent = CONFIG.easterEgg.message;
      $("easter-close-btn").textContent = CONFIG.easterEgg.buttonText;
      $("easter-modal").hidden = false;
      $("easter-close-btn").focus();
    } else {
      playRotatingMeow();
    }
  });

  const closeEaster = () => {
    playSfx("click");
    $("easter-modal").hidden = true;
    $("cat-tap-btn").focus();
  };

  $("easter-close-btn").addEventListener("click", closeEaster);
  $("easter-modal").addEventListener("click", (e) => {
    if (e.target === $("easter-modal")) closeEaster();
  });
}

/* ---------- CONFETTI BURST ---------- */
function launchConfetti(emojis = CONFIG.giftScreen.confettiEmojis, count) {
  if (prefersReducedMotion()) return;
  const finalCount = typeof count === "number" ? count : window.innerWidth < 768 ? 28 : 56;
  const layer = $("confetti-layer");
  for (let i = 0; i < finalCount; i++) {
    const span = document.createElement("span");
    span.className = "confetti-piece";
    span.textContent = emojis[i % emojis.length];
    span.style.left = `${Math.random() * 96}%`;
    span.style.setProperty("--dur", `${1.8 + Math.random() * 1.4}s`);
    span.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 140}px`);
    span.style.setProperty("--spin", `${(Math.random() - 0.5) * 720}deg`);
    span.style.animationDelay = `${Math.random() * 0.35}s`;
    layer.appendChild(span);
    setTimeout(() => span.remove(), 3600);
  }
}

/* ---------- SCREEN TRANSITIONS ---------- */
const DOM_SCREEN_IDS = [
  "screen-lock",
  "screen-questions",
  "screen-gift",
  "screen-age",
  "screen-envelopes",
  "screen-letter",
  "screen-coupons",
  "screen-music",
  "screen-finale"
];

function showScreen(name) {
  state.currentScreen = name;

  // Stop background timers when leaving age or letter views
  if (name !== "age" && state.ageTimer) {
    clearInterval(state.ageTimer);
    state.ageTimer = null;
  }
  if (name !== "letter" && state.letterTimer) {
    clearTimeout(state.letterTimer);
    state.letterTimer = null;
  }
  if (name !== "music") {
    const musicAudio = $("birthday-audio");
    if (musicAudio && !musicAudio.paused) {
      musicAudio.pause();
    }
  }
  if (name !== "memories") {
    pauseMemoriesSong();
  }
  if (name !== "finale" && state.micCleanup) {
    state.micCleanup();
    state.micCleanup = null;
  }

  // Keep the first pink gingham background across all screens
  document.body.classList.add("bg-gingham");
  document.body.classList.remove("bg-crumpled", "show-curtains");

  DOM_SCREEN_IDS.forEach((id) => {
    const el = $(id);
    if (!el) return;
    const active = id === `screen-${name}`;
    el.hidden = !active;
    el.classList.toggle("is-active", active);
  });

  if (typeof state.onScreenChange === "function") {
    state.onScreenChange(name);
  }

  // Hide cat on screens without a cat slot
  if (name === "letter" || name === "music" || name === "memories" || name === "finale") {
    $("cat-companion").hidden = true;
  }

  preloadNextScreenAssets(name);
  window.scrollTo({
    top: 0,
    behavior: name === "memories" || prefersReducedMotion() ? "auto" : "smooth"
  });
}

/* ---------- 1. LOCK SCREEN ---------- */
function nudgeLockHold() {
  if (state.currentScreen !== "lock") return;
  unlockAudio();
  playSfx("click");
  setCatSpeech("Press & hold the button until it fills up! 🐾", "smile", false);
}

let lockSubmitting = false;

async function handleLockSubmit() {
  if (lockSubmitting || state.currentScreen !== "lock") return;
  lockSubmitting = true;
  try {
    unlockAudio();
    playSfx("unlock");

    const raw = $("dob-input").value;
    const digits = raw.replace(/\D/g, "");

    let isMatch = false;
    if (digits.length === 8) {
      const hash = await sha256Hex(digits);
      isMatch = hash === CONFIG.dobHash.toLowerCase();
    }

    if (isMatch) {
      playSfx("success");
      state.unlockedDob = {
        day: parseInt(digits.slice(0, 2), 10),
        month: parseInt(digits.slice(2, 4), 10),
        year: parseInt(digits.slice(4, 8), 10)
      };
      setTimeout(() => startQuestions(), 260);
      return;
    }

    // Wrong date: increment counter, shake card, cycle cat line & mood
    playSfx("wrong");
    state.wrongTries += 1;
    const lines = CONFIG.lockScreen.wrongLines;
    const moods = CONFIG.lockScreen.wrongMoods || [];
    const lineIdx = Math.min(state.wrongTries - 1, lines.length - 1);
    setCatSpeech(lines[lineIdx], moods[lineIdx], false);

    const card = document.querySelector(".lock-card");
    card.classList.remove("shake");
    void card.offsetWidth; // trigger reflow to replay shake
    card.classList.add("shake");
    $("dob-input").focus();
  } finally {
    lockSubmitting = false;
  }
}

function initLockScreen() {
  $("lock-heading").textContent = CONFIG.lockScreen.heading;
  const dobInput = $("dob-input");
  dobInput.placeholder = CONFIG.lockScreen.placeholder;
  mountCat("lock-cat-slot", CONFIG.lockScreen.initialCatLine, CONFIG.lockScreen.initialCatMood, false);

  dobInput.addEventListener("input", () => {
    unlockAudio();
    playSfx("keyTick");
  });

  dobInput.addEventListener("focus", () => {
    setTimeout(() => {
      dobInput.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }, 220);
  });

  $("lock-form").addEventListener("submit", (e) => {
    e.preventDefault();
    handleLockSubmit();
  });
}

/* ---------- 2. QUESTION SCREENS ---------- */
function startQuestions() {
  state.questionIndex = 0;
  showScreen("questions");
  renderQuestion();
}

function renderQuestion() {
  const q = CONFIG.questions[state.questionIndex];
  state.dodgeCount = 0;
  state.questionLocked = false;

  $("question-heading").textContent = q.prompt;
  mountCat("question-cat-slot", q.initialCatLine, q.initialMood || "party");

  const goodBtn = $("q-good-btn");
  const dodgeBtn = $("q-dodge-btn");

  // Reset button positioning cleanly for each question
  goodBtn.textContent = q.goodLabel;
  goodBtn.disabled = false;

  dodgeBtn.classList.remove("is-dodging");
  dodgeBtn.style.left = "";
  dodgeBtn.style.top = "";
  dodgeBtn.disabled = false;
  dodgeBtn.onpointerenter = null;
  dodgeBtn.ontouchstart = null;
  dodgeBtn.onpointerdown = null;
  dodgeBtn.onclick = null;

  if (q.isFinalQuestion) {
    dodgeBtn.hidden = true;
  } else {
    dodgeBtn.hidden = false;
    dodgeBtn.textContent = q.dodgeLabel;
  }

  goodBtn.onclick = () => handleGoodAnswer(q);

  if (q.dodgeLines) {
    let lastDodgeAt = 0;
    // Dodge button runs away to a random spot on the screen whenever touched or hovered!
    const triggerDodge = (ev) => {
      if (state.questionLocked) return;
      ev.preventDefault();
      ev.stopPropagation();

      const now = performance.now();
      if (now - lastDodgeAt < 120) return;
      lastDodgeAt = now;

      const idx = state.dodgeCount % q.dodgeLines.length;
      const line = q.dodgeLines[idx];
      const mood = q.dodgeMoods ? q.dodgeMoods[idx % q.dodgeMoods.length] : undefined;
      state.dodgeCount += 1;
      playSfx("whoosh");
      setCatSpeech(line, mood, false);

      moveDodgeButton(dodgeBtn, goodBtn, ev);
    };

    dodgeBtn.onpointerenter = (ev) => {
      if (ev.pointerType === "mouse") triggerDodge(ev);
    };
    dodgeBtn.ontouchstart = triggerDodge;
    dodgeBtn.onpointerdown = (ev) => {
      if (ev.pointerType !== "mouse") triggerDodge(ev);
    };
    dodgeBtn.onclick = triggerDodge;
  }
}

function rectsOverlap(a, b, pad = 12) {
  return !(
    a.right + pad < b.left ||
    a.left - pad > b.right ||
    a.bottom + pad < b.top ||
    a.top - pad > b.bottom
  );
}

function getSafeViewportBounds() {
  const vv = window.visualViewport;
  const vw = Math.min(document.documentElement.clientWidth || window.innerWidth, vv ? vv.width : window.innerWidth);
  const vh = Math.min(window.innerHeight, vv ? vv.height : window.innerHeight);
  return { vw, vh };
}

function moveDodgeButton(dodgeBtn, goodBtn, ev) {
  const btnRect = dodgeBtn.getBoundingClientRect();
  const goodRect = goodBtn.getBoundingClientRect();
  const catRect = $("cat-companion").getBoundingClientRect();
  const muteRect = $("mute-btn")?.getBoundingClientRect();
  const { vw, vh } = getSafeViewportBounds();

  const padX = 16;
  const minY = 58;
  const maxX = Math.max(padX, vw - btnRect.width - padX);
  const maxY = Math.max(minY, vh - btnRect.height - 20);

  const pointerX = ev.touches ? ev.touches[0].clientX : ev.clientX || vw / 2;
  const pointerY = ev.touches ? ev.touches[0].clientY : ev.clientY || vh / 2;

  let bestX = padX;
  let bestY = minY;
  let bestScore = -1;

  // Sample random spots across the visible viewport, avoiding pointer, GOOD button, cat, and mute button
  for (let i = 0; i < 32; i++) {
    const cx = padX + Math.random() * Math.max(0, maxX - padX);
    const cy = minY + Math.random() * Math.max(0, maxY - minY);
    const candidateRect = {
      left: cx,
      top: cy,
      right: cx + btnRect.width,
      bottom: cy + btnRect.height
    };

    const distPointer = Math.hypot(
      cx + btnRect.width / 2 - pointerX,
      cy + btnRect.height / 2 - pointerY
    );

    let penalty = 0;
    if (rectsOverlap(candidateRect, goodRect, 18)) penalty += 900;
    if (rectsOverlap(candidateRect, catRect, 12)) penalty += 500;
    if (muteRect && rectsOverlap(candidateRect, muteRect, 14)) penalty += 900;
    if (distPointer < 100) penalty += 500;

    const score = distPointer - penalty + Math.random() * 60;
    if (score > bestScore) {
      bestScore = score;
      bestX = cx;
      bestY = cy;
    }
  }

  dodgeBtn.classList.add("is-dodging");
  dodgeBtn.style.left = `${Math.round(Math.min(maxX, Math.max(padX, bestX)))}px`;
  dodgeBtn.style.top = `${Math.round(Math.min(maxY, Math.max(minY, bestY)))}px`;
}

function clampDodgeIntoViewport() {
  const dodgeBtn = $("q-dodge-btn");
  if (!dodgeBtn || !dodgeBtn.classList.contains("is-dodging") || state.currentScreen !== "questions") return;
  const btnRect = dodgeBtn.getBoundingClientRect();
  const { vw, vh } = getSafeViewportBounds();
  const padX = 16;
  const minY = 58;
  const maxX = Math.max(padX, vw - btnRect.width - padX);
  const maxY = Math.max(minY, vh - btnRect.height - 20);
  const curX = parseFloat(dodgeBtn.style.left) || padX;
  const curY = parseFloat(dodgeBtn.style.top) || minY;
  dodgeBtn.style.left = `${Math.round(Math.min(maxX, Math.max(padX, curX)))}px`;
  dodgeBtn.style.top = `${Math.round(Math.min(maxY, Math.max(minY, curY)))}px`;
}

function handleGoodAnswer(q) {
  if (state.questionLocked) return;
  state.questionLocked = true;
  $("q-good-btn").disabled = true;
  $("q-dodge-btn").disabled = true;

  if (q.goodLabel === "I PROMISE") {
    playSfx("tada");
  } else {
    playSfx("click");
  }

  const advance = () => {
    if (state.questionIndex < CONFIG.questions.length - 1) {
      state.questionIndex += 1;
      renderQuestion();
    } else {
      startGiftScreen();
    }
  };

  if (q.afterClickLine) {
    setCatSpeech(q.afterClickLine, q.afterClickMood, true);
    setTimeout(advance, prefersReducedMotion() ? 700 : 1500);
  } else {
    advance();
  }
}

/* ---------- 3. GIFT SCREEN ---------- */
function launchGiftBoxBurst(sourceEl, emojis, count) {
  if (prefersReducedMotion()) return;
  const rect = sourceEl.getBoundingClientRect();
  const originX = rect.left + rect.width * 0.5;
  const originY = rect.top + rect.height * 0.36;

  const particles = [];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "gift-burst-particle";
    el.textContent = emojis[i % emojis.length];
    document.body.appendChild(el);

    // Launch upward in a wide fan (-145deg to -35deg)
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
    const speed = 5.5 + Math.random() * 8.5;
    particles.push({
      el,
      x: originX + (Math.random() - 0.5) * 32,
      y: originY + (Math.random() - 0.5) * 14,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 14,
      gravity: 0.24 + Math.random() * 0.08,
      scale: 0.8 + Math.random() * 0.5,
      alpha: 1
    });
  }

  let frame = 0;
  const step = () => {
    frame += 1;
    let alive = 0;
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rot += p.vrot;
      if (frame > 52) p.alpha -= 0.03;

      if (p.alpha > 0 && p.y < window.innerHeight + 60) {
        alive += 1;
        p.el.style.opacity = Math.max(0, p.alpha).toFixed(2);
        p.el.style.transform =
          `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) ` +
          `rotate(${p.rot.toFixed(1)}deg) scale(${p.scale.toFixed(2)})`;
      } else if (p.el.parentNode) {
        p.el.remove();
      }
    }
    if (alive > 0 && frame < 140) {
      requestAnimationFrame(step);
    } else {
      particles.forEach((p) => {
        if (p.el.parentNode) p.el.remove();
      });
    }
  };
  requestAnimationFrame(step);
}

function startGiftScreen() {
  showScreen("gift");
  mountCat("gift-cat-slot", CONFIG.giftScreen.initialCatLine, CONFIG.giftScreen.initialMood);
  playPeekCurtains(700, true);

  const stage = document.querySelector(".gift-stage");
  const boxBtn = $("gift-box");
  const acceptBtn = $("gift-accept-btn");
  const flash = $("gift-flash");
  const ring = $("gift-ring-burst");
  const popHeart = $("gift-pop-heart");

  $("gift-closed-img").src = CONFIG.giftScreen.closedSrc;
  $("gift-open-img").src = CONFIG.giftScreen.openSrc;

  // Reset state cleanly on entry and sync timing CSS vars from CONFIG
  stage.style.setProperty("--shake-dur", `${CONFIG.giftScreen.shakeMs}ms`);
  stage.style.setProperty("--flash-dur", `${CONFIG.giftScreen.flashMs}ms`);
  stage.classList.remove("is-opening");
  boxBtn.classList.remove("is-shaking", "is-popping", "is-open", "is-fadeout");
  flash.classList.remove("is-flashing");
  ring.classList.remove("is-active");
  popHeart.classList.remove("is-popped", "is-fading");

  acceptBtn.textContent = CONFIG.giftScreen.buttonText;
  acceptBtn.disabled = false;
  boxBtn.disabled = false;

  let started = false;
  const openGift = () => {
    if (started) return;
    started = true;
    acceptBtn.disabled = true;
    boxBtn.disabled = true;

    const g = CONFIG.giftScreen;
    setCatSpeech(g.openingCatLine, g.openingMood, false);
    playSfx("ribbon");

    if (prefersReducedMotion()) {
      boxBtn.classList.add("is-open");
      popHeart.classList.add("is-popped");
      setTimeout(() => startAgeScreen(), 1000);
      return;
    }

    // 1. 0..0.6s: growing shake
    stage.classList.add("is-opening");
    boxBtn.classList.add("is-shaking");

    // 2. 0.6..0.9s: white-pink flash + pop scale
    setTimeout(() => {
      boxBtn.classList.remove("is-shaking");
      boxBtn.classList.add("is-popping");
      flash.classList.add("is-flashing");
    }, g.shakeMs);

    // 3. 0.75s: crossfade gift-closed -> gift-open + springy bounce
    setTimeout(() => {
      boxBtn.classList.add("is-open");
    }, g.swapAtMs);

    // 4. 0.9..2.2s: confetti eruption from box + sparkle ring + horn/pop SFX
    setTimeout(() => {
      boxBtn.classList.remove("is-popping");
      ring.classList.add("is-active");
      playSfx("partyHorn");
      playSfx("confettiPop");
      const burstCount = window.innerWidth < 768 ? 18 : g.confettiCount;
      launchGiftBoxBurst(boxBtn, g.confettiEmojis, burstCount);
      launchConfetti(g.confettiEmojis, window.innerWidth < 768 ? 28 : 56);
    }, g.burstAtMs);

    // 5. 1.6s: heart gift card / cat pops out of box, then gently fades
    setTimeout(() => {
      popHeart.classList.add("is-popped");
    }, g.popCardAtMs);

    setTimeout(() => {
      popHeart.classList.add("is-fading");
      boxBtn.classList.add("is-fadeout");
    }, Math.max(g.popCardAtMs + 600, g.advanceAtMs - 360));

    // 6. 2.6s: transition to Age Counter
    setTimeout(() => {
      startAgeScreen();
    }, g.advanceAtMs);
  };

  acceptBtn.onclick = openGift;
  boxBtn.onclick = openGift;
}

/* ---------- 4. AGE COUNTER ---------- */
function computeExactAge(dob, now) {
  const birth = new Date(dob.year, dob.month - 1, dob.day, 0, 0, 0);
  if (now < birth) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 };
  }

  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  if (now.getDate() < birth.getDate()) {
    months -= 1;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const targetMonthDays = new Date(
    birth.getFullYear() + years,
    birth.getMonth() + months + 1,
    0
  ).getDate();
  const anchor = new Date(
    birth.getFullYear() + years,
    birth.getMonth() + months,
    Math.min(birth.getDate(), targetMonthDays),
    0, 0, 0
  );
  const days = Math.max(0, Math.floor((now.getTime() - anchor.getTime()) / 86400000));
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const totalDays = Math.max(0, Math.floor((now.getTime() - birth.getTime()) / 86400000));
  return { years, months, days, hours, minutes, seconds, totalDays };
}

function startAgeScreen() {
  showScreen("age");
  $("age-heading").textContent = CONFIG.ageScreen.heading;
  $("age-continue-btn").textContent = CONFIG.ageScreen.buttonText;
  mountCat("age-cat-slot", "", CONFIG.ageScreen.mood || "laugh", false);

  const renderLiveAge = () => {
    const dob = state.unlockedDob || { day: 3, month: 12, year: 2009 };
    const age = computeExactAge(dob, new Date());

    $("age-years").textContent = age.years;
    $("age-months").textContent = age.months;
    $("age-days").textContent = age.days;
    $("age-hours").textContent = String(age.hours).padStart(2, "0");
    $("age-minutes").textContent = String(age.minutes).padStart(2, "0");
    $("age-seconds").textContent = String(age.seconds).padStart(2, "0");
    $("age-total-days").textContent = age.totalDays.toLocaleString();

    const angryDays = Math.max(0, age.totalDays - 1);
    setCatSpeech(
      fillTokens(CONFIG.ageScreen.catTemplate, {
        days: age.totalDays.toLocaleString(),
        angryDays: angryDays.toLocaleString()
      }),
      null,
      false
    );
  };

  if (prefersReducedMotion()) {
    renderLiveAge();
  } else {
    // Brief slot-machine roll-up with ageTick sounds settling into a ding
    let step = 0;
    const totalSteps = 6;
    const rollTimer = setInterval(() => {
      if (state.currentScreen !== "age") {
        clearInterval(rollTimer);
        return;
      }
      step += 1;
      if (step < totalSteps) {
        $("age-years").textContent = Math.floor(Math.random() * 25);
        $("age-months").textContent = Math.floor(Math.random() * 12);
        $("age-days").textContent = Math.floor(Math.random() * 29);
        $("age-hours").textContent = String(Math.floor(Math.random() * 24)).padStart(2, "0");
        $("age-minutes").textContent = String(Math.floor(Math.random() * 60)).padStart(2, "0");
        $("age-seconds").textContent = String(Math.floor(Math.random() * 60)).padStart(2, "0");
        playSfx("ageTick");
      } else {
        clearInterval(rollTimer);
        renderLiveAge();
        playSfx("ding");
      }
    }, 95);
  }

  state.ageTimer = setInterval(renderLiveAge, 1000);

  $("age-continue-btn").onclick = () => {
    playSfx("click");
    startEnvelopesScreen();
  };
}

/* ---------- 5. ENVELOPE PICKER ---------- */
function initEnvelopesScreen() {
  $("envelopes-heading").textContent = CONFIG.envelopeScreen.title;
  $("envelopes-finish-btn").textContent = CONFIG.envelopeScreen.finishButton;

  document.querySelectorAll(".envelope-sticker").forEach((el) => {
    const key = el.dataset.label;
    if (CONFIG.envelopeScreen.labels[key]) {
      el.textContent = CONFIG.envelopeScreen.labels[key];
    }
  });

  document.querySelectorAll(".envelope-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.dataset.card;
      playSfx("paper");
      btn.classList.add("is-opening");

      setTimeout(() => {
        btn.classList.remove("is-opening");
        state.openedCards.add(card);
        btn.classList.add("is-opened");
        openCardView(card);
      }, prefersReducedMotion() ? 40 : 380);
    });
  });

  $("envelopes-finish-btn").addEventListener("click", () => {
    playSfx("click");
    startMemoriesScreen();
  });
}

function startEnvelopesScreen() {
  showScreen("envelopes");
  mountCat("envelopes-cat-slot", CONFIG.envelopeScreen.catLine, CONFIG.envelopeScreen.mood || "matcha");
  $("envelopes-finish-btn").hidden = state.openedCards.size < 3;

  if (!state.envelopesEnteredOnce) {
    state.envelopesEnteredOnce = true;
    playPeekCurtains(450, true);
  }
}

function openCardView(card) {
  if (card === "letter") startLetterView();
  if (card === "coupons") startCouponsView();
  if (card === "music") startMusicView();
}

/* ---------- 5a. LETTER VIEW ---------- */
function initLetterView() {
  const skipTyping = () => {
    if (state.letterTypingDone) return;
    clearTimeout(state.letterTimer);
    state.letterTimer = null;
    state.letterTypingDone = true;
    $("letter-body").textContent = state.letterFullText;
    $("letter-skip-hint").hidden = true;
  };

  $("letter-paper").addEventListener("click", () => {
    const selected = window.getSelection?.()?.toString() || "";
    if (selected.length > 0 && state.letterTypingDone) return;
    skipTyping();
  });
  $("letter-paper").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      skipTyping();
    }
  });

  $("letter-back-btn").addEventListener("click", () => {
    playSfx("back");
    startEnvelopesScreen();
  });
}

function startLetterView() {
  showScreen("letter");
  $("letter-header").textContent = fillTokens(CONFIG.letter.headerTemplate);
  $("letter-skip-hint").textContent = CONFIG.letter.skipHint;
  $("letter-skip-hint").hidden = false;

  state.letterFullText = fillTokens(CONFIG.letter.bodyTemplate);
  state.letterTypedIndex = 0;
  state.letterTypingDone = false;

  const bodyEl = $("letter-body");
  if (prefersReducedMotion()) {
    state.letterTypingDone = true;
    bodyEl.textContent = state.letterFullText;
    $("letter-skip-hint").hidden = true;
    return;
  }

  bodyEl.textContent = "";
  const cursor = document.createElement("span");
  cursor.className = "letter-cursor";

  const typeStep = () => {
    if (state.letterTypedIndex >= state.letterFullText.length) {
      state.letterTypingDone = true;
      $("letter-skip-hint").hidden = true;
      cursor.remove();
      return;
    }
    const ch = state.letterFullText[state.letterTypedIndex++];
    bodyEl.textContent = state.letterFullText.slice(0, state.letterTypedIndex);
    bodyEl.appendChild(cursor);

    if (ch !== " " && ch !== "\n" && state.letterTypedIndex % 3 === 0) {
      playSfx("typewriter");
    }

    let delay = 22;
    if (ch === "\n") delay = 140;
    else if (".!?".includes(ch)) delay = 95;
    state.letterTimer = setTimeout(typeStep, delay);
  };

  typeStep();
}

/* ---------- 5b. MEMORY COUPONS VIEW (VANILLA PORT OF REACT BITS TEAR-TICKET) ---------- */
const TT_GRAVITY = 2400;
const TT_RETRACT = 0.17;
const ttClamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const ttRad = (deg) => (deg * Math.PI) / 180;
const ttWrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const ttFmt = (n) => n.toFixed(2);
const ttNoise = (seed) => {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

function buildTearTicketGeometry(W, H, S, R, holes, hole, notch, rough) {
  const main = W;
  const cross = H;
  const x = main - S;
  const hr = hole / 2;
  const n = Math.max(1, Math.round(holes));
  const span = cross - 2 * notch;
  const bridge = Math.max(2, (span - n * hole) / (n + 1));
  const random = ttNoise(n * 7919 + Math.round(cross));
  const pt = (u, v) => `${ttFmt(u)},${ttFmt(v)}`;
  const arc = (r, sweep, u, v) => `A${ttFmt(r)},${ttFmt(r)} 0 0 ${sweep} ${pt(u, v)}`;

  const bridges = [];
  for (let i = 0; i <= n; i += 1) {
    const y0 = notch + i * (bridge + hole);
    const y1 = y0 + bridge;
    const steps = Math.max(2, Math.round(bridge / 2.2));
    const pts = [];
    for (let k = 1; k < steps; k += 1) {
      pts.push([x + (random() - 0.5) * 2 * rough, y0 + (bridge * k) / steps]);
    }
    bridges.push({ y0, y1, mid: (y0 + y1) / 2, pts, x, y: (y0 + y1) / 2 });
  }

  let body = `M${pt(R, 0)}L${pt(x - notch, 0)}${arc(notch, 0, x, notch)}`;
  bridges.forEach((b, i) => {
    b.pts.forEach((p) => {
      body += `L${pt(p[0], p[1])}`;
    });
    body += `L${pt(x, b.y1)}`;
    if (i < n) body += arc(hr, 0, x, b.y1 + hole);
  });
  body += `${arc(notch, 0, x - notch, cross)}L${pt(R, cross)}${arc(R, 1, 0, cross - R)}L${pt(0, R)}${arc(R, 1, R, 0)}Z`;

  let stub = `M${pt(x + notch, 0)}L${pt(main - R, 0)}${arc(R, 1, main, R)}L${pt(main, cross - R)}${arc(R, 1, main - R, cross)}L${pt(x + notch, cross)}${arc(notch, 0, x, cross - notch)}`;
  for (let i = n; i >= 0; i -= 1) {
    const b = bridges[i];
    for (let k = b.pts.length - 1; k >= 0; k -= 1) stub += `L${pt(b.pts[k][0], b.pts[k][1])}`;
    stub += `L${pt(x, b.y0)}`;
    if (i > 0) stub += arc(hr, 0, x, b.y0 - hole);
  }
  stub += `${arc(notch, 0, x + notch, 0)}Z`;

  const ends = [
    { x, y: notch, v: notch },
    { x, y: cross - notch, v: cross - notch }
  ];
  const bodyOutline = `M${pt(x, cross - notch)}${arc(notch, 0, x - notch, cross)}L${pt(R, cross)}${arc(R, 1, 0, cross - R)}L${pt(0, R)}${arc(R, 1, R, 0)}L${pt(x - notch, 0)}${arc(notch, 0, x, notch)}`;
  const stubOutline = `M${pt(x, notch)}${arc(notch, 0, x + notch, 0)}L${pt(main - R, 0)}${arc(R, 1, main, R)}L${pt(main, cross - R)}${arc(R, 1, main - R, cross)}L${pt(x + notch, cross)}${arc(notch, 0, x, cross - notch)}`;

  return { cross, body, stub, bridges, ends, bodyOutline, stubOutline };
}

const couponFitUpdaters = [];

function createTearTicket(item, idx) {
  const width = 410;
  const height = 176;
  const stubSize = 94;
  const radius = 12;
  const holes = 10;
  const holeSize = 6;
  const notch = 4;
  const roughness = 0.7;
  const tearAngle = 30;
  const stretch = 30;
  const resistance = 0.45;
  const rotate = idx % 2 === 0 ? -1.4 : 1.4;
  const tiltMax = 8;
  const tiltReach = 240;
  const perspective = 1000;

  const geo = buildTearTicketGeometry(width, height, stubSize, radius, holes, holeSize, notch, roughness);

  const root = document.createElement("div");
  root.className = `tear-ticket theme-${item.theme || "pink"}`;
  root.style.setProperty("--tt-w", `${width}px`);
  root.style.setProperty("--tt-h", `${height}px`);
  root.style.setProperty("--tt-stub", `${stubSize}px`);
  root.style.height = `${height}px`;

  const stage = document.createElement("div");
  stage.className = "tear-ticket__stage";

  const plane = document.createElement("div");
  plane.className = "tear-ticket__plane";
  plane.style.transform = `perspective(${perspective}px) rotate(${rotate}deg)`;

  // Main body piece
  const bodyPiece = document.createElement("div");
  bodyPiece.className = "tear-ticket__piece";

  const bodyEdge = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  bodyEdge.setAttribute("class", "tear-ticket__edge");
  bodyEdge.setAttribute("viewBox", `0 0 ${width} ${height}`);
  bodyEdge.setAttribute("aria-hidden", "true");
  const bodyEdgePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  bodyEdgePath.setAttribute("d", geo.bodyOutline);
  bodyEdge.appendChild(bodyEdgePath);

  const bodyPaper = document.createElement("div");
  bodyPaper.className = "tear-ticket__paper";
  bodyPaper.style.clipPath = `path('${geo.body}')`;

  const contentWrap = document.createElement("div");
  contentWrap.className = "tear-ticket__content";

  // Vintage framed body inside TearTicket
  const frame = document.createElement("div");
  frame.className = "ticket-frame";

  const leftBand = document.createElement("div");
  leftBand.className = "ticket-left-band";
  if (item.leftSerial) {
    const serial = document.createElement("span");
    serial.className = "ticket-vertical-text";
    serial.textContent = item.leftSerial;
    leftBand.appendChild(serial);
  }

  const center = document.createElement("div");
  center.className = "ticket-center";

  if (item.hearts) {
    const hearts = document.createElement("div");
    hearts.className = "ticket-hearts";
    hearts.setAttribute("aria-hidden", "true");
    hearts.innerHTML = "<span>♡</span><span>♡</span><span>♡</span><span>♡</span>";
    center.appendChild(hearts);
  }

  const topLine = document.createElement("span");
  topLine.className = "ticket-top-line";
  topLine.textContent = item.topLine;

  const bigTitle = document.createElement("span");
  bigTitle.className = "ticket-big-title";
  bigTitle.textContent = item.bigTitle;

  const subLine = document.createElement("span");
  subLine.className = "ticket-sub-line";
  subLine.textContent = item.subLine;

  const footerLine = document.createElement("span");
  footerLine.className = "ticket-footer-line";
  footerLine.textContent = item.footerLine;

  center.append(topLine, bigTitle, subLine, footerLine);
  frame.append(leftBand, center);

  const stamp = document.createElement("span");
  stamp.className = "coupon-stamp";
  stamp.textContent = CONFIG.coupons.stampText;

  contentWrap.append(frame, stamp);
  bodyPaper.appendChild(contentWrap);
  bodyPiece.append(bodyEdge, bodyPaper);

  // Fibres SVG layer
  const fibresSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  fibresSvg.setAttribute("class", "tear-ticket__fibres");
  fibresSvg.setAttribute("aria-hidden", "true");
  const fibrePaths = [];
  geo.bridges.forEach(() => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    const near = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const far = document.createElementNS("http://www.w3.org/2000/svg", "path");
    g.append(near, far);
    fibresSvg.appendChild(g);
    fibrePaths.push(near, far);
  });

  // Tear-off stub piece
  const stubPiece = document.createElement("div");
  stubPiece.className = "tear-ticket__piece tear-ticket__piece--stub";
  stubPiece.setAttribute("role", "button");
  stubPiece.setAttribute("tabindex", "0");
  stubPiece.setAttribute("aria-label", `Tear off stub to redeem: ${item.topLine} ${item.bigTitle}`);

  const stubEdge = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  stubEdge.setAttribute("class", "tear-ticket__edge");
  stubEdge.setAttribute("viewBox", `0 0 ${width} ${height}`);
  stubEdge.setAttribute("aria-hidden", "true");
  const stubEdgePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  stubEdgePath.setAttribute("d", geo.stubOutline);
  stubEdge.appendChild(stubEdgePath);

  const stubPaper = document.createElement("div");
  stubPaper.className = "tear-ticket__paper tear-ticket__paper--stub";
  stubPaper.style.clipPath = `path('${geo.stub}')`;

  const stubWrap = document.createElement("div");
  stubWrap.className = "tear-ticket__stub";

  const stubBox = document.createElement("div");
  stubBox.className = "ticket-stub-box";

  const stubText = document.createElement("span");
  stubText.className = "ticket-vertical-text";
  stubText.textContent = item.stubText;

  const pullCue = document.createElement("span");
  pullCue.className = "ticket-pull-cue";
  pullCue.textContent = "PULL ✂";

  stubBox.append(stubText, pullCue);
  stubWrap.appendChild(stubBox);
  stubPaper.appendChild(stubWrap);
  stubPiece.append(stubEdge, stubPaper);

  const srStatus = document.createElement("span");
  srStatus.className = "tear-ticket__sr";
  srStatus.setAttribute("role", "status");

  plane.append(bodyPiece, fibresSvg, stubPiece);
  stage.appendChild(plane);
  root.append(stage, srStatus);

  // Responsive scaling fit
  let currentFit = 1;
  const updateFit = () => {
    const w = root.clientWidth;
    if (!w) return;
    currentFit = Math.min(1, w / width) || 1;
    root.style.setProperty("--tt-fit", String(currentFit));
    root.style.height = `${(height * currentFit).toFixed(2)}px`;
  };
  couponFitUpdaters.push(updateFit);
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(updateFit).observe(root);
  }

  // Physics + 3D tilt state
  const s = {
    raf: 0,
    last: 0,
    phase: "idle",
    used: state.redeemedCoupons.has(idx),
    id: null,
    downAt: 0,
    sign: 1,
    hinge: { x: 0, y: 0 },
    hingeV: 0,
    grab: { x: 0, y: 0 },
    start: { x: 0, y: 0 },
    point: { x: 0, y: 0 },
    a0: 0,
    theta: 0,
    thetaV: 0,
    sx: 0,
    sy: 0,
    vx: 0,
    vy: 0,
    spin: 0,
    pvx: 0,
    pvy: 0,
    pt: 0,
    fade: 1,
    age: 0,
    bx: 0,
    bv: 0,
    autoElapsed: 0,
    snapped: [],
    snapAt: [],
    span: [],
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    tiltVx: 0,
    tiltVy: 0
  };

  if (s.used) {
    root.setAttribute("data-used", "");
    root.setAttribute("data-shift", "x");
    root.setAttribute("data-instant", "");
    stubPiece.style.visibility = "hidden";
    stubPiece.setAttribute("tabindex", "-1");
    stubPiece.setAttribute("aria-hidden", "true");
    srStatus.textContent = "Used";
  }

  const paint = (now) => {
    stubPiece.style.transform =
      `translate(${s.sx.toFixed(2)}px, ${s.sy.toFixed(2)}px) ` +
      `rotate(${((s.theta * s.sign * 180) / Math.PI).toFixed(3)}deg)`;
    stubPiece.style.opacity = s.fade.toFixed(3);
    bodyPiece.style.transform = `translateX(${s.bx.toFixed(2)}px)`;
    plane.style.transform =
      `perspective(${perspective}px) rotate(${rotate}deg) ` +
      `rotateX(${s.tiltX.toFixed(2)}deg) rotateY(${s.tiltY.toFixed(2)}deg)`;

    const cos = Math.cos(s.theta * s.sign);
    const sin = Math.sin(s.theta * s.sign);
    const ly = 1.6;
    let busy = false;
    const reduce = prefersReducedMotion();

    geo.bridges.forEach((b, i) => {
      const dx = b.x - s.hinge.x;
      const dy = b.y - s.hinge.y;
      const tx = s.hinge.x + dx * cos - dy * sin + s.sx;
      const ty = s.hinge.y + dx * sin + dy * cos + s.sy;
      const ox = b.x + s.bx;
      const oy = b.y;
      const gx = tx - ox;
      const gy = ty - oy;
      const gap = Math.hypot(gx, gy);
      const near = fibrePaths[i * 2];
      const far = fibrePaths[i * 2 + 1];
      if (!near || !far) return;

      const live = s.phase !== "idle" && !reduce;
      if (!s.snapped[i]) {
        if (!live || gap < 0.35) {
          near.style.opacity = "0";
          far.style.opacity = "0";
          return;
        }
        const k = ttClamp(gap / stretch, 0, 1);
        const sag = gap * 0.18;
        const w = (1.7 - 1.15 * k).toFixed(2);
        const sx = gx / 2;
        const sy = sag + gy / 2;
        near.setAttribute("d", `M${ttFmt(ox)},${ttFmt(oy - ly)}Q${ttFmt(ox + sx)},${ttFmt(oy - ly + sy)} ${ttFmt(tx)},${ttFmt(ty - ly)}`);
        far.setAttribute("d", `M${ttFmt(ox)},${ttFmt(oy + ly)}Q${ttFmt(ox + gx - sx)},${ttFmt(oy + ly + gy - sy)} ${ttFmt(tx)},${ttFmt(ty + ly)}`);
        near.style.strokeWidth = w;
        far.style.strokeWidth = w;
        near.style.opacity = "1";
        far.style.opacity = "1";
        s.span[i] = gap;
        return;
      }

      const elapsed = (now - s.snapAt[i]) / 1000 / TT_RETRACT;
      if (!live || elapsed >= 1 || !s.snapAt[i]) {
        near.style.opacity = "0";
        far.style.opacity = "0";
        return;
      }
      busy = true;
      const left = (1 - elapsed) * (1 - elapsed);
      const len = (s.span[i] || stretch) * 0.5 * left;
      const ux = gap > 0.01 ? gx / gap : 1;
      const uy = gap > 0.01 ? gy / gap : 0;
      near.setAttribute("d", `M${ttFmt(ox)},${ttFmt(oy)}L${ttFmt(ox + ux * len)},${ttFmt(oy + uy * len)}`);
      far.setAttribute("d", `M${ttFmt(tx)},${ttFmt(ty)}L${ttFmt(tx - ux * len)},${ttFmt(ty - uy * len)}`);
      near.style.strokeWidth = "0.9";
      far.style.strokeWidth = "0.9";
      near.style.opacity = left.toFixed(2);
      far.style.opacity = left.toFixed(2);
    });
    return busy;
  };

  const finish = () => {
    if (s.used) return;
    s.used = true;
    state.redeemedCoupons.add(idx);
    stubPiece.style.visibility = "hidden";
    stubPiece.setAttribute("tabindex", "-1");
    stubPiece.setAttribute("aria-hidden", "true");
    root.setAttribute("data-used", "");
    root.setAttribute("data-shift", "x");
    srStatus.textContent = "Used";
    playSfx("stamp");
  };

  const snapBridgesForAngle = (now, slack = 0) => {
    const limit = ttRad(tearAngle);
    let left = 0;
    let snappedAny = false;
    geo.bridges.forEach((b, i) => {
      if (s.snapped[i]) return;
      const d = Math.abs(b.mid - s.hingeV);
      if (2 * d * Math.sin(s.theta / 2) + slack > stretch || s.theta >= limit) {
        s.snapped[i] = true;
        s.snapAt[i] = now;
        s.bv -= 560 / geo.bridges.length;
        snappedAny = true;
      } else {
        left += 1;
      }
    });
    if (snappedAny) playSfx("paper");
    return left;
  };

  const step = (now) => {
    const dt = ttClamp((now - s.last) / 1000, 0.001, 0.034);
    s.last = now;
    const limit = ttRad(tearAngle);

    if (s.phase === "held") {
      const count = geo.bridges.length;
      let intact = 0;
      for (let i = 0; i < count; i += 1) if (!s.snapped[i]) intact += 1;
      const hold = count ? intact / count : 0;
      const follow = 0.92 * (1 - ttClamp(resistance, 0, 0.95) * hold);
      const a = Math.atan2(s.point.y - s.hinge.y, s.point.x - s.hinge.x);
      const want = ttClamp(ttWrap(a - s.a0) * s.sign * follow, 0, limit + 0.1);
      s.theta += (want - s.theta) * (1 - Math.exp(-dt / 0.035));

      const away = ttClamp((s.point.x - s.start.x) * 0.05, -2, 4);
      const side = ttClamp((s.point.y - s.start.y) * 0.05, -3, 3);
      s.sx += (away - s.sx) * (1 - Math.exp(-dt / 0.05));
      s.sy += (side - s.sy) * (1 - Math.exp(-dt / 0.05));

      const left = snapBridgesForAngle(now, Math.hypot(s.sx, s.sy));
      if (left === 0) {
        s.phase = "free";
        s.bv -= 150;
      }
    } else if (s.phase === "autotear") {
      // Smooth animated tear when tapped/clicked or activated by keyboard
      s.autoElapsed += dt;
      const progress = ttClamp(s.autoElapsed / 0.34, 0, 1);
      s.theta = progress * (limit + 0.04);
      s.sx = progress * 6;
      s.sy = progress * 5 * s.sign;
      const left = snapBridgesForAngle(now, Math.hypot(s.sx, s.sy));
      if (left === 0 || progress >= 1) {
        s.bv -= 150;
        s.vx = 180;
        s.vy = -120;
        s.spin = 2.8 * s.sign;
        s.age = 0;
        s.phase = "drop";
      }
    } else if (s.phase === "free") {
      const cos = Math.cos(s.theta * s.sign);
      const sin = Math.sin(s.theta * s.sign);
      const gx = s.grab.x - s.hinge.x;
      const gy = s.grab.y - s.hinge.y;
      const wx = s.point.x - s.hinge.x - (gx * cos - gy * sin);
      const wy = s.point.y - s.hinge.y - (gx * sin + gy * cos);
      s.sx += (wx - s.sx) * (1 - Math.exp(-dt / 0.045));
      s.sy += (wy - s.sy) * (1 - Math.exp(-dt / 0.045));
      const hang = limit * 0.55 + ttClamp(s.pvx * 0.0009 * s.sign, -0.3, 0.3);
      s.theta += (hang - s.theta) * (1 - Math.exp(-dt / 0.12));
    } else if (s.phase === "drop") {
      s.age += dt;
      s.vy += TT_GRAVITY * dt;
      s.sx += s.vx * dt;
      s.sy += s.vy * dt;
      s.theta += s.spin * dt;
      if (s.age > 0.16) s.fade = ttClamp(1 - (s.age - 0.16) / 0.42, 0, 1);
      if (s.fade <= 0) {
        s.phase = "idle";
        finish();
      }
    } else if (s.phase === "return") {
      s.thetaV += (-300 * s.theta - 24 * s.thetaV) * dt;
      s.theta += s.thetaV * dt;
      s.sx += (0 - s.sx) * (1 - Math.exp(-dt / 0.07));
      s.sy += (0 - s.sy) * (1 - Math.exp(-dt / 0.07));
      if (Math.abs(s.theta) < 0.0008 && Math.abs(s.thetaV) < 0.01 && Math.hypot(s.sx, s.sy) < 0.05) {
        s.theta = 0;
        s.thetaV = 0;
        s.sx = 0;
        s.sy = 0;
        s.phase = "idle";
      }
    }

    // Main body spring recoil
    s.bv += (-520 * s.bx - 30 * s.bv) * dt;
    s.bx += s.bv * dt;

    // 3D tilt spring
    s.tiltVx += (220 * (s.targetTiltX - s.tiltX) - 24 * s.tiltVx) * dt;
    s.tiltVy += (220 * (s.targetTiltY - s.tiltY) - 24 * s.tiltVy) * dt;
    s.tiltX += s.tiltVx * dt;
    s.tiltY += s.tiltVy * dt;

    const busy = paint(now);
    const bodyMoving = Math.abs(s.bx) > 0.02 || Math.abs(s.bv) > 0.5;
    const tiltMoving =
      Math.abs(s.targetTiltX - s.tiltX) > 0.02 ||
      Math.abs(s.targetTiltY - s.tiltY) > 0.02 ||
      Math.abs(s.tiltVx) > 0.05 ||
      Math.abs(s.tiltVy) > 0.05;

    if (s.phase !== "idle" || bodyMoving || tiltMoving || busy) {
      s.raf = requestAnimationFrame(step);
    } else {
      s.bx = 0;
      s.bv = 0;
      paint(now);
      s.raf = 0;
    }
  };

  const run = () => {
    if (s.raf) return;
    s.last = performance.now();
    s.raf = requestAnimationFrame(step);
  };

  const localPos = (e) => {
    const r = stage.getBoundingClientRect();
    const k = r.width / width || 1;
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  };

  const tearNow = () => {
    if (s.used) return;
    cancelAnimationFrame(s.raf);
    s.raf = 0;
    s.phase = "idle";
    root.setAttribute("data-instant", "");
    finish();
  };

  const startAutoTear = () => {
    if (s.used || s.phase === "drop" || s.phase === "autotear") return;
    if (prefersReducedMotion()) {
      tearNow();
      return;
    }
    const end = geo.ends[0];
    s.sign = 1;
    s.hinge = { x: end.x, y: end.y };
    s.hingeV = end.v;
    stubPiece.style.transformOrigin = `${s.hinge.x}px ${s.hinge.y}px`;
    s.autoElapsed = 0;
    s.phase = "autotear";
    s.targetTiltX = 0;
    s.targetTiltY = 0;
    run();
  };

  stubPiece.addEventListener("pointerdown", (e) => {
    if (s.used || e.button !== 0 || s.id !== null || s.phase === "drop" || s.phase === "autotear") return;
    unlockAudio();
    try {
      stubPiece.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture failure
    }
    const p = localPos(e);
    s.id = e.pointerId;
    s.downAt = performance.now();
    s.start = p;
    s.point = p;
    s.pt = s.downAt;
    s.pvx = 0;
    s.pvy = 0;

    if (s.theta < 0.01) {
      const far = p.y < geo.cross / 2;
      const end = geo.ends[far ? 1 : 0];
      s.sign = far ? 1 : -1;
      s.hinge = { x: end.x, y: end.y };
      s.hingeV = end.v;
      stubPiece.style.transformOrigin = `${s.hinge.x}px ${s.hinge.y}px`;
    }

    const cos = Math.cos(-s.theta * s.sign);
    const sin = Math.sin(-s.theta * s.sign);
    const ux = p.x - s.sx - s.hinge.x;
    const uy = p.y - s.sy - s.hinge.y;
    s.grab = { x: s.hinge.x + ux * cos - uy * sin, y: s.hinge.y + ux * sin + uy * cos };
    s.a0 = Math.atan2(s.grab.y - s.hinge.y, s.grab.x - s.hinge.x) - (s.theta * s.sign) / 0.92;
    s.phase = "held";
    s.thetaV = 0;
    s.targetTiltX = 0;
    s.targetTiltY = 0;
    root.setAttribute("data-grabbing", "");
    run();
  });

  stubPiece.addEventListener("pointermove", (e) => {
    if (s.id !== e.pointerId) return;
    const p = localPos(e);
    const now = performance.now();
    const dt = Math.max(0.004, (now - s.pt) / 1000);
    s.pvx += ((p.x - s.point.x) / dt - s.pvx) * 0.35;
    s.pvy += ((p.y - s.point.y) / dt - s.pvy) * 0.35;
    s.pt = now;
    s.point = p;

    if (prefersReducedMotion() && Math.hypot(p.x - s.start.x, p.y - s.start.y) > 28) {
      s.id = null;
      root.removeAttribute("data-grabbing");
      tearNow();
    }
  });

  const onStubRelease = (e) => {
    if (s.id !== e.pointerId) return;
    s.id = null;
    try {
      if (stubPiece.hasPointerCapture(e.pointerId)) stubPiece.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore capture release error
    }
    root.removeAttribute("data-grabbing");

    const moved = Math.hypot(s.point.x - s.start.x, s.point.y - s.start.y);
    const elapsed = performance.now() - s.downAt;

    if (s.phase === "free") {
      const still = performance.now() - s.pt > 80;
      s.vx = still ? 0 : ttClamp(s.pvx, -1600, 1600);
      s.vy = still ? 0 : ttClamp(s.pvy, -1600, 1200);
      s.spin = ttClamp(s.vx * 0.004, -6, 6) + 1.2 * s.sign;
      s.age = 0;
      s.phase = "drop";
    } else if (s.phase === "held") {
      // Quick tap without dragging also triggers the animated tear-off!
      if (moved < 8 && elapsed < 260) {
        startAutoTear();
        return;
      }
      s.phase = "return";
    }
    run();
  };

  stubPiece.addEventListener("pointerup", onStubRelease);
  stubPiece.addEventListener("pointercancel", onStubRelease);
  stubPiece.addEventListener("lostpointercapture", onStubRelease);
  stubPiece.addEventListener("dragstart", (e) => e.preventDefault());
  stubPiece.addEventListener("keydown", (e) => {
    if (s.used || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault();
    if (!e.repeat) startAutoTear();
  });

  // Also allow quick tap on the main coupon body on touch devices
  bodyPiece.style.pointerEvents = "auto";
  let bodyTapStart = null;
  bodyPiece.addEventListener("pointerdown", (e) => {
    if (s.used || e.button !== 0) return;
    bodyTapStart = { x: e.clientX, y: e.clientY, t: performance.now() };
  });
  bodyPiece.addEventListener("pointerup", (e) => {
    if (!bodyTapStart || s.used) return;
    const moved = Math.hypot(e.clientX - bodyTapStart.x, e.clientY - bodyTapStart.y);
    const dt = performance.now() - bodyTapStart.t;
    bodyTapStart = null;
    if (moved < 10 && dt < 280) {
      unlockAudio();
      startAutoTear();
    }
  });

  // 3D pointer tilt on desktop while coupons screen is active
  window.addEventListener("pointermove", (e) => {
    if (prefersReducedMotion() || state.currentScreen !== "coupons" || e.pointerType === "touch" || s.id !== null) {
      return;
    }
    const r = root.getBoundingClientRect();
    if (!r.width) return;
    const nx = ttClamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2 + tiltReach), -1, 1);
    const ny = ttClamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2 + tiltReach), -1, 1);
    s.targetTiltY = nx * tiltMax;
    s.targetTiltX = -ny * tiltMax;
    run();
  });

  return root;
}

function initCouponsView() {
  $("coupons-heading").textContent = CONFIG.coupons.heading;
  $("coupons-hint").textContent = CONFIG.coupons.hint;

  const grid = $("coupons-grid");
  grid.innerHTML = "";
  couponFitUpdaters.length = 0;

  CONFIG.coupons.items.forEach((item, idx) => {
    grid.appendChild(createTearTicket(item, idx));
  });

  $("coupons-back-btn").addEventListener("click", () => {
    playSfx("back");
    startEnvelopesScreen();
  });
}

function startCouponsView() {
  showScreen("coupons");
  mountCat("coupons-cat-slot", CONFIG.envelopeScreen.couponCatLine, CONFIG.envelopeScreen.couponMood || "grumpy");
  requestAnimationFrame(() => couponFitUpdaters.forEach((fn) => fn()));
}

/* ---------- 5c. MUSIC PLAYER VIEW ---------- */
function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function initMusicPlayer() {
  $("music-heading").textContent = CONFIG.musicPlayer.heading;
  $("song-title").textContent = CONFIG.songTitle;
  $("song-artist").textContent = CONFIG.artist;
  const coverImg = $("song-cover-img");
  if (coverImg) coverImg.src = CONFIG.songCoverSrc;

  const audio = $("birthday-audio");
  const deck = document.querySelector(".ipod-deck");
  const playBtn = $("play-pause-btn");
  const progress = $("audio-progress");
  const volume = $("audio-volume");
  const curTime = $("time-current");
  const durTime = $("time-duration");
  const status = $("music-status");

  audio.src = CONFIG.songSrc;
  audio.volume = parseFloat(volume.value);
  playBtn.textContent = CONFIG.musicPlayer.playLabel;

  let isDragging = false;
  let audioMissing = false;

  const syncPlayUI = () => {
    const playing = !audio.paused && !audio.ended;
    deck.classList.toggle("is-playing", playing);
    playBtn.textContent = playing ? CONFIG.musicPlayer.pauseLabel : CONFIG.musicPlayer.playLabel;
  };

  audio.addEventListener("loadedmetadata", () => {
    audioMissing = false;
    status.textContent = "";
    durTime.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("error", () => {
    audioMissing = true;
    status.textContent = CONFIG.musicPlayer.missingAudioText;
    syncPlayUI();
  });

  audio.addEventListener("timeupdate", () => {
    if (isDragging || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    progress.value = ((audio.currentTime / audio.duration) * 100).toFixed(2);
    curTime.textContent = formatTime(audio.currentTime);
  });

  audio.addEventListener("play", syncPlayUI);
  audio.addEventListener("pause", syncPlayUI);
  audio.addEventListener("ended", syncPlayUI);

  playBtn.addEventListener("click", () => {
    playSfx("tapePlay");
    if (audioMissing) {
      status.textContent = CONFIG.musicPlayer.missingAudioText;
      return;
    }
    if (audio.paused) {
      audio.play().catch(() => {
        status.textContent = CONFIG.musicPlayer.missingAudioText;
      });
    } else {
      audio.pause();
    }
  });

  progress.addEventListener("input", () => {
    isDragging = true;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      const target = (parseFloat(progress.value) / 100) * audio.duration;
      curTime.textContent = formatTime(target);
    }
  });

  progress.addEventListener("change", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (parseFloat(progress.value) / 100) * audio.duration;
    }
    isDragging = false;
  });

  volume.addEventListener("input", () => {
    audio.volume = parseFloat(volume.value);
  });

  // Pause automatically when browser tab is hidden; resume memories song on return if active
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (!audio.paused) audio.pause();
      pauseMemoriesSong();
    } else if (state.currentScreen === "memories" && !state.sfxMuted) {
      playMemoriesSong();
    }
  });

  $("music-back-btn").addEventListener("click", () => {
    playSfx("back");
    startEnvelopesScreen();
  });
}

function startMusicView() {
  showScreen("music");
}

/* ---------- 6 & 7. MEMORIES SPHERE BRIDGE + CAKE & FIREWORKS FINALE ---------- */
function openPolaroidModal(photo) {
  const modal = $("polaroid-modal");
  const modalImg = $("modal-photo-img");
  const placeholder = $("modal-photo-placeholder");
  const imgSrc = photo.image || photo.src || "";
  const fallbackSrc = photo.fallback || imgSrc.replace(/\.webp$/i, ".jpg");
  const title = photo.title || "";
  const desc = photo.description || photo.caption || "";
  const label = title && desc ? `${title} — ${desc}` : title || desc;

  placeholder.hidden = true;
  modalImg.hidden = false;
  modalImg.onerror = () => {
    if (fallbackSrc && modalImg.getAttribute("src") !== fallbackSrc) {
      modalImg.src = fallbackSrc;
      return;
    }
    modalImg.hidden = true;
    placeholder.hidden = false;
    placeholder.textContent = `📷 Add ${imgSrc}`;
  };
  modalImg.src = imgSrc;
  modalImg.alt = label;

  $("modal-caption").textContent = label;
  modal.hidden = false;
  $("polaroid-modal-close").focus();
}

/* ---------- FULL-SCREEN FINAL FIREWORKS FINALE ---------- */
function launchFireworksFinale() {
  const overlay = $("fireworks-overlay");
  const canvas = $("fireworks-canvas");
  const message = $("fireworks-message");
  if (!overlay || !canvas) return;

  message.textContent = `${fillTokens(CONFIG.finaleScreen.titleTemplate)} ✨`;
  message.classList.remove("is-visible");
  overlay.hidden = false;

  if (prefersReducedMotion()) {
    message.classList.add("is-visible");
    setTimeout(() => {
      message.classList.remove("is-visible");
      overlay.hidden = true;
    }, 3200);
    return;
  }

  const isMobileScreen = window.innerWidth < 768;
  const ctx = canvas.getContext("2d");
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();

  const rockets = [];
  const particles = [];
  const calmSparkles = [];
  let running = true;

  const palettes = [
    ["#ff5fa2", "#ff99c8", "#ffd6e8", "#ff2e83"],
    ["#ffd166", "#ffe999", "#ffb703", "#fff1b8"],
    ["#ffffff", "#fff5fa", "#ffe3f1", "#fffbe6"]
  ];

  const spawnBurst = (tx, ty, colors) => {
    playSfx("fireworkBoom");
    setTimeout(() => playSfx("fireworkCrackle"), 180);
    const count = window.innerWidth < 768 ? 28 : 64;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = 2.2 + Math.random() * 4.8;
      particles.push({
        x: tx,
        y: ty,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.01,
        size: isMobileScreen ? 2 + Math.random() * 2 : 2.2 + Math.random() * 2.5,
        color: colors[i % colors.length]
      });
    }
  };

  const launchRocket = (xFrac, yFrac, colors) => {
    const startX = window.innerWidth * xFrac;
    const targetY = window.innerHeight * yFrac;
    playSfx("fireworkLaunch");
    rockets.push({
      x: startX,
      y: window.innerHeight + 10,
      targetY,
      vy: -11.5 - Math.random() * 2,
      colors
    });
  };

  const startCalmSparkles = () => {
    const sparkColors = ["#ffd6e8", "#ffd166", "#ffffff"];
    const sparkleTotal = window.innerWidth < 768 ? 20 : 42;
    for (let i = 0; i < sparkleTotal; i++) {
      calmSparkles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.2 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        color: sparkColors[i % sparkColors.length],
        life: 1
      });
    }
  };

  setTimeout(() => launchRocket(0.32, 0.28, palettes[0]), 120);
  setTimeout(() => message.classList.add("is-visible"), 1150);
  setTimeout(() => launchRocket(0.68, 0.24, palettes[1]), 1450);
  setTimeout(() => launchRocket(0.5, 0.2, palettes[2]), 2750);
  setTimeout(() => startCalmSparkles(), 3600);
  setTimeout(() => {
    message.classList.remove("is-visible");
  }, 5600);
  setTimeout(() => {
    running = false;
    overlay.hidden = true;
    window.removeEventListener("resize", resize);
    window.removeEventListener("orientationchange", resize);
  }, 6600);

  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", resize);

  const tick = () => {
    if (!running) return;
    if (document.hidden) {
      requestAnimationFrame(tick);
      return;
    }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y += r.vy;
      ctx.beginPath();
      ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = r.colors[0];
      ctx.fill();
      if (r.y <= r.targetY) {
        spawnBurst(r.x, r.y, r.colors);
        rockets.splice(i, 1);
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.vx *= 0.985;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }

    for (let i = calmSparkles.length - 1; i >= 0; i--) {
      const s = calmSparkles[i];
      s.phase += 0.08;
      s.life -= 0.005;
      if (s.life <= 0) {
        calmSparkles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, Math.sin(s.phase) * 0.75 * s.life);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

// Exact wick tip positions (%) on /assets/cake.png
const CANDLE_POSITIONS = [
  { x: 26.0, y: 29.3 },
  { x: 30.3, y: 24.7 },
  { x: 35.1, y: 28.0 },
  { x: 43.4, y: 30.4 },
  { x: 51.2, y: 19.3 },
  { x: 53.2, y: 26.8 },
  { x: 60.6, y: 28.5 },
  { x: 64.9, y: 28.8 },
  { x: 72.9, y: 25.8 },
  { x: 76.3, y: 28.3 }
];

function buildCakeFlames() {
  const layer = $("cake-flames");
  if (!layer) return;
  layer.innerHTML = "";

  CANDLE_POSITIONS.forEach((pos, idx) => {
    const item = document.createElement("span");
    item.className = "cake-flame-item";
    item.style.left = `${pos.x}%`;
    item.style.top = `${pos.y}%`;

    const flame = document.createElement("span");
    flame.className = "teardrop-flame";
    flame.style.setProperty("--f-dur", `${(0.58 + (idx % 4) * 0.11).toFixed(2)}s`);
    flame.style.setProperty("--f-delay", `${-(idx * 0.13).toFixed(2)}s`);
    flame.innerHTML =
      `<svg viewBox="0 0 24 36" aria-hidden="true">` +
      `<path d="M12 2 C17 11 21 18 21 24.5 A9 9 0 1 1 3 24.5 C3 18 7 11 12 2 Z" fill="#ff9e2c"/>` +
      `<path d="M12 10 C15 16 17.5 20.5 17.5 25 A5.5 5.5 0 1 1 6.5 25 C6.5 20.5 9 16 12 10 Z" fill="#ffe169"/>` +
      `<ellipse cx="12" cy="26" rx="2.6" ry="4" fill="#fffbe6"/>` +
      `</svg>`;

    item.appendChild(flame);
    layer.appendChild(item);
  });
}

function spawnSmokeWisp(flameItem) {
  const wisp = document.createElement("span");
  wisp.className = "smoke-wisp";
  wisp.style.setProperty("--wisp-dx", `${((Math.random() - 0.5) * 24).toFixed(1)}px`);
  flameItem.appendChild(wisp);
  setTimeout(() => wisp.remove(), 1550);
}

function spawnCakeBurst() {
  const burst = $("cake-burst");
  if (!burst || prefersReducedMotion()) return;
  burst.innerHTML = "";

  const symbols = ["✨", "💗", "★", "✦", "🎀", "•"];
  const colors = ["#ff7db2", "#c88ae6", "#fff4e6", "#ffd166"];

  for (let i = 0; i < 26; i++) {
    const dot = document.createElement("span");
    dot.className = "cake-burst-dot";
    dot.textContent = symbols[i % symbols.length];
    dot.style.setProperty("--sx", `${(22 + Math.random() * 56).toFixed(1)}%`);
    dot.style.setProperty("--sy", `${(18 + Math.random() * 20).toFixed(1)}%`);
    dot.style.setProperty("--bx", `${((Math.random() - 0.5) * 180).toFixed(0)}px`);
    dot.style.setProperty("--by", `${(-45 - Math.random() * 115).toFixed(0)}px`);
    dot.style.setProperty("--brot", `${((Math.random() - 0.5) * 320).toFixed(0)}deg`);
    dot.style.setProperty("--b-size", `${(0.75 + Math.random() * 0.55).toFixed(2)}rem`);
    dot.style.setProperty("--b-color", colors[i % colors.length]);
    dot.style.setProperty("--b-dur", `${(1.5 + Math.random() * 0.6).toFixed(2)}s`);
    dot.style.setProperty("--b-delay", `${(Math.random() * 0.25).toFixed(2)}s`);
    burst.appendChild(dot);
    setTimeout(() => dot.remove(), 2400);
  }
}

function triggerBlowCandles() {
  if (state.isBlowing || state.candleBlown) return;
  state.isBlowing = true;

  unlockAudio();
  playSfx("blow");
  try {
    if (navigator.vibrate) navigator.vibrate(50);
  } catch {
    // Ignore vibration errors on unsupported browsers
  }

  const cakeBtn = $("cake-btn");
  const flameItems = [...document.querySelectorAll("#cake-flames .cake-flame-item")];
  const dimOverlay = $("memories-dim-overlay");

  if (prefersReducedMotion()) {
    flameItems.forEach((el) => el.classList.add("is-out"));
    cakeBtn.classList.add("is-blown");
    state.candleBlown = true;
    state.isBlowing = false;
    if (!state.hasCelebratedFireworks) {
      state.hasCelebratedFireworks = true;
      launchFireworksFinale();
    }
    return;
  }

  flameItems.forEach((el) => el.classList.add("is-windy"));

  setTimeout(() => {
    if (dimOverlay) dimOverlay.classList.add("is-dimmed");

    flameItems.forEach((el, idx) => {
      setTimeout(() => {
        el.classList.remove("is-windy");
        el.classList.add("is-out");
        spawnSmokeWisp(el);
      }, idx * 65);
    });

    const totalExtinguishMs = flameItems.length * 65;
    setTimeout(() => {
      cakeBtn.classList.add("is-blown");
      playSfx("confettiPop");
      spawnCakeBurst();
      if (dimOverlay) dimOverlay.classList.remove("is-dimmed");

      state.candleBlown = true;
      state.isBlowing = false;

      if (!state.hasCelebratedFireworks) {
        state.hasCelebratedFireworks = true;
        setTimeout(() => launchFireworksFinale(), 650);
      }
    }, totalExtinguishMs + 150);
  }, 600);
}

async function initMicBlowListener() {
  if (state.micCleanup || !navigator.mediaDevices || !navigator.permissions || !navigator.permissions.query) {
    return;
  }
  try {
    const perm = await navigator.permissions.query({ name: "microphone" });
    if (perm.state !== "granted") return;

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) {
      stream.getTracks().forEach((tr) => tr.stop());
      return;
    }

    const ctx = new Ctx();
    const src = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);
    let rafId = 0;
    let highFrames = 0;

    const sampleMic = () => {
      if (state.currentScreen !== "finale") return;
      if (!state.candleBlown && !state.isBlowing) {
        analyser.getByteTimeDomainData(data);
        let sumSq = 0;
        for (let i = 0; i < data.length; i++) {
          const v = (data[i] - 128) / 128;
          sumSq += v * v;
        }
        const rms = Math.sqrt(sumSq / data.length);
        if (rms > 0.14) {
          highFrames += 1;
          if (highFrames >= 4) triggerBlowCandles();
        } else {
          highFrames = 0;
        }
      }
      rafId = requestAnimationFrame(sampleMic);
    };
    rafId = requestAnimationFrame(sampleMic);

    state.micCleanup = () => {
      cancelAnimationFrame(rafId);
      stream.getTracks().forEach((tr) => tr.stop());
      ctx.close().catch(() => {});
    };
  } catch {
    // Mic access unavailable or declined — tap-to-blow remains active
  }
}

function initFinaleScreen() {
  $("memories-heading").textContent = fillTokens(CONFIG.finaleScreen.titleTemplate);
  $("memories-subtitle").textContent = fillTokens(CONFIG.finaleScreen.subtitleTemplate);
  $("cake-photo").src = CONFIG.finaleScreen.cakeSrc;
  $("finale-back-memories-btn").textContent = CONFIG.finaleScreen.backToMemoriesButton;
  $("finale-back-cards-btn").textContent = CONFIG.finaleScreen.backButton;
  buildCakeFlames();

  $("cake-btn").addEventListener("click", triggerBlowCandles);

  $("finale-back-memories-btn").addEventListener("click", () => {
    playSfx("back");
    startMemoriesScreen();
  });

  $("finale-back-cards-btn").addEventListener("click", () => {
    playSfx("back");
    startEnvelopesScreen();
  });

  // Ensure memories song starts on any interaction on the memories sphere if autoplay was gated
  const resumeMemoriesAudio = () => {
    if (state.currentScreen === "memories" && !state.sfxMuted) {
      const memAudio = $("memories-audio");
      if (memAudio && memAudio.paused) playMemoriesSong();
    }
  };
  document.addEventListener("pointerdown", resumeMemoriesAudio, { passive: true });
  document.addEventListener("keydown", resumeMemoriesAudio, { passive: true });

  const closeModal = () => {
    playSfx("click");
    $("polaroid-modal").hidden = true;
  };
  $("polaroid-modal-close").addEventListener("click", closeModal);
  $("polaroid-modal").addEventListener("click", (e) => {
    if (e.target === $("polaroid-modal")) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("polaroid-modal").hidden) closeModal();
      if (!$("easter-modal").hidden) $("easter-modal").hidden = true;
    }
  });
}

function startMemoriesScreen() {
  showScreen("memories");
  playMemoriesSong();
  if (!prefersReducedMotion()) {
    setTimeout(() => {
      if (state.currentScreen === "memories") playSfx("shutter");
    }, 240);
  }
}

function startFinaleScreen() {
  showScreen("finale");
  initMicBlowListener();
}

export function initBirthdayApp({ onScreenChange } = {}) {
  state.onScreenChange = onScreenChange || null;
  const appEl = $("app");
  if (appEl && appEl.dataset.birthdayBooted === "1") {
    return window.__birthdayApi;
  }
  if (appEl) {
    appEl.dataset.birthdayBooted = "1";
  }

  initMuteButton();
  preloadImages();
  initCatEasterEgg();
  initLockScreen();
  initEnvelopesScreen();
  initLetterView();
  initCouponsView();
  initMusicPlayer();
  initFinaleScreen();

  const onViewportChange = () => {
    clampDodgeIntoViewport();
    if (state.currentScreen === "coupons") {
      couponFitUpdaters.forEach((fn) => fn());
    }
  };
  window.addEventListener("resize", onViewportChange);
  window.addEventListener("orientationchange", () => setTimeout(onViewportChange, 120));

  const api = {
    submitLock() {
      return handleLockSubmit();
    },
    nudgeLockHold,
    openPhoto(item) {
      unlockAudio();
      playSfx("shutter");
      openPolaroidModal(item);
    },
    goToFinale() {
      unlockAudio();
      playSfx("success");
      startFinaleScreen();
    },
    goToEnvelopes() {
      unlockAudio();
      playSfx("back");
      startEnvelopesScreen();
    },
    playSfx
  };
  window.__birthdayApi = api;
  return api;
}
