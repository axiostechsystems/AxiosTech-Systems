import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

export interface HeroSceneHandle {
  /** 0 = topo do hero, 1 = hero saiu da tela (câmera mergulha na cena). */
  setScroll(progress: number): void;
  /** 0 = nós dispersos (caos), 1 = malha formada. */
  setIntro(value: number): void;
  /** Pausa/retoma o loop de render (ex.: hero fora da viewport). */
  setRunning(running: boolean): void;
  destroy(): void;
}

interface HeroSceneOptions {
  /** Quantidade de nós da rede. */
  particleCount: number;
  interactive: boolean;
}

// Limites do volume onde os nós circulam e distâncias de conexão
const BOUND_X = 13;
const BOUND_Y = 7.5;
const BOUND_Z_NEAR = 2;
const BOUND_Z_FAR = -8;
const CONNECT_DIST = 3.6;
const CURSOR_DIST = 3.2;

const NODE_VERTEX = /* glsl */ `
  attribute float aScale;
  attribute float aTone;
  attribute float aGlow;

  uniform float uPixelRatio;
  uniform float uIntro;
  uniform float uTime;

  varying float vAlpha;
  varying float vTone;
  varying float vGlow;
  varying float vFog;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = -mvPosition.z;
    // Cintilação sutil por nó (fase única via aTone)
    float twinkle = 0.82 + 0.18 * sin(uTime * 1.7 + aTone * 6.2831);

    gl_PointSize =
      (2.0 + aScale * 3.2 + aGlow * 4.8) *
      uPixelRatio * (10.0 / max(depth, 0.5)) * twinkle;

    vFog = smoothstep(30.0, 3.0, depth);
    vAlpha = vFog * uIntro * (0.5 + aGlow * 0.5) * twinkle;
    vTone = clamp(aTone + aGlow * 0.6, 0.0, 1.0);
    vGlow = aGlow;
  }
`;

const NODE_FRAGMENT = /* glsl */ `
  precision highp float;

  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorFar;

  varying float vAlpha;
  varying float vTone;
  varying float vGlow;
  varying float vFog;

  void main() {
    vec2 uv = gl_PointCoord.xy - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float glow = pow(smoothstep(0.5, 0.0, d), 1.8);
    vec3 color = mix(uColorA, uColorB, vTone);
    // Profundidade: nós distantes mergulham no azul escuro
    color = mix(uColorFar, color, vFog);
    // Núcleo esbranquiçado nos nós destacados pelo cursor
    color = mix(color, vec3(0.85, 0.92, 1.0), vGlow * smoothstep(0.35, 0.0, d));
    gl_FragColor = vec4(color, glow * vAlpha);
  }
`;

const PULSE_VERTEX = /* glsl */ `
  attribute float aFade;
  attribute float aSize;

  uniform float uPixelRatio;
  uniform float uIntro;

  varying float vA;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    float depth = -mvPosition.z;
    gl_PointSize = aSize * uPixelRatio * (10.0 / max(depth, 0.5));
    vA = aFade * smoothstep(0.35, 0.75, uIntro);
  }
`;

const PULSE_FRAGMENT = /* glsl */ `
  precision highp float;
  varying float vA;
  void main() {
    vec2 uv = gl_PointCoord.xy - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float g = pow(smoothstep(0.5, 0.0, d), 1.6);
    gl_FragColor = vec4(vec3(0.72, 0.86, 1.0), g * vA);
  }
`;

const CURSOR_VERTEX = /* glsl */ `
  uniform float uPixelRatio;
  uniform float uSize;
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = uSize * uPixelRatio;
  }
`;

const CURSOR_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uAlpha;
  void main() {
    vec2 uv = gl_PointCoord.xy - 0.5;
    float d = length(uv);
    float g = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(0.32, 0.56, 1.0), g * g * uAlpha * 0.5);
  }
