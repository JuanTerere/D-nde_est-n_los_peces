/* =========================================================================
   main.css
   -------------------------------------------------------------------------
   Paleta:
     Noche  -> #0B1E3D (profundo) / #153357 (medio)
     Día    -> #0EA5C4 (agua) / #CFF3FF (cielo) / #FDE68A (sol)
     Acento -> #C68B59 (soga/red, "Redi") / #F97362 (coral cálido)
     Crema  -> #FFF8EC (tarjetas de UI, para que el texto respire)
   Tipografía:
     Baloo 2   -> títulos, redondeada y amigable para libro infantil
     Nunito    -> texto de cuerpo, muy legible en pantallas chicas
   ========================================================================= */

:root {
  --night-deep: #0b1e3d;
  --night-mid: #153357;
  --day-water: #0ea5c4;
  --day-sky: #cff3ff;
  --sun: #fde68a;
  --net-brown: #c68b59;
  --coral: #f97362;
  --cream: #fff8ec;
  --ink: #0b1e3d;
  --radius-lg: 28px;
  --radius-md: 16px;
  --shadow-soft: 0 12px 32px rgba(11, 30, 61, 0.35);
}

* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: var(--night-deep);
  font-family: "Nunito", sans-serif;
  color: var(--ink);
}

h1,
h2 {
  font-family: "Baloo 2", "Nunito", sans-serif;
  margin: 0 0 12px;
}

button {
  font-family: inherit;
  border: none;
  cursor: pointer;
}

#app-root,
#ar-mount,
#scene-container {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
}

#ar-mount {
  z-index: 0;
}

#ar-mount a-scene {
  width: 100%;
  height: 100%;
}

/* -------------------------------------------------------------------- */
/* Pantallas genéricas                                                   */
/* -------------------------------------------------------------------- */

.screen {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: radial-gradient(circle at 50% 20%, var(--night-mid), var(--night-deep) 70%);
}

.hidden {
  display: none !important;
}

/* -------------------------------------------------------------------- */
/* Bienvenida                                                            */
/* -------------------------------------------------------------------- */

.welcome-card,
.loading-card {
  background: var(--cream);
  border-radius: var(--radius-lg);
  padding: 32px 28px;
  max-width: 420px;
  text-align: center;
  box-shadow: var(--shadow-soft);
}

.redi-portrait {
  width: 130px;
  height: 130px;
  margin-bottom: 12px;
  animation: float-gentle 3.5s ease-in-out infinite;
}

.redi-portrait.small {
  width: 84px;
  height: 84px;
}

.welcome-card p {
  font-size: 1.05rem;
  line-height: 1.5;
  color: #33455f;
}

.btn-primary {
  margin-top: 18px;
  background: linear-gradient(135deg, var(--coral), #f2554a);
  color: var(--cream);
  font-family: "Baloo 2", sans-serif;
  font-size: 1.15rem;
  padding: 14px 30px;
  border-radius: 999px;
  box-shadow: 0 8px 18px rgba(249, 115, 98, 0.45);
  transition: transform 0.15s ease;
}

.btn-primary:active {
  transform: scale(0.96);
}

/* -------------------------------------------------------------------- */
/* Carga                                                                 */
/* -------------------------------------------------------------------- */

.loading-bubbles {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 16px;
}

.loading-bubbles span {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--day-water);
  animation: bubble-pulse 1.2s ease-in-out infinite;
}

.loading-bubbles span:nth-child(2) {
  animation-delay: 0.15s;
}
.loading-bubbles span:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes bubble-pulse {
  0%,
  100% {
    transform: translateY(0);
    opacity: 0.5;
  }
  50% {
    transform: translateY(-10px);
    opacity: 1;
  }
}

/* -------------------------------------------------------------------- */
/* Visor submarino (elemento distintivo: "ojo de buey")                  */
/* -------------------------------------------------------------------- */

#viewer-overlay {
  position: fixed;
  inset: 0;
  z-index: 15;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

