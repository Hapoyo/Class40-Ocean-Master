/** Immagine speculare di barche e boe rispetto al pelo dell'acqua: il mare la legge increspata. */
import * as THREE from 'three';

export const MIRROR_LAYER = 1;
const BIAS = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);

export class Mirror {
  constructor(renderer) {
    this.renderer = renderer; this.size = 0;
    this.camera = new THREE.PerspectiveCamera();
    this.camera.layers.set(MIRROR_LAYER);
    this.plane = new THREE.Plane(); this.clip = new THREE.Vector4(); this.q = new THREE.Vector4();
    this.look = new THREE.Vector3(); this.color = new THREE.Color();
  }
  /**
   * `screen`: la scena va dritta sullo schermo, già compressa nei toni. Anche il riflesso si disegna così, altrimenti
   * a ogni fotogramma tutti i materiali cambierebbero programma due volte. Il mare poi ricostruisce la luce originale.
   */
  setSize(size, screen = false) {
    if (size === this.size && screen === this.screen) return;
    this.size = size; this.screen = screen; this.target?.dispose();
    this.target = size ? new THREE.WebGLRenderTarget(size, size, screen ? { type: THREE.UnsignedByteType, samples: 2, colorSpace: THREE.SRGBColorSpace } : { type: THREE.HalfFloatType, samples: 2 }) : null;
    if (this.target && screen) { this.target.isXRRenderTarget = true; this.target.texture.internalFormat = 'RGBA8'; } // valori già pronti per lo schermo
  }
  update(scene, camera, level, uniforms) {
    const { camera: cam, renderer: r, look, clip, q } = this;
    camera.updateMatrixWorld();
    camera.getWorldDirection(look);
    cam.position.set(camera.position.x, 2 * level - camera.position.y, camera.position.z);
    cam.up.set(0, 1, 0).applyQuaternion(camera.quaternion); cam.up.y *= -1;
    cam.lookAt(cam.position.x + look.x, cam.position.y - look.y, cam.position.z + look.z);
    cam.projectionMatrix.copy(camera.projectionMatrix); cam.far = camera.far;
    cam.updateMatrixWorld();
    uniforms.uMirrorMatrix.value.copy(BIAS).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
    // Piano vicino obliquo: si riflette solo ciò che sta sopra l'acqua (Lengyel 2005).
    this.plane.setComponents(0, 1, 0, -(level - 0.12)).applyMatrix4(cam.matrixWorldInverse);
    clip.set(this.plane.normal.x, this.plane.normal.y, this.plane.normal.z, this.plane.constant);
    const p = cam.projectionMatrix.elements;
    q.set((Math.sign(clip.x) + p[8]) / p[0], (Math.sign(clip.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    p[2] = clip.x; p[6] = clip.y; p[10] = clip.z + 1; p[14] = clip.w;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();

    const before = r.getRenderTarget(), shadows = r.shadowMap.autoUpdate, alpha = r.getClearAlpha();
    r.getClearColor(this.color);
    uniforms.uHasMirror.value = 0; r.shadowMap.autoUpdate = false;
    r.setClearColor(0x000000, 0); r.setRenderTarget(this.target); r.clear(); r.render(scene, cam);
    r.setRenderTarget(before); r.setClearColor(this.color, alpha); r.shadowMap.autoUpdate = shadows;
    uniforms.uMirror.value = this.target.texture; uniforms.uHasMirror.value = 1;
  }
}