`;

function randomInBox(): [number, number, number] {
  return [
    (Math.random() * 2 - 1) * BOUND_X,
    (Math.random() * 2 - 1) * BOUND_Y,
    BOUND_Z_FAR + Math.random() * (BOUND_Z_NEAR - BOUND_Z_FAR),
  ];
}

export function createHeroScene(
  container: HTMLElement,
  { particleCount, interactive }: HeroSceneOptions
): HeroSceneHandle | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }

  const N = Math.max(8, Math.floor(particleCount));
  const pixelRatio = Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.position = "absolute";
  renderer.domElement.style.inset = "0";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(55, 1, 0.1, 90);
  camera.position.set(0, 0, 11);

  // Estado por nó: posição viva (deriva), velocidade, caos inicial e atributos
  const live = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3);
  const scatter = new Float32Array(N * 3);
  const display = new Float32Array(N * 3);
  const aScale = new Float32Array(N);
  const aTone = new Float32Array(N);
  const aGlow = new Float32Array(N);

  for (let i = 0; i < N; i++) {
    const [x, y, z] = randomInBox();
    live[i * 3] = x;
    live[i * 3 + 1] = y;
    live[i * 3 + 2] = z;
    vel[i * 3] = (Math.random() * 2 - 1) * 0.18;
    vel[i * 3 + 1] = (Math.random() * 2 - 1) * 0.18;
    vel[i * 3 + 2] = (Math.random() * 2 - 1) * 0.12;
    scatter[i * 3] = (Math.random() * 2 - 1) * 40;
    scatter[i * 3 + 1] = (Math.random() * 2 - 1) * 26;
    scatter[i * 3 + 2] = -Math.random() * 60 - 10;
    aScale[i] = Math.pow(Math.random(), 1.6);
    aTone[i] = Math.random();
  }

  // Nós (Points)
  const nodeGeometry = new BufferGeometry();
  nodeGeometry.setAttribute("position", new BufferAttribute(display, 3));
  nodeGeometry.setAttribute("aScale", new BufferAttribute(aScale, 1));
  nodeGeometry.setAttribute("aTone", new BufferAttribute(aTone, 1));
  nodeGeometry.setAttribute("aGlow", new BufferAttribute(aGlow, 1));

  const nodeMaterial = new ShaderMaterial({
    vertexShader: NODE_VERTEX,
    fragmentShader: NODE_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uIntro: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uColorA: { value: new Color("#1a5ff5") },
      uColorB: { value: new Color("#8ec6ff") },
      uColorFar: { value: new Color("#0b2358") },
    },
  });

  const nodes = new Points(nodeGeometry, nodeMaterial);
  nodes.frustumCulled = false;
  scene.add(nodes);

  // Conexões (LineSegments) com buffers pré-alocados
  const maxSegments = (N * (N - 1)) / 2 + N; // pares + linhas do cursor
  const linePositions = new Float32Array(maxSegments * 2 * 3);
  const lineColors = new Float32Array(maxSegments * 2 * 3);
  const lineGeometry = new BufferGeometry();
  const linePosAttr = new BufferAttribute(linePositions, 3);
  const lineColAttr = new BufferAttribute(lineColors, 3);
  linePosAttr.setUsage(DynamicDrawUsage);
  lineColAttr.setUsage(DynamicDrawUsage);
  lineGeometry.setAttribute("position", linePosAttr);
  lineGeometry.setAttribute("color", lineColAttr);

  const lineMaterial = new LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const lines = new LineSegments(lineGeometry, lineMaterial);
  lines.frustumCulled = false;
  scene.add(lines);

  // Pacotes de dados (Points) viajando entre nós vizinhos
  const PULSES = Math.round(N * 0.3);
  const pulsePos = new Float32Array(PULSES * 3);
  const pulseFade = new Float32Array(PULSES);
  const pulseSize = new Float32Array(PULSES);
  const routeA = new Int32Array(PULSES);
  const routeB = new Int32Array(PULSES);
  const phase = new Float32Array(PULSES);
  const pspeed = new Float32Array(PULSES);

  const dist2 = (a: number, b: number) => {
    const ax = a * 3;
    const bx = b * 3;
    const dx = display[ax] - display[bx];
    const dy = display[ax + 1] - display[bx + 1];
    const dz = display[ax + 2] - display[bx + 2];
    return dx * dx + dy * dy + dz * dz;
  };

  const connectSq = CONNECT_DIST * CONNECT_DIST;

  const pickRoute = (i: number) => {
    const a = (Math.random() * N) | 0;
    let b = -1;
    let bestSq = connectSq * 1.8;
    for (let k = 0; k < 7; k++) {
      const cand = (Math.random() * N) | 0;
      if (cand === a) continue;
      const dsq = dist2(a, cand);
      if (dsq < bestSq) {
        bestSq = dsq;
        b = cand;
      }
    }
    routeA[i] = a;
    routeB[i] = b < 0 ? (a + 1) % N : b;
    phase[i] = 0;
    pspeed[i] = 0.28 + Math.random() * 0.5;
    pulseSize[i] = 2.6 + Math.random() * 2.6;
  };

  for (let i = 0; i < PULSES; i++) {
    pickRoute(i);
    phase[i] = Math.random(); // dessincroniza o início
  }

  const pulseGeometry = new BufferGeometry();
  const pulsePosAttr = new BufferAttribute(pulsePos, 3);
  const pulseFadeAttr = new BufferAttribute(pulseFade, 1);
  pulsePosAttr.setUsage(DynamicDrawUsage);
  pulseFadeAttr.setUsage(DynamicDrawUsage);
  pulseGeometry.setAttribute("position", pulsePosAttr);
  pulseGeometry.setAttribute("aFade", pulseFadeAttr);
  pulseGeometry.setAttribute("aSize", new BufferAttribute(pulseSize, 1));

  const pulseMaterial = new ShaderMaterial({
    vertexShader: PULSE_VERTEX,
    fragmentShader: PULSE_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uIntro: { value: 0 },
      uPixelRatio: { value: pixelRatio },
    },
  });
  const pulses = new Points(pulseGeometry, pulseMaterial);
  pulses.frustumCulled = false;
  scene.add(pulses);

  // Glow radial que segue o cursor
  const cursorGeometry = new BufferGeometry();
  cursorGeometry.setAttribute(
    "position",
    new BufferAttribute(new Float32Array([0, 0, 0]), 3)
  );
  const cursorMaterial = new ShaderMaterial({
    vertexShader: CURSOR_VERTEX,
    fragmentShader: CURSOR_FRAGMENT,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: {
      uPixelRatio: { value: pixelRatio },
      uSize: { value: 240 },
      uAlpha: { value: 0 },
    },
  });
  const cursorGlow = new Points(cursorGeometry, cursorMaterial);
  cursorGlow.frustumCulled = false;
  scene.add(cursorGlow);

  const state = {
    running: true,
    scroll: 0,
    intro: 0,
    ndc: { x: 0, y: 0 },
    targetNdc: { x: 0, y: 0 },
    parallax: { x: 0, y: 0 },
    targetParallax: { x: 0, y: 0 },
    cursorAlpha: 0,
    /** Cursor ativo sobre o hero — evita lerp de 999→posição (atraso ao voltar). */
    pointerActive: false,
  };

  const resize = () => {
    const { clientWidth, clientHeight } = container;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  };
  resize();

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const onPointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    // Fora do hero: desliga interação sem “teleportar” o ndc para 999
    const inside = x >= -1.15 && x <= 1.15 && y >= -1.15 && y <= 1.15;
    if (!inside) {
      state.pointerActive = false;
      state.targetParallax.x = 0;
      state.targetParallax.y = 0;
      return;
    }

    state.targetNdc.x = x;
    state.targetNdc.y = y;
    state.targetParallax.x = x;
    state.targetParallax.y = y;

    // Reentrada: aproxima rápido sem snap seco (meio-termo)
    if (!state.pointerActive) {
      state.ndc.x = x * 0.55 + state.ndc.x * 0.45;
      state.ndc.y = y * 0.55 + state.ndc.y * 0.45;
      state.pointerActive = true;
    }
  };
  const onPointerLeave = () => {
    state.pointerActive = false;
    state.targetParallax.x = 0;
    state.targetParallax.y = 0;
  };
  if (interactive) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
  }

  // Cores base das conexões (multiplicadas pela intensidade → blending aditivo)
  const baseR = 0.11;
  const baseG = 0.36;
  const baseB = 0.9;

  // Fog das linhas: profundidade (distância da câmera) → intensidade
  const NEAR_FOG = 5;
  const FAR_FOG = 27;
  const fogSpan = FAR_FOG - NEAR_FOG;

  let raf = 0;
  let lastTime = performance.now();
  let elapsed = 0;

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const delta = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    elapsed += delta;

    // Follow suave só com cursor ativo (sem lerp de posições “fantasma”)
    if (state.pointerActive) {
      state.ndc.x += (state.targetNdc.x - state.ndc.x) * 0.22;
      state.ndc.y += (state.targetNdc.y - state.ndc.y) * 0.22;
    }
    state.parallax.x += (state.targetParallax.x - state.parallax.x) * 0.04;
    state.parallax.y += (state.targetParallax.y - state.parallax.y) * 0.04;

    nodeMaterial.uniforms.uTime.value = elapsed;

    // Câmera: mergulho no scroll + pull-in da intro + respiro/sway autônomos
    const breathing = Math.sin(elapsed * 0.18) * 0.35;
    const swayX = Math.sin(elapsed * 0.24) * 0.5;
    const swayY = Math.cos(elapsed * 0.19) * 0.35;
    const introOffset = (1 - state.intro) * 4;
    camera.position.x = state.parallax.x * 0.9 + swayX;
    camera.position.y = state.parallax.y * 0.6 + swayY;
    camera.position.z = 11 - state.scroll * 13 + introOffset + breathing;
    camera.lookAt(0, 0, camera.position.z - 10);
    camera.rotateZ(state.parallax.x * 0.04 + Math.sin(elapsed * 0.12) * 0.008);

    // Projeção do cursor no plano z=0 da cena
    const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const halfW = halfH * camera.aspect;
    const hasCursor = state.pointerActive;
    const cursorX = state.ndc.x * halfW;
    const cursorY = state.ndc.y * halfH;
    const camZ = camera.position.z;

    // 1) Atualiza a deriva dos nós + repulsão do cursor
    for (let i = 0; i < N; i++) {
      const ix = i * 3;
      let x = live[ix] + vel[ix] * delta;
      let y = live[ix + 1] + vel[ix + 1] * delta;
      let z = live[ix + 2] + vel[ix + 2] * delta;

      if (x < -BOUND_X || x > BOUND_X) vel[ix] *= -1;
      if (y < -BOUND_Y || y > BOUND_Y) vel[ix + 1] *= -1;
      if (z < BOUND_Z_FAR || z > BOUND_Z_NEAR) vel[ix + 2] *= -1;
      x = Math.max(-BOUND_X, Math.min(BOUND_X, x));
      y = Math.max(-BOUND_Y, Math.min(BOUND_Y, y));
      z = Math.max(BOUND_Z_FAR, Math.min(BOUND_Z_NEAR, z));

      let glow = 0;
      if (hasCursor) {
        const dx = x - cursorX;
        const dy = y - cursorY;
        const d = Math.hypot(dx, dy);
        if (d < CURSOR_DIST) {
          const f = 1 - d / CURSOR_DIST;
          const push = (f * f * 1.4 * delta) / Math.max(d, 0.4);
          x += dx * push;
          y += dy * push;
          glow = f * f;
        }
      }

      live[ix] = x;
      live[ix + 1] = y;
      live[ix + 2] = z;

      const t = state.intro;
      display[ix] = scatter[ix] * (1 - t) + x * t;
      display[ix + 1] = scatter[ix + 1] * (1 - t) + y * t;
      display[ix + 2] = scatter[ix + 2] * (1 - t) + z * t;
      aGlow[i] = glow;
    }
    nodeGeometry.attributes.position.needsUpdate = true;
    nodeGeometry.attributes.aGlow.needsUpdate = true;

    // 2) Reconstrói as conexões (pares dentro do raio, com fog + linhas do cursor)
    let seg = 0;
    const intro = state.intro;
    for (let i = 0; i < N; i++) {
      const ix = i * 3;
      const xi = display[ix];
      const yi = display[ix + 1];
      const zi = display[ix + 2];
      for (let j = i + 1; j < N; j++) {
        const jx = j * 3;
        const dx = xi - display[jx];
        const dy = yi - display[jx + 1];
        const dz = zi - display[jx + 2];
        const dSq = dx * dx + dy * dy + dz * dz;
        if (dSq > connectSq) continue;

        // Fog por profundidade (média dos dois nós em relação à câmera)
        const depth = camZ - (zi + display[jx + 2]) * 0.5;
        const fog = Math.max(0, Math.min(1, (FAR_FOG - depth) / fogSpan));

        const intensity = (1 - Math.sqrt(dSq) / CONNECT_DIST) * intro * fog;
        if (intensity <= 0.001) continue;

        const p = seg * 6;
        linePositions[p] = xi;
        linePositions[p + 1] = yi;
        linePositions[p + 2] = zi;
        linePositions[p + 3] = display[jx];
        linePositions[p + 4] = display[jx + 1];
        linePositions[p + 5] = display[jx + 2];

        const glowBoost = 1 + (aGlow[i] + aGlow[j]) * 1.6;
        const r = baseR * intensity * glowBoost;
        const g = baseG * intensity * glowBoost;
        const b = baseB * intensity * glowBoost;
        lineColors[p] = r;
        lineColors[p + 1] = g;
        lineColors[p + 2] = b;
        lineColors[p + 3] = r;
        lineColors[p + 4] = g;
        lineColors[p + 5] = b;
        seg++;
      }
    }

    // Linhas do cursor até os nós vizinhos
    if (hasCursor && intro > 0.2) {
      for (let i = 0; i < N; i++) {
        if (aGlow[i] <= 0.02) continue;
        const ix = i * 3;
        const p = seg * 6;
        linePositions[p] = cursorX;
        linePositions[p + 1] = cursorY;
        linePositions[p + 2] = 0;
        linePositions[p + 3] = display[ix];
        linePositions[p + 4] = display[ix + 1];
        linePositions[p + 5] = display[ix + 2];

        const inten = aGlow[i] * intro;
        lineColors[p] = 0.5 * inten;
        lineColors[p + 1] = 0.75 * inten;
        lineColors[p + 2] = 1.0 * inten;
        lineColors[p + 3] = 0.5 * inten;
        lineColors[p + 4] = 0.75 * inten;
        lineColors[p + 5] = 1.0 * inten;
        seg++;
      }
    }

    lineGeometry.setDrawRange(0, seg * 2);
    linePosAttr.needsUpdate = true;
    lineColAttr.needsUpdate = true;

    // 3) Pacotes de dados viajando pelas rotas
    for (let i = 0; i < PULSES; i++) {
      phase[i] += pspeed[i] * delta;
      if (phase[i] >= 1) pickRoute(i);
      const ph = phase[i];
      const a = routeA[i] * 3;
      const b = routeB[i] * 3;
      const p = i * 3;
      pulsePos[p] = display[a] * (1 - ph) + display[b] * ph;
      pulsePos[p + 1] = display[a + 1] * (1 - ph) + display[b + 1] * ph;
      pulsePos[p + 2] = display[a + 2] * (1 - ph) + display[b + 2] * ph;
      pulseFade[i] = Math.sin(ph * Math.PI);
    }
    pulseMaterial.uniforms.uIntro.value = intro;
    pulseGeometry.attributes.position.needsUpdate = true;
    pulseGeometry.attributes.aFade.needsUpdate = true;

    // 4) Glow do cursor (segue o ponteiro, fade rápido na reentrada)
    const targetCursorAlpha = hasCursor ? 1 : 0;
    const alphaLerp = hasCursor ? 0.16 : 0.1;
    state.cursorAlpha += (targetCursorAlpha - state.cursorAlpha) * alphaLerp;
    cursorMaterial.uniforms.uAlpha.value = state.cursorAlpha * intro;
    if (hasCursor) {
      cursorGeometry.attributes.position.setXYZ(0, cursorX, cursorY, 0);
      cursorGeometry.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(tick);

  return {
    setScroll(progress) {
      state.scroll = progress;
    },
    setIntro(value) {
      state.intro = value;
      nodeMaterial.uniforms.uIntro.value = value;
    },
    setRunning(running) {
      if (running === state.running) return;
      state.running = running;
      if (running) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(raf);
      }
    },
    destroy() {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      if (interactive) {
        window.removeEventListener("pointermove", onPointerMove);
        document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      }
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      pulseGeometry.dispose();
      pulseMaterial.dispose();
      cursorGeometry.dispose();
      cursorMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
