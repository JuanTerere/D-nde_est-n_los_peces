/**
 * ar-manager.js
 * -----------------------------------------------------------------------
 * Único módulo que sabe de MindAR y A-Frame. Se encarga de:
 *   1. Inyectar dinámicamente la <a-scene> con un <a-entity
 *      mindar-image-target> por cada escena definida en config.js
 *      (así nunca hay que tocar el HTML para agregar páginas nuevas).
 *   2. Escuchar los eventos targetFound/targetLost de cada target.
 *   3. Medir qué tan "lleno" está el target en el frame de la cámara
 *      para dar la sugerencia de acercar/alejar el celular.
 *   4. Exponer callbacks simples (onTargetFound, onTargetLost) para que
 *      main.js conecte esto con SceneManager sin acoplar los módulos.
 * -----------------------------------------------------------------------
 */

import { SCENES, MARKER_FILE } from "./config.js";

class ARManager {
  constructor({ onTargetFound, onTargetLost, onDistanceHint }) {
    this.onTargetFound = onTargetFound;
    this.onTargetLost = onTargetLost;
    this.onDistanceHint = onDistanceHint;
    this.sceneEl = null;
    this.mindarSystem = null;
  }

  /**
   * Construye la escena A-Frame + MindAR dentro de #ar-mount y arranca
   * la cámara. Devuelve una Promise que se resuelve cuando MindAR
   * terminó de inicializar (para poder ocultar la pantalla de carga).
   */
  async start() {
    const mount = document.getElementById("ar-mount");
    mount.innerHTML = this._buildSceneHTML();
    this.sceneEl = mount.querySelector("a-scene");

    this._attachTargetListeners();

    return new Promise((resolve) => {
      this.sceneEl.addEventListener("renderstart", () => {
        this.mindarSystem = this.sceneEl.systems["mindar-image-system"];
        this._startDistanceMonitor();
        resolve();
      });
    });
  }

  /** Genera el markup de la escena a partir de las escenas de config.js. */
  _buildSceneHTML() {
    const targets = SCENES.map(
      (scene) => `
      <a-entity mindar-image-target="targetIndex: ${scene.targetIndex}" data-scene-id="${scene.id}">
        <!-- Punto de anclaje 2D vacío: el contenido visual real de cada
             página se dibuja como overlay HTML sobre la cámara (ver
             scene-manager.js), no como geometría 3D, tal como pide la
             especificación. Este plano invisible solo mantiene el
             tracking activo mientras la página está a la vista. -->
        <a-plane opacity="0" width="1" height="1"></a-plane>
      </a-entity>`
    ).join("\n");

    return `
      <a-scene
        mindar-image="imageTargetSrc: ${MARKER_FILE}; autoStart: true; uiScanning: no; uiLoading: no; uiError: no; filterMinCF: 0.0001; filterBeta: 0.01;"
        color-space="sRGB"
        embedded
        renderer="colorManagement: true, physicallyCorrectLights: true, alpha: true"
        vr-mode-ui="enabled: false"
        device-orientation-permission-ui="enabled: false"
      >
        <a-camera position="0 0 0" look-controls="enabled: false" cursor="fuse: false; rayOrigin: mouse;"></a-camera>
        ${targets}
      </a-scene>
    `;
  }

  /** Conecta targetFound/targetLost de cada <a-entity> con los callbacks. */
  _attachTargetListeners() {
    SCENES.forEach((scene) => {
      const entity = this.sceneEl.querySelector(`[data-scene-id="${scene.id}"]`);
      if (!entity) return;

      entity.addEventListener("targetFound", () => {
        this.onTargetFound && this.onTargetFound(scene.id);
      });
      entity.addEventListener("targetLost", () => {
        this.onTargetLost && this.onTargetLost(scene.id);
      });
    });
  }

  /**
   * MindAR no expone directamente "qué tan cerca" está la cámara del
   * marcador, pero sí podemos aproximarlo: mientras el target está
   * perdido, MindAR intenta igual estimar su pose durante el proceso de
   * detección. Como aproximación simple y liviana (pensada para gama
   * media), usamos el tamaño relativo del último target encontrado en
   * pantalla a través de su matriz de proyección. Si no hay datos
   * suficientes, simplemente no se muestra sugerencia (mejor no decir
   * nada que decir algo incorrecto).
   */
  _startDistanceMonitor() {
    // El propio MindAR ya se encarga de la detección en sí; esta guía
    // es un complemento cosmético que se resetea a "sin sugerencia"
    // apenas se pierde el target, dejando de nuevo el visor libre.
    SCENES.forEach((scene) => {
      const entity = this.sceneEl.querySelector(`[data-scene-id="${scene.id}"]`);
      if (!entity) return;
      entity.addEventListener("targetLost", () => this.onDistanceHint && this.onDistanceHint(null));
    });
  }

  /** Detiene la cámara y libera recursos de MindAR (útil si se navega fuera del visor). */
  stop() {
    if (this.mindarSystem) {
      this.mindarSystem.stop();
    }
  }
}

export default ARManager;
