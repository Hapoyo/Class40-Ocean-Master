/** Ritocchi agli shader standard: luce negli angoli, grana dell'antisdrucciolo, cavi sempre visibili, tela traslucida. */
import * as THREE from 'three';

const patch = (material, key, edit) => {
  material.onBeforeCompile = (shader) => { edit(shader); };
  material.customProgramCacheKey = () => key;
  return material;
};

/** Dimensione di un pixel a un metro di distanza: la aggiorna la scena a ogni fotogramma. */
export const pixelSize = { value: 0.001 };

/** Riflessi del sole che dall'acqua salgono sui fianchi: li aggiorna la scena. */
export const seaGlow = { uGlowMap: { value: null }, uGlowTime: { value: 0 }, uGlowSun: { value: new THREE.Vector3(0, 1, 0) } };

const COMMON = /* glsl */ `
  float grit(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }`;
const LIGHT = /* glsl */ `
  reflectedLight.indirectDiffuse *= boatLight * boatLight; reflectedLight.indirectSpecular *= smoothstep(0.15, 0.85, boatLight);
  reflectedLight.directDiffuse *= 0.55 + 0.45 * smoothstep(0.1, 0.7, boatLight);`;
/** Rete di luce mobile sulle superfici che guardano l'acqua dal lato del sole. */
const GLOW = /* glsl */ `#include <lights_fragment_end>
  #if NUM_DIR_LIGHTS > 0
  if (vSea.y < 2.6) {
    vec3 up = normalize(vSeaNormal), from = vec3(uGlowSun.x, -max(uGlowSun.y, 0.12), uGlowSun.z);
    float hit = max(0.0, dot(up, normalize(from)));
    if (hit > 0.0) {
      vec2 q = vSea.xz + vec2(0.0, vSea.y * 0.9) + uGlowSun.xz * vSea.y;
      float net = texture2D(uGlowMap, q * 0.21 + vec2(0.021, 0.013) * uGlowTime).a * texture2D(uGlowMap, q * 0.17 - vec2(0.017, 0.024) * uGlowTime + 0.4).a;
      reflectedLight.directDiffuse += diffuseColor.rgb * directionalLights[0].color * RECIPROCAL_PI * hit * exp(-max(vSea.y, 0.0) * 1.1) * (0.03 + 0.62 * net * net * net);
    }
  }
  #endif`;

/**
 * Nel modello il colore dei vertici porta la tinta (RGB) e quanta luce diffusa arriva in quel punto (A).
 * L'occlusione tocca quasi solo la luce del cielo: il sole ha già le sue ombre.
 * `aSkin` = rugosità, metallo, tipo di superficie (1 antisdrucciolo, 2 tessuto, 3 carbonio, 5 cima, 6 coperta), tinta della barca.
 */
export function skinMaterial(paint, water = null) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 });
  m.name = 'body';
  return patch(m, `body-${!!water}`, (shader) => {
    Object.assign(shader.uniforms, paint, water ?? {});
    if (water) wetten(shader, false);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aSkin; varying vec4 vSkin; varying vec3 vLocal; uniform vec3 uAccent, uSuit, uAir, uVane;')
      .replace('#include <color_vertex>', '#include <color_vertex>\nvSkin = vec4(aSkin.xy / 255.0, aSkin.zw); vColor.rgb *= aSkin.w > 200.0 ? uSuit : aSkin.w > 100.0 ? uAccent : vec3(1.0);\n#ifdef USE_INSTANCING\nvColor.rgb *= 0.84 + 0.30 * fract(sin(float(gl_InstanceID) * 12.9898 + 1.7) * 43758.5453); // ognuno ha la sua divisa più o meno stinta\n#endif')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvLocal = position;\nif (aSkin.z == 4.0) {\n${FLYING}\n}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec4 vSkin; varying vec3 vLocal;${COMMON}`)
      .replace('#include <color_fragment>', `
        float boatLight = vColor.a; diffuseColor.rgb *= vColor.rgb;
        float close = 1.0 - smoothstep(2.0, 9.0, length(vViewPosition));
        if (close > 0.0) {
          if (vSkin.z > 4.5) { if (vSkin.z < 5.5) diffuseColor.rgb *= 1.0 - 0.45 * close * step(0.60, grit(floor(vLocal * 170.0))); } // calza a due colori
          else if (vSkin.z > 2.5) { if (vSkin.z < 3.5) { vec2 tow = floor(vLocal.yz * 220.0 + vLocal.x * 120.0); diffuseColor.rgb *= 1.0 + (mod(tow.x + tow.y, 2.0) - 0.5) * 0.45 * close; } }
          else if (vSkin.z > 1.5) diffuseColor.rgb *= 1.0 + (grit(floor(vLocal * 420.0)) - 0.5) * 0.16 * close;
          else if (vSkin.z > 0.5) diffuseColor.rgb *= 1.0 + (grit(floor(vLocal * 150.0)) - 0.5) * 0.34 * close;
        }
        // Coperta vissuta: aloni di sale e di passaggio, larghi e leggeri.
        float worn = 0.0;
        if (vSkin.z > 5.5 || (vSkin.z > 0.5 && vSkin.z < 1.5)) {
          vec2 w = vLocal.xz; worn = 0.5 + 0.5 * sin(w.x * 5.3 + 2.1 * sin(w.y * 2.3)) * sin(w.y * 3.9 + 1.7 * sin(w.x * 3.7 + 1.0)); worn *= 0.6 + 0.4 * sin(w.y * 17.0 + w.x * 9.0 + 3.0 * worn);
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.90, 0.895, 0.87), worn * worn);
        }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness;').replace('float roughnessFactor = roughness;', 'float roughnessFactor = min(1.0, vSkin.x + worn * 0.14);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSkin.y;')
      .replace('#include <aomap_fragment>', LIGHT);
  });
}