#viewer-frame {
  position: relative;
  width: min(88vw, 88vh);
  height: min(88vw, 88vh);
  border-radius: 50%;
  border: 14px solid var(--net-brown);
  box-shadow:
    0 0 0 6px rgba(198, 139, 89, 0.35),
    inset 0 0 60px rgba(0, 0, 0, 0.55),
    0 20px 40px rgba(0, 0, 0, 0.5);
  background: radial-gradient(circle, transparent 60%, rgba(11, 30, 61, 0.55) 100%);
}

/* Remaches metálicos alrededor del marco, como una escafandra real */
#viewer-frame::before {
  content: "";
  position: absolute;
  inset: -14px;
  border-radius: 50%;
  background-image: radial-gradient(circle, #8a5c37 40%, transparent 42%);
  background-size: 22px 22px;
  background-repeat: round;
  opacity: 0.5;
  pointer-events: none;
}

/* Vignette que oscurece todo lo que queda fuera del círculo del visor */
#viewer-overlay::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    circle,
    transparent 0,
    transparent min(42vw, 42vh),
    rgba(4, 12, 26, 0.86) min(46vw, 46vh)
  );
}

.viewer-status {
  position: absolute;
  bottom: -52px;
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  max-width: 80vw;
  text-align: center;
  color: var(--cream);
  font-family: "Baloo 2", sans-serif;
  font-size: 1rem;
  background: rgba(11, 30, 61, 0.65);
  padding: 8px 18px;
  border-radius: 999px;
}

.distance-hint {
  position: absolute;
  top: -52px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--sun);
  color: var(--night-deep);
  font-family: "Baloo 2", sans-serif;
  padding: 8px 16px;
  border-radius: 999px;
  white-space: nowrap;
  animation: pulse-hint 1.4s ease-in-out infinite;
}

@keyframes pulse-hint {
  0%,
  100% {
    transform: translateX(-50%) scale(1);
  }
  50% {
    transform: translateX(-50%) scale(1.06);
  }
}

/* -------------------------------------------------------------------- */
/* HUD (sonido, puntaje, temporizador)                                   */
/* -------------------------------------------------------------------- */

#hud {
  position: fixed;
  top: env(safe-area-inset-top, 16px);
  left: 0;
  right: 0;
  z-index: 25;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 14px 16px;
  pointer-events: none;
}

#hud > * {
  pointer-events: auto;
}

.hud-button {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--cream);
  font-size: 1.3rem;
  box-shadow: var(--shadow-soft);
}

.hud-score,
.hud-timer {
  background: var(--cream);
  font-family: "Baloo 2", sans-serif;
  padding: 10px 18px;
  border-radius: 999px;
  box-shadow: var(--shadow-soft);
  font-size: 1.05rem;
}

/* -------------------------------------------------------------------- */
/* Toast                                                                 */
/* -------------------------------------------------------------------- */

.toast {
  position: fixed;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%) translateY(20px);
  z-index: 40;
  background: var(--night-deep);
  color: var(--cream);
  font-family: "Baloo 2", sans-serif;
  padding: 12px 22px;
  border-radius: 999px;
  opacity: 0;
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.toast-visible {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* -------------------------------------------------------------------- */
/* Escena: fondo, algas, burbujas, basura                                */
/* -------------------------------------------------------------------- */

#scene-container {
  z-index: 5;
  overflow: hidden;
  transition: background 0.6s ease;
}

.ambiance-night {
  background: linear-gradient(180deg, var(--night-mid), var(--night-deep));
}

.ambiance-dawn {
  background: linear-gradient(180deg, #7fb8c9, var(--night-mid));
}

.ambiance-day {
  background: linear-gradient(180deg, var(--day-sky), var(--day-water));
}

.scene-background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.9;
}

.scene-algae {
  position: absolute;
  bottom: 0;
  width: 10%;
  min-width: 60px;
  transform-origin: bottom center;
  animation: sway 4.5s ease-in-out infinite;
}

@keyframes sway {
  0%,
  100% {
    transform: rotate(-4deg);
  }
  50% {
    transform: rotate(4deg);
  }
}

