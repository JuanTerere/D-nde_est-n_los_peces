/**
 * fish-sprite.js
 * -----------------------------------------------------------------------
 * Representa un único pez dibujado como sprite 2D (dos imágenes PNG
 * transparentes que se alternan cada 300ms para simular el movimiento
 * de la cola, tal como pide la especificación - NADA de GIF).
 *
 * Se usa tanto en las páginas "escape" (páginas 1-3, el pez huye al
 * tocarlo y no suma puntos) como en la página "game" (página 5, el pez
 * se atrapa y suma puntos). El comportamiento al tocar se define desde
 * afuera mediante callbacks, así esta clase no repite lógica.
 * -----------------------------------------------------------------------
 */

class FishSprite {
  /**
   * @param {Object} opts
   * @param {HTMLElement} opts.container - contenedor donde se inserta el pez.
   * @param {string} opts.spriteBase - nombre base de los archivos, p. ej.
   *   "pez_chico" buscará pez_chico_1.svg y pez_chico_2.svg.
   * @param {number} opts.points - puntos que otorga si es atrapable (0 si no).
   * @param {boolean} opts.catchable - true en la página del juego, false en escape.
   * @param {number} opts.speedFactor - multiplicador de velocidad de nado.
   * @param {Function} opts.onCatch - callback(points, fishElement) al atraparlo.
   * @param {Function} opts.onEscape - callback() al tocarlo si no es atrapable.
   */
  constructor({ container, spriteBase, points = 0, catchable, speedFactor = 1, onCatch, onEscape }) {
    this.container = container;
    this.spriteBase = spriteBase;
    this.points = points;
    this.catchable = catchable;
    this.speedFactor = speedFactor;
    this.onCatch = onCatch;
    this.onEscape = onEscape;

    this.el = null;
    this._frameToggleInterval = null;
    this._swimAnimationFrame = null;
    this._alive = true;

    this._createElement();
    this._startFrameAnimation();
    this._startSwimming();
  }

  _createElement() {
    const el = document.createElement("div");
    el.className = "fish-sprite";

    // Posición inicial aleatoria dentro del contenedor
    const startX = 10 + Math.random() * 70; // % del ancho
    const startY = 20 + Math.random() * 55; // % del alto
    el.style.left = `${startX}%`;
    el.style.top = `${startY}%`;

    // Dos cuadros de animación superpuestos: se alterna la opacidad
    // para simular el aleteo/cola sin usar GIF.
    el.innerHTML = `
      <img class="fish-frame fish-frame-a" src="assets/sprites/${this.spriteBase}_1.svg" alt="" />
      <img class="fish-frame fish-frame-b" src="assets/sprites/${this.spriteBase}_2.svg" alt="" />
    `;

    el.addEventListener("pointerdown", () => this._handleTap());
    this.container.appendChild(el);
    this.el = el;

    // Dirección de nado aleatoria (se usa para orientar el sprite)
    this._facingLeft = Math.random() > 0.5;
    el.style.transform = this._facingLeft ? "scaleX(-1)" : "scaleX(1)";
  }

  /** Alterna entre los dos cuadros del sprite cada 300ms. */
  _startFrameAnimation() {
    const frameA = this.el.querySelector(".fish-frame-a");
    const frameB = this.el.querySelector(".fish-frame-b");
    let showingA = true;

    this._frameToggleInterval = setInterval(() => {
      if (!this._alive) return;
      showingA = !showingA;
      frameA.style.opacity = showingA ? "1" : "0";
      frameB.style.opacity = showingA ? "0" : "1";
    }, 300);
  }

  /**
   * Movimiento lento y continuo de izquierda a derecha (o viceversa)
   * usando requestAnimationFrame, para que se pueda pausar/cancelar
   * limpiamente y no consumir batería de más cuando el pez desaparece.
   */
  _startSwimming() {
    let x = parseFloat(this.el.style.left);
    const baseSpeed = 0.02 * this.speedFactor; // % por frame, movimiento lento
    let direction = this._facingLeft ? -1 : 1;

    const step = () => {
      if (!this._alive) return;
      x += baseSpeed * direction;

      // Rebota suavemente en los bordes del contenedor
      if (x > 85) direction = -1;
      if (x < 5) direction = 1;

      this.el.style.left = `${x}%`;
      this.el.style.transform = direction === -1 ? "scaleX(-1)" : "scaleX(1)";

      this._swimAnimationFrame = requestAnimationFrame(step);
    };
    this._swimAnimationFrame = requestAnimationFrame(step);
  }

  _handleTap() {
    if (!this._alive) return;

    if (this.catchable) {
      this._alive = false;
      this.el.classList.add("fish-caught");
      this.onCatch && this.onCatch(this.points, this.el);
      this._cleanupAfter(400);
    } else {
      // El pez escapa: pequeño salto rápido y desaparece
      this.el.classList.add("fish-flee");
      this.onEscape && this.onEscape();
      this._cleanupAfter(500);
    }
  }

  _cleanupAfter(ms) {
    setTimeout(() => this.destroy(), ms);
  }

  /** Libera timers/animaciones y quita el elemento del DOM. */
  destroy() {
    this._alive = false;
    clearInterval(this._frameToggleInterval);
    cancelAnimationFrame(this._swimAnimationFrame);
    if (this.el && this.el.parentNode) {
      this.el.parentNode.removeChild(this.el);
    }
  }
}

export default FishSprite;