/** Fianchi e carena con la livrea. */
export function hullMaterial(map, water = null) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, map, roughness: 0.2, metalness: 0 });
  m.name = 'hull';
  return patch(m, `hull-${!!water}`, (shader) => {
    Object.assign(shader.uniforms, seaGlow, water ?? {});
    if (water) wetten(shader, true);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLocal, vSea, vSeaNormal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocal = position; vSea = (modelMatrix * vec4(position, 1.0)).xyz; vSeaNormal = mat3(modelMatrix) * normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLocal, vSea, vSeaNormal; uniform sampler2D uGlowMap; uniform float uGlowTime; uniform vec3 uGlowSun;')
      .replace('#include <color_fragment>', 'float boatLight = vColor.a; diffuseColor.rgb *= vColor.rgb;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roughness;')
      .replace('#include <lights_fragment_end>', GLOW)
      .replace('#include <aomap_fragment>', LIGHT);
  });
}

/** Cavi: lontani non scendono mai sotto un pixel, si allargano e diventano trasparenti senza spezzarsi in trattini. */
export function wireMaterial() {
  const m = new THREE.MeshStandardMaterial({ color: 0xced2d4, roughness: 0.35, metalness: 0.6, transparent: true, depthWrite: false });
  m.name = 'wire';
  return patch(m, 'wire', (shader) => {
    shader.uniforms.uPixelSize = pixelSize;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uPixelSize; varying float vThin;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float away = length((modelViewMatrix * vec4(position, 1.0)).xyz), need = away * uPixelSize * 0.80;
        vThin = clamp(0.012 / max(need, 0.0001), 0.26, 1.0); transformed += normal * max(0.0, need - 0.008);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vThin;').replace('#include <color_fragment>', 'diffuseColor.a *= vThin;');
  });
}

/** Segnavento in testa d'albero e bandierina dell'asta: si dispongono nel vento apparente e sventolano. */
const FLYING = /* glsl */ `
  if (position.y > uVane.x) {
    float c = cos(uAir.x), s = sin(uAir.x); vec2 q = vec2(position.x, position.z - uVane.y);
    transformed.xz = vec2(q.x * c + q.y * s, -q.x * s + q.y * c) + vec2(0.0, uVane.y);
  } else if (position.y > 2.4 && position.z < uVane.z + 0.01) {
    float d = uVane.z - position.z, a = uAir.x + 3.14159, k = clamp(uAir.y * 0.09, 0.0, 1.0);
    transformed.xz = vec2(position.x, uVane.z) + vec2(sin(a), cos(a)) * d * mix(0.5, 1.0, k);
    transformed.xz += vec2(cos(a), -sin(a)) * sin(d * 16.0 - uAir.z * (6.0 + uAir.y * 0.9)) * d * 0.28;
    transformed.y -= d * (1.0 - k) * 0.8;
  }`;

