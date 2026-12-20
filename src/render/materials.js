/** Ritocchi agli shader standard: luce negli angoli, grana dell'antisdrucciolo, cavi sempre visibili, tela traslucida. */
import * as THREE from 'three';

const patch = (material, key, edit) => {
  material.onBeforeCompile = (shader) => { edit(shader); };
  material.customProgramCacheKey = () => key;
  return material;
};

/** Dimensione di un pixel a un metro di distanza: la aggiorna la scena a ogni fotogramma. */
export const pixelSize = { value: 0.001 };

/**
 * Nel modello il colore dei vertici porta la tinta (RGB) e quanta luce diffusa arriva in quel punto (A).
 * L'occlusione tocca quasi solo la luce del cielo: il sole ha già le sue ombre.
 */
export function dress(material, water = null) {
  const wet = !!water, flying = material.name === 'accent';
  const grain = material.name === 'nonskid', thin = material.name === 'wire', cloth = material.name === 'suit' || material.name === 'matte', weave = material.name === 'carbon';
  if (thin) { material.transparent = true; material.depthWrite = false; }
  const air = material.userData.air = { uAir: { value: new THREE.Vector3() }, uVane: { value: new THREE.Vector3(18.9, 1.30, -5.83) } }; // angolo dell'apparente, forza, tempo
  return patch(material, `boat-${grain}-${thin}-${cloth}-${weave}-${wet}-${flying}-${material.name === 'hull'}`, (shader) => {
    shader.uniforms.uPixelSize = pixelSize;
    if (flying) Object.assign(shader.uniforms, air);
    if (wet) { Object.assign(shader.uniforms, water); wetten(shader, material.name === 'hull'); }
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vLocal;\n${flying ? 'uniform vec3 uAir, uVane;' : ''}${thin ? 'uniform float uPixelSize; varying float vThin;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvLocal = position;\n${flying ? FLYING : ''}${thin ? `
        // Un cavo lontano non scende mai sotto un pixel: si allarga e diventa trasparente, senza spezzarsi in trattini.
        float away = length((modelViewMatrix * vec4(position, 1.0)).xyz), need = away * uPixelSize * 0.62;
        vThin = clamp(0.010 / max(need, 0.0001), 0.28, 1.0); transformed += normal * max(0.0, need - 0.008);` : ''}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vLocal;\n${thin ? 'varying float vThin;' : ''}
        float grit(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }`)
      .replace('#include <color_fragment>', `
        float boatLight = vColor.a; diffuseColor.rgb *= vColor.rgb;
        ${grain || cloth || weave ? 'float close = 1.0 - smoothstep(2.0, 9.0, length(vViewPosition));' : ''}
        ${grain ? 'float speck = grit(floor(vLocal * 150.0)); diffuseColor.rgb *= 1.0 + (speck - 0.5) * 0.34 * close; diffuseColor.rgb *= 0.94 + 0.10 * grit(floor(vLocal * vec3(3.1, 1.0, 2.3)));' : ''}
        ${cloth ? 'diffuseColor.rgb *= 1.0 + (grit(floor(vLocal * 420.0)) - 0.5) * 0.16 * close;' : ''}
        ${weave ? 'vec2 tow = floor(vLocal.yz * 220.0 + vLocal.x * 120.0); diffuseColor.rgb *= 1.0 + (mod(tow.x + tow.y, 2.0) - 0.5) * 0.45 * close;' : ''}
        ${thin ? 'diffuseColor.a *= vThin;' : ''}`)
      .replace('#include <aomap_fragment>', `
        reflectedLight.indirectDiffuse *= boatLight * boatLight; reflectedLight.indirectSpecular *= smoothstep(0.15, 0.85, boatLight);
        reflectedLight.directDiffuse *= 0.55 + 0.45 * smoothstep(0.1, 0.7, boatLight);`);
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
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      {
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
        diffuseColor.rgb *= mix(1.0, mix(0.86, 0.60, smoothstep(0.3, 0.9, roughness)), seaWet);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.80, 0.84), clamp(seaFilm * 2.5, 0.0, 0.7));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.78, 0.79), seaFoam);
        roughnessFactor = mix(mix(roughnessFactor, 0.07, seaWet * 0.88), 0.75, seaFoam);
      }`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      normal = normalize(normal + (viewMatrix * vec4(seaRipple.x, 0.0, seaRipple.y, 0.0)).xyz * 1.4);`);
}

/** Tela: la luce del sole attraversa il tessuto e accende la faccia in ombra. */
export function canvas(material, through) {
  return patch(material, `sail-${through}`, (shader) => {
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
        vec3 tissue = diffuseColor.rgb * (0.6 + 0.4 * diffuseColor.rgb);
        reflectedLight.directDiffuse += tissue * directionalLights[0].color * RECIPROCAL_PI * behind * (${through.toFixed(3)} + glow * 0.35) * mix(0.25, 1.0, open);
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
        transformed += normal * max(0.0, away * uPixelSize * 0.62 - ${radius.toFixed(4)});`);
  });
}
