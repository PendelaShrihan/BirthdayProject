import { useEffect, useRef, useState } from "react";
import HoldButton from "./components/HoldButton";
import MemoriesScreen from "./components/MemoriesScreen";
import { initBirthdayApp } from "./legacy/birthdayEngine";

const asset = (p) => `${import.meta.env.BASE_URL}assets/${p}`;

export default function App() {
  const [screen, setScreen] = useState("lock");
  const apiRef = useRef(null);

  useEffect(() => {
    apiRef.current = initBirthdayApp({
      onScreenChange: (nextScreen) => setScreen(nextScreen)
    });
  }, []);

  return (
    <>
      {/* Pixel Preloader */}
      <div id="preloader" className="preloader" role="status" aria-live="polite">
        <div className="preloader-box">
          <div className="preloader-icons" aria-hidden="true">🎀 🐾 💗</div>
          <p id="preloader-text" className="pixel-text preloader-label">loading...</p>
          <div className="preloader-bar" aria-hidden="true">
            <div id="preloader-fill" className="preloader-fill"></div>
          </div>
        </div>
      </div>

      {/* Mute / Unmute SFX Toggle */}
      <button
        id="mute-btn"
        type="button"
        className="mute-btn"
        aria-label="Mute sound effects"
        aria-pressed="false"
        title="Toggle sound effects"
      >🔊</button>

      {/* Entrance Peek Curtains */}
      <div id="entrance-curtains" className="entrance-curtains" aria-hidden="true">
        <div className="entrance-panel entrance-left">
          <img src={asset("curtain.png")} alt="" className="entrance-curtain-img" />
        </div>
        <div className="entrance-panel entrance-right">
          <img src={asset("curtain.png")} alt="" className="entrance-curtain-img" />
        </div>
        <div id="curtain-sparkles" className="curtain-sparkles"></div>
      </div>

      {/* Scalloped Lace & Heart Border */}
      <div className="top-lace-border" aria-hidden="true"></div>

      {/* Emoji Confetti Overlay */}
      <div id="confetti-layer" className="confetti-layer" aria-hidden="true"></div>

      {/* Full-Screen Final Fireworks Overlay */}
      <div id="fireworks-overlay" className="fireworks-overlay" aria-hidden="true" hidden>
        <canvas id="fireworks-canvas" className="fireworks-canvas"></canvas>
        <p id="fireworks-message" className="fireworks-message">Happy Birthday! 🎀✨</p>
      </div>

      {/* Floating Ambient Decorations & Aesthetic Shimmers */}
      <div
        id="ambient-deco"
        className={`ambient-deco${screen === "memories" ? " is-subtle" : ""}`}
        aria-hidden="true"
      >
        <span className="deco-float deco-1">🌷</span>
        <span className="deco-float deco-2">🎀</span>
        <span className="deco-float deco-3">🐾</span>
        <span className="deco-float deco-4">🌷</span>
        <span className="shimmer-star s1">✦</span>
        <span className="shimmer-star s2">✧</span>
        <span className="shimmer-star s3">✦</span>
        <span className="shimmer-star s4">✧</span>
        <span className="shimmer-star s5">✦</span>
        <span className="shimmer-star s6">✧</span>
        <span className="shimmer-mote m1"></span>
        <span className="shimmer-mote m2"></span>
        <span className="shimmer-mote m3"></span>
        <span className="shimmer-mote m4"></span>
      </div>

      {/* Shared Cat Companion (mounted dynamically per screen) */}
      <div id="cat-companion" className="cat-companion" hidden>
        <div id="cat-bubble" className="cat-bubble" role="status" aria-live="polite">
          <p id="cat-bubble-text" className="cat-bubble-text"></p>
        </div>
        <button
          id="cat-tap-btn"
          type="button"
          className="cat-tap-btn"
          aria-label="Birthday kitten wearing a pink party hat holding a cake and tulips"
        >
          <img
            id="cat-img"
            src={asset("cat.png")}
            alt="Cute orange kitten wearing a pink party hat, holding a birthday cake and a bouquet of pink tulips"
            className="cat-img"
          />
        </button>
      </div>

      {/* Main Single-Page Application Stage */}
      <main id="app" className={`app-stage${screen === "memories" ? " is-memories-mode" : ""}`}>
        {/* 1. LOCK SCREEN */}
        <section id="screen-lock" className="screen is-active" aria-labelledby="lock-heading">
          <div className="card-shell lock-card">
            <div className="washi-tape tape-top-left" aria-hidden="true"></div>
            <div className="washi-tape tape-top-right" aria-hidden="true"></div>
            <div id="lock-cat-slot" className="cat-slot"></div>
            <h1 id="lock-heading" className="pixel-heading lock-heading"></h1>
            <form id="lock-form" className="lock-form" noValidate>
              <label htmlFor="dob-input" className="sr-only">Enter birthday date</label>
              <input
                id="dob-input"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                className="pixel-input"
                placeholder="DD-MM-YYYY"
                aria-describedby="cat-bubble-text"
              />
              <HoldButton
                doneLabel="UNLOCKED! ✨"
                backgroundColor="#fff0f6"
                fillColor="#e25188"
                textColor="#be3168"
                fillTextColor="#ffffff"
                size="lg"
                radius={14}
                fillDirection="right"
                holdTime={1350}
                releaseTime={220}
                pressScale={0.97}
                wave
                waveAmplitude={6}
                glow
                resetAfter={900}
                className="lock-hold-btn"
                onTap={() => apiRef.current?.nudgeLockHold()}
                onHold={() => apiRef.current?.submitLock()}
              >
                HOLD TO UNLOCK 🎀
              </HoldButton>
            </form>
          </div>
        </section>

        {/* 2. QUESTION SCREENS */}
        <section id="screen-questions" className="screen" aria-labelledby="question-heading" hidden>
          <div className="question-stage">
            <h1 id="question-heading" className="pixel-heading question-heading"></h1>
            <div id="question-cat-slot" className="cat-slot"></div>
            <div id="question-arena" className="question-arena">
              <button id="q-good-btn" type="button" className="pixel-btn bubble-btn">YES!</button>
              <button id="q-dodge-btn" type="button" className="pixel-btn bubble-btn">NO</button>
            </div>
          </div>
        </section>

        {/* 3. GIFT SCREEN */}
        <section id="screen-gift" className="screen" aria-label="Birthday Gift" hidden>
          <div className="paper-card gift-card">
            <div className="washi-tape tape-top-center" aria-hidden="true"></div>
            <div id="gift-cat-slot" className="cat-slot"></div>

            <div className="gift-stage">
              <div className="gift-bg-glow" aria-hidden="true"></div>
              <div id="gift-flash" className="gift-flash" aria-hidden="true"></div>
              <div id="gift-ring-burst" className="gift-ring-burst" aria-hidden="true">
                <span className="ring-star rs1">✨</span>
                <span className="ring-star rs2">✦</span>
                <span className="ring-star rs3">✨</span>
                <span className="ring-star rs4">✦</span>
                <span className="ring-star rs5">✨</span>
                <span className="ring-star rs6">✦</span>
                <span className="ring-star rs7">✨</span>
                <span className="ring-star rs8">✦</span>
              </div>

              <div className="gift-twinkles" aria-hidden="true">
                <span className="gift-twinkle gt1">✨</span>
                <span className="gift-twinkle gt2">✦</span>
                <span className="gift-twinkle gt3">✨</span>
                <span className="gift-twinkle gt4">✦</span>
                <span className="gift-twinkle gt5">✨</span>
              </div>

              <div id="gift-pop-heart" className="gift-pop-heart" aria-hidden="true">
                <span className="gift-pop-badge">💗</span>
                <img id="gift-pop-cat" src={asset("cats/cat-smile.png")} alt="" className="gift-pop-cat" loading="lazy" decoding="async" />
              </div>

              <button
                id="gift-box"
                type="button"
                className="gift-box-btn"
                aria-label="Open your gift"
              >
                <span className="gift-ground-shadow" aria-hidden="true"></span>
                <span id="gift-imgs-stack" className="gift-imgs-stack">
                  <img
                    id="gift-closed-img"
                    src={asset("gift-closed.png")}
                    alt="Closed cream floral gift box tied with a pink ribbon bow"
                    className="gift-img gift-img-closed"
                    loading="lazy"
                    decoding="async"
                  />
                  <img
                    id="gift-open-img"
                    src={asset("gift-open.png")}
                    alt="Opened cream floral gift box with the pink-bow lid resting beside it"
                    className="gift-img gift-img-open"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </button>
            </div>

            <button id="gift-accept-btn" type="button" className="pixel-btn">
              ACCEPT YOUR GIFT
            </button>
          </div>
        </section>

        {/* 4. AGE COUNTER */}
        <section id="screen-age" className="screen" aria-labelledby="age-heading" hidden>
          <div className="paper-card age-card">
            <div className="washi-tape tape-top-left" aria-hidden="true"></div>
            <div className="washi-tape tape-top-right" aria-hidden="true"></div>
            <div id="age-cat-slot" className="cat-slot"></div>

            <div className="age-panel">
              <h1 id="age-heading" className="pixel-heading age-heading">AGE UNLOCKED</h1>
              <div className="age-grid" role="timer" aria-live="off">
                <div className="age-unit">
                  <span id="age-years" className="age-num">0</span>
                  <span className="age-label">YEARS</span>
                </div>
                <div className="age-unit">
                  <span id="age-months" className="age-num">0</span>
                  <span className="age-label">MONTHS</span>
                </div>
                <div className="age-unit">
                  <span id="age-days" className="age-num">0</span>
                  <span className="age-label">DAYS</span>
                </div>
                <div className="age-unit">
                  <span id="age-hours" className="age-num">00</span>
                  <span className="age-label">HRS</span>
                </div>
                <div className="age-unit">
                  <span id="age-minutes" className="age-num">00</span>
                  <span className="age-label">MIN</span>
                </div>
                <div className="age-unit">
                  <span id="age-seconds" className="age-num">00</span>
                  <span className="age-label">SEC</span>
                </div>
              </div>
              <p className="age-total">
                Total days alive: <strong id="age-total-days">0</strong>
              </p>
            </div>

            <button id="age-continue-btn" type="button" className="pixel-btn">
              CONTINUE
            </button>
          </div>
        </section>

        {/* 5. ENVELOPE PICKER */}
        <section id="screen-envelopes" className="screen" aria-labelledby="envelopes-heading" hidden>
          <div className="paper-card envelopes-card">
            <h1 id="envelopes-heading" className="pixel-banner">CLICK ANY CARD FOR YOU!</h1>
            <div id="envelopes-cat-slot" className="cat-slot"></div>

            <div className="envelopes-grid">
              <button type="button" className="envelope-btn" data-card="letter" aria-label="Open envelope: my letter for you">
                <span className="envelope-wrap">
                  <span className="envelope-flap"></span>
                  <span className="envelope-pocket"></span>
                  <span className="wax-seal" aria-hidden="true">♥</span>
                  <span className="envelope-sticker" data-label="letter">my letter for you</span>
                  <span className="opened-heart" aria-hidden="true">💗</span>
                </span>
              </button>

              <button type="button" className="envelope-btn" data-card="coupons" aria-label="Open envelope: memory coupons">
                <span className="envelope-wrap">
                  <span className="envelope-flap"></span>
                  <span className="envelope-pocket"></span>
                  <span className="wax-seal" aria-hidden="true">♥</span>
                  <span className="envelope-sticker" data-label="coupons">memory coupons</span>
                  <span className="opened-heart" aria-hidden="true">💗</span>
                </span>
              </button>

              <button type="button" className="envelope-btn" data-card="music" aria-label="Open envelope: a song for you">
                <span className="envelope-wrap">
                  <span className="envelope-flap"></span>
                  <span className="envelope-pocket"></span>
                  <span className="wax-seal" aria-hidden="true">♥</span>
                  <span className="envelope-sticker" data-label="music">a song for you</span>
                  <span className="opened-heart" aria-hidden="true">💗</span>
                </span>
              </button>
            </div>

            <div className="envelopes-footer">
              <button id="envelopes-finish-btn" type="button" className="pixel-btn" hidden>
                FINISH ✨
              </button>
            </div>
          </div>
        </section>

        {/* 5a. LETTER VIEW */}
        <section id="screen-letter" className="screen" aria-labelledby="letter-header" hidden>
          <div className="paper-card subcard-shell">
            <div className="subcard-topbar">
              <button id="letter-back-btn" type="button" className="pixel-btn pixel-btn-sm">
                ← BACK
              </button>
              <span id="letter-skip-hint" className="skip-hint">tap letter to skip</span>
            </div>

            <article id="letter-paper" className="letter-paper" tabIndex={0} aria-label="Birthday letter, tap to show full text">
              <div className="washi-tape tape-top-left" aria-hidden="true"></div>
              <div className="washi-tape tape-top-right" aria-hidden="true"></div>
              <div className="wax-seal letter-seal" aria-hidden="true">♥</div>
              <div className="letter-doodles" aria-hidden="true">🌷 🎀</div>
              <img id="letter-cat-sticker" src={asset("cats/cat-shy.png")} alt="" className="card-cat-sticker letter-cat-sticker" aria-hidden="true" loading="lazy" decoding="async" />

              <h2 id="letter-header" className="letter-header"></h2>
              <div id="letter-body" className="letter-body"></div>
            </article>
          </div>
        </section>

        {/* 5b. MEMORY COUPONS VIEW */}
        <section id="screen-coupons" className="screen" aria-labelledby="coupons-heading" hidden>
          <div className="paper-card subcard-shell">
            <div className="subcard-topbar">
              <button id="coupons-back-btn" type="button" className="pixel-btn pixel-btn-sm">
                ← BACK
              </button>
              <h1 id="coupons-heading" className="pixel-heading subcard-title">MEMORY COUPONS</h1>
            </div>

            <div id="coupons-cat-slot" className="cat-slot"></div>
            <p id="coupons-hint" className="coupons-hint">Tap a coupon to redeem it!</p>

            <div id="coupons-grid" className="coupons-grid"></div>
          </div>
        </section>

        {/* 5c. MUSIC PLAYER VIEW */}
        <section id="screen-music" className="screen" aria-labelledby="music-heading" hidden>
          <div className="paper-card subcard-shell">
            <div className="subcard-topbar">
              <button id="music-back-btn" type="button" className="pixel-btn pixel-btn-sm">
                ← BACK
              </button>
              <h1 id="music-heading" className="pixel-heading subcard-title">A SONG FOR YOU</h1>
            </div>

            <div className="ipod-deck">
              <div className="washi-tape tape-top-center" aria-hidden="true"></div>
              <img id="music-cat-sticker" src={asset("cats/cat-coffee.png")} alt="" className="card-cat-sticker music-cat-sticker" aria-hidden="true" loading="lazy" decoding="async" />
              <div id="music-notes" className="music-notes" aria-hidden="true">
                <span className="note n1">♪</span>
                <span className="note n2">♫</span>
                <span className="note n3">🎵</span>
                <span className="note n4">♪</span>
              </div>

              <div className="vinyl-stage">
                <div className="vinyl-cover-frame">
                  <picture>
                    <source srcSet={asset("song-cover.webp")} type="image/webp" />
                    <img
                      id="song-cover-img"
                      src={asset("song-cover.jpg")}
                      alt="Childhood photo of Sammu and Shrihan with a stuffed deer"
                      className="vinyl-cover-img"
                      crossOrigin="anonymous"
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </div>
                <div id="vinyl-disc" className="vinyl-disc">
                  <div className="vinyl-grooves"></div>
                  <div className="vinyl-label">
                    <span>🎀</span>
                  </div>
                  <div className="vinyl-spindle"></div>
                </div>
              </div>

              <div className="ipod-screen">
                <p id="song-title" className="pixel-text song-title"></p>
                <p id="song-artist" className="song-artist"></p>
                <p id="music-status" className="music-status" aria-live="polite"></p>
              </div>

              <div className="player-progress-wrap">
                <label htmlFor="audio-progress" className="sr-only">Song progress</label>
                <input id="audio-progress" type="range" min="0" max="100" defaultValue="0" step="0.1" className="pixel-slider" />
                <div className="time-row">
                  <span id="time-current">0:00</span>
                  <span id="time-duration">0:00</span>
                </div>
              </div>

              <div className="player-controls">
                <button id="play-pause-btn" type="button" className="pixel-btn play-btn">
                  ▶ PLAY
                </button>
                <div className="volume-wrap">
                  <label htmlFor="audio-volume" className="volume-icon" aria-label="Volume">🔊</label>
                  <input id="audio-volume" type="range" min="0" max="1" step="0.02" defaultValue="0.85" className="pixel-slider volume-slider" />
                </div>
              </div>

              <audio id="birthday-audio" preload="metadata"></audio>
              <audio id="memories-audio" src={asset("memories-song.mp3")} preload="auto" loop></audio>
            </div>
          </div>
        </section>

        {/* 6. MEMORIES SPHERE (REACT BITS INFINITE MENU) */}
        <MemoriesScreen
          active={screen === "memories"}
          onOpenPhoto={(item) => apiRef.current?.openPhoto(item)}
          onContinue={() => apiRef.current?.goToFinale()}
          onBack={() => apiRef.current?.goToEnvelopes()}
        />

        {/* 7. FINAL SCREEN: "MADE WITH LOVE" CAKE & FIREWORKS */}
        <section id="screen-finale" className="screen finale-screen" aria-labelledby="memories-heading" hidden>
          <div id="memories-dim-overlay" className="memories-dim-overlay" aria-hidden="true"></div>

          <div className="memories-center-card">
            <div className="washi-tape tape-top-left" aria-hidden="true"></div>
            <div className="washi-tape tape-top-right" aria-hidden="true"></div>
            <img id="memories-cat-sticker-left" src={asset("cats/cat-smile.png")} alt="" className="card-cat-sticker memories-cat-left" aria-hidden="true" loading="lazy" decoding="async" />
            <img id="memories-cat-sticker-right" src={asset("cats/cat-shark.png")} alt="" className="card-cat-sticker memories-cat-right" aria-hidden="true" loading="lazy" decoding="async" />
            <h1 id="memories-heading" className="memories-title"></h1>
            <p id="memories-subtitle" className="memories-subtitle"></p>

            <div className="cake-area">
              <button
                id="cake-btn"
                type="button"
                className="cake-btn"
                aria-label="Birthday cake with lit candles. Tap to blow out the candles."
              >
                <span className="cake-float-wrap">
                  <span id="cake-glow" className="cake-glow" aria-hidden="true"></span>
                  <span className="cake-ambient-sparks" aria-hidden="true">
                    <span className="cake-spark cs1">✨</span>
                    <span className="cake-spark cs2">💗</span>
                    <span className="cake-spark cs3">✦</span>
                    <span className="cake-spark cs4">🎀</span>
                  </span>
                  <span className="cake-photo-wrap">
                    <img
                      id="cake-photo"
                      src={asset("cake.png")}
                      alt="Birthday cake with cream frosting, strawberries, and lit candles"
                      className="cake-photo"
                      loading="lazy"
                      decoding="async"
                    />
                    <span id="cake-flames" className="cake-flames-layer" aria-hidden="true"></span>
                  </span>
                  <span id="cake-burst" className="cake-burst-layer" aria-hidden="true"></span>
                </span>
              </button>
            </div>

            <div className="memories-actions">
              <button id="finale-back-memories-btn" type="button" className="pixel-btn pixel-btn-sm">
                ← BACK TO MEMORIES
              </button>
              <button id="finale-back-cards-btn" type="button" className="pixel-btn pixel-btn-sm">
                ← BACK TO CARDS
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Polaroid Enlarge Lightbox Modal */}
      <div id="polaroid-modal" className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-caption" hidden>
        <div className="modal-card polaroid-modal-card">
          <button id="polaroid-modal-close" type="button" className="modal-close-btn" aria-label="Close photo">✕</button>
          <div className="polaroid-modal-frame">
            <div className="washi-tape tape-top-left" aria-hidden="true"></div>
            <div className="washi-tape tape-top-right" aria-hidden="true"></div>
            <div id="modal-photo-wrap" className="modal-photo-wrap">
              <img id="modal-photo-img" alt="" className="modal-photo-img" crossOrigin="anonymous" />
              <div id="modal-photo-placeholder" className="polaroid-placeholder" hidden></div>
            </div>
            <p id="modal-caption" className="modal-caption"></p>
          </div>
        </div>
      </div>

      {/* Cat Easter Egg Modal */}
      <div id="easter-modal" className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="easter-text" hidden>
        <div className="modal-card easter-modal-card">
          <div className="washi-tape tape-top-center" aria-hidden="true"></div>
          <img id="easter-cat-img" src={asset("cats/cat-shy.png")} alt="" className="easter-cat-img" aria-hidden="true" loading="lazy" decoding="async" />
          <div className="easter-badge" aria-hidden="true">🐾 🤫 💗</div>
          <p id="easter-text" className="easter-text"></p>
          <button id="easter-close-btn" type="button" className="pixel-btn pixel-btn-sm">
            SHHH! OKAY 🎀
          </button>
        </div>
      </div>
    </>
  );
}