/** Superficie che legge la griglia dell'acqua: velo lucido, schiuma che corre, fianchi bagnati. */
function wetten(shader, hull) {
  shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vUpward;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvUpward = normal;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>
      varying vec3 vUpward; uniform sampler2D uDeck, uSides, uDeckDetail; uniform float uDeckTime; uniform vec2 uDeckRun, uDeckSize;
      float seaFilm = 0.0, seaWet = 0.0, seaFoam = 0.0; vec2 seaRipple = vec2(0.0);`)
    .replace('#include <roughnessmap_fragment>', `float roughnessFactor = roughness;
      {
        float dry = ${hull ? 'roughness' : 'vSkin.x'};
        vec4 w = texture2D(uDeck, vLocal.xz / (2.0 * uDeckSize) + 0.5);
        float up = smoothstep(0.15, 0.65, vUpward.y) * (1.0 - smoothstep(2.0, 2.3, vLocal.y));
        seaFilm = w.r * w.r * up; seaWet = w.g * mix(0.55, 1.0, up);
        ${hull ? `
        float edge = texture2D(uSides, vec2(vLocal.z / (2.0 * uDeckSize.y) + 0.5, vLocal.x > 0.0 ? 0.25 : 0.75)).r * 2.5 - 0.5;
        edge += (texture2D(uDeckDetail, vLocal.zy * vec2(0.9, 0.12)).b - 0.5) * 0.5;
        seaWet = max(seaWet, 1.0 - smoothstep(edge - 0.10, edge + 0.05, vLocal.y));` : ''}
        vec2 run = vLocal.xz - uDeckRun * uDeckTime * 2.6 + vec2(0.0, uDeckTime * 0.5);
        float lace = texture2D(uDeckDetail, run * 0.46).a * 0.6 + texture2D(uDeckDetail, run * 1.7 + 0.37).a * 0.4;
        float cover = clamp(sqrt(seaFilm) * (0.35 + 1.5 * w.b) * 1.25, 0.0, 0.92);
        seaFoam = smoothstep(1.0 - cover - 0.12, 1.0 - cover + 0.12, lace) * smoothstep(0.02, 0.18, cover);
        seaRipple = (texture2D(uDeckDetail, run * 0.8).rg - 0.5) * min(1.0, seaFilm * 9.0);
        // Bagnato: più scuro se poroso, sempre più lucido.
        diffuseColor.rgb *= mix(1.0, mix(0.86, 0.60, smoothstep(0.3, 0.9, dry)), seaWet);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.80, 0.84), clamp(seaFilm * 2.5, 0.0, 0.7));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.78, 0.79), seaFoam);
        roughnessFactor = mix(mix(roughnessFactor, 0.07, seaWet * 0.88), 0.75, seaFoam);
      }`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      normal = normalize(normal + (viewMatrix * vec4(seaRipple.x, 0.0, seaRipple.y, 0.0)).xyz * 1.4);`);
}

/** Tela: la luce del sole attraversa il tessuto e accende la faccia in ombra. */
export function canvas(material, through, letters) {
  return patch(material, `sail-${through}-${letters}`, (shader) => {
    // Un solo disegno per le due facce. La normale guarda sempre chi osserva: così l'ombra si legge dal lato giusto.
    shader.vertexShader = shader.vertexShader.replace('#include <shadowmap_vertex>', `
      { vec4 eye = modelViewMatrix * vec4(position, 1.0); if (dot(transformedNormal, eye.xyz) > 0.0) transformedNormal = -transformedNormal; }
      #include <shadowmap_vertex>`);
    if (letters) shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      vec2 at = vMapUv, dx = dFdx(at), dy = dFdy(at);
      // Il numero velico si legge da entrambi i lati: sul rovescio il suo riquadro si specchia.
      if (!gl_FrontFacing && ((abs(at.y - 0.548) < 0.118 && abs(at.x - 0.5) < 0.26) || (abs(at.y - 0.29) < 0.052 && abs(at.x - 0.5) < 0.43))) { at.x = 1.0 - at.x; dx.x = -dx.x; dy.x = -dy.x; }
      diffuseColor *= textureGrad(map, at, dx, dy);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
      {
        vec3 toSun = directionalLights[0].direction;
        float behind = max(0.0, dot(-geometryNormal, toSun));
        float open = 1.0;
        #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          // La faccia illuminata sta dall'altra parte della tela: si legge l'ombra un poco oltre lo spessore.
          DirectionalLightShadow s = directionalLightShadows[0];
          open = receiveShadow ? getShadow(directionalShadowMap[0], s.shadowMapSize, s.shadowIntensity, s.shadowBias - 0.0022, s.shadowRadius, vDirectionalShadowCoord[0]) : 1.0;
        #endif
        float glow = pow(max(0.0, dot(normalize(-geometryViewDir), toSun)), 5.0);
        // Stecche, cuciture e rinforzi sono più spessi: in controluce restano scuri.
        float thick = clamp(1.55 - texture2D(bumpMap, vBumpMapUv).r * 1.1, 0.25, 1.1);
        vec3 tissue = diffuseColor.rgb * (0.6 + 0.4 * diffuseColor.rgb);
        reflectedLight.directDiffuse += tissue * directionalLights[0].color * RECIPROCAL_PI * behind * (${through.toFixed(3)} + glow * 0.35) * mix(0.25, 1.0, open) * thick;
      }
      #endif
      #if defined(USE_ENVMAP) && defined(STANDARD)
        reflectedLight.indirectDiffuse += getIBLIrradiance(-geometryNormal) * diffuseColor.rgb * RECIPROCAL_PI * ${(through * 1.1).toFixed(3)};
      #endif`);
  });
}

/** Cima dinamica: come i cavi, non scende sotto la larghezza di un pixel. */
export function rope(material, radius) {
  return patch(material, `rope-${radius}`, (shader) => {
    shader.uniforms.uPixelSize = pixelSize;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nuniform float uPixelSize;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float away = length((modelViewMatrix * vec4(position, 1.0)).xyz);
        transformed += normal * max(0.0, away * uPixelSize * 0.72 - ${radius.toFixed(4)});`);
  });
}