.scene-trash {
  position: absolute;
  top: 18%;
  width: 9%;
  min-width: 46px;
  opacity: 0.85;
  animation: drift 6s ease-in-out infinite;
}

@keyframes drift {
  0%,
  100% {
    transform: translateY(0) rotate(-3deg);
  }
  50% {
    transform: translateY(18px) rotate(3deg);
  }
}

.bubble-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.bubble {
  position: absolute;
  bottom: -20px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.55);
  box-shadow: inset -2px -2px 3px rgba(0, 0, 0, 0.15);
  animation: rise linear infinite;
}

@keyframes rise {
  0% {
    transform: translateY(0) translateX(0);
    opacity: 0.8;
  }
  100% {
    transform: translateY(-110vh) translateX(12px);
    opacity: 0;
  }
}

/* -------------------------------------------------------------------- */
/* Peces (sprites)                                                       */
/* -------------------------------------------------------------------- */

.fish-sprite {
  position: absolute;
  width: 14%;
  min-width: 64px;
  max-width: 120px;
  cursor: pointer;
  transition: transform 0.15s ease;
}

.fish-frame {
  position: absolute;
  inset: 0;
  width: 100%;
  transition: opacity 0.15s ease-in-out;
  animation: blink-eye 5s ease-in-out infinite;
}

.fish-frame-b {
  opacity: 0;
}

@keyframes blink-eye {
  0%,
  92%,
  100% {
    filter: brightness(1);
  }
  95% {
    filter: brightness(0.85);
  }
}

.fish-caught {
  animation: caught-pop 0.4s ease forwards;
}

@keyframes caught-pop {
  to {
    transform: scale(0.2) translateY(-40px);
    opacity: 0;
  }
}

.fish-flee {
  animation: flee-dart 0.5s ease forwards;
}

@keyframes flee-dart {
  to {
    transform: translateX(60px) scale(0.6);
    opacity: 0;
  }
}

.floating-points {
  position: absolute;
  font-family: "Baloo 2", sans-serif;
  font-size: 1.4rem;
  color: var(--sun);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
  animation: float-up 1s ease forwards;
  pointer-events: none;
}

@keyframes float-up {
  0% {
    transform: translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateY(-60px);
    opacity: 0;
  }
}

@keyframes float-gentle {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

/* -------------------------------------------------------------------- */
/* Quiz                                                                  */
/* -------------------------------------------------------------------- */

.quiz-modal,
.gameover-modal {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(11, 30, 61, 0.72);
  padding: 20px;
}

.quiz-card,
.gameover-card {
  background: var(--cream);
  border-radius: var(--radius-lg);
  padding: 28px 24px;
  max-width: 420px;
  width: 100%;
  text-align: center;
  box-shadow: var(--shadow-soft);
}

.quiz-card h2 {
  font-size: 1.2rem;
  color: var(--ink);
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 14px;
}

.quiz-option {
  background: var(--day-sky);
  color: var(--ink);
  font-family: "Nunito", sans-serif;
  font-weight: 700;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  transition: background 0.15s ease, transform 0.1s ease;
}

.quiz-option:active {
  transform: scale(0.97);
}

.quiz-feedback {
  margin-top: 14px;
  font-family: "Baloo 2", sans-serif;
}

.feedback-correct {
  color: #1a8a52;
}

.feedback-incorrect {
  color: var(--coral);
}

/* -------------------------------------------------------------------- */
/* Confetis                                                              */
/* -------------------------------------------------------------------- */

.confetti-container {
  position: fixed;
  inset: 0;
  z-index: 60;
  pointer-events: none;
  overflow: hidden;
}

.confetti-piece {
  position: absolute;
  top: -20px;
  width: 9px;
  height: 14px;
  border-radius: 2px;
  animation-name: confetti-fall;
  animation-timing-function: ease-in;
  animation-fill-mode: forwards;
}

@keyframes confetti-fall {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(110vh) rotate(540deg);
    opacity: 0.9;
  }
}

/* -------------------------------------------------------------------- */
/* Accesibilidad: respeta "reducir movimiento" del sistema                */
/* -------------------------------------------------------------------- */

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
}
