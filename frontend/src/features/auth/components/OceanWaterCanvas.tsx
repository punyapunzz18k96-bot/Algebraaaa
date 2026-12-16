import { memo, useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Seamless 8-second periodic WebGL ocean physics shader:
 * - 8 independent directional wave trains with natural dispersion & trochoidal crests
 * - Perspective-scaled micro-ripples (calm distant horizon -> detailed foreground swell)
 * - Physically based Fresnel reflection, deep navy/turquoise absorption & sunset glitter
 * - Natural sea-foam formation along wave crests, breakup, and dissipation
 * - Preserves exact PNG alpha silhouette so only the ocean water pixels animate
 */
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;
  uniform sampler2D u_tex;
  uniform float u_time;       // Seamless 0..2*PI over 8 seconds
  uniform float u_is_front;   // 0.0 = distant/mid ocean, 1.0 = foreground ocean

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise2D(p);
      p = rot * p * 2.04 + vec2(17.1, 31.7);
      a *= 0.5;
    }
    return v;
  }

  vec3 evalOceanWaves(vec2 p, float depthFactor, float phase, float isFront) {
    float h = 0.0;
    vec2 grad = vec2(0.0);

    vec2 dirs[8];
    dirs[0] = normalize(vec2(0.92, 0.39));
    dirs[1] = normalize(vec2(0.68, -0.73));
    dirs[2] = normalize(vec2(-0.55, 0.83));
    dirs[3] = normalize(vec2(0.98, -0.18));
    dirs[4] = normalize(vec2(-0.82, -0.57));
    dirs[5] = normalize(vec2(0.31, 0.95));
    dirs[6] = normalize(vec2(-0.94, 0.34));
    dirs[7] = normalize(vec2(0.45, -0.89));

    float freqs[8];
    freqs[0] = 2.2;
    freqs[1] = 3.5;
    freqs[2] = 5.4;
    freqs[3] = 8.1;
    freqs[4] = 12.1;
    freqs[5] = 17.4;
    freqs[6] = 24.8;
    freqs[7] = 35.5;

    float amps[8];
    amps[0] = 0.048;
    amps[1] = 0.034;
    amps[2] = 0.023;
    amps[3] = 0.015;
    amps[4] = 0.010;
    amps[5] = 0.0068;
    amps[6] = 0.0042;
    amps[7] = 0.0025;

    // Integer cycle counts guarantee an exact seamless 8-second loop
    float cycles[8];
    cycles[0] = 1.0;
    cycles[1] = 1.0;
    cycles[2] = 2.0;
    cycles[3] = 2.0;
    cycles[4] = 3.0;
    cycles[5] = 3.0;
    cycles[6] = 4.0;
    cycles[7] = 5.0;

    float phases[8];
    phases[0] = 0.4 + isFront * 1.3;
    phases[1] = 1.9 + isFront * 2.1;
    phases[2] = 3.1 + isFront * 0.7;
    phases[3] = 0.8 + isFront * 2.9;
    phases[4] = 2.5 + isFront * 1.1;
    phases[5] = 4.2 + isFront * 1.8;
    phases[6] = 1.1 + isFront * 2.4;
    phases[7] = 5.3 + isFront * 0.6;

    for (int i = 0; i < 8; i++) {
      float lod = smoothstep(0.0, 0.22 + float(i) * 0.055, depthFactor);
      float a = amps[i] * mix(0.22, 1.0, lod) * mix(0.85, 1.18, isFront);
      float w = freqs[i];
      float arg = dot(p, dirs[i]) * w - phase * cycles[i] + phases[i];
      float s = sin(arg);
      float c = cos(arg);
      float crest = pow(0.5 + 0.5 * s, 1.45) * 2.0 - 1.0;
      h += a * crest;
      grad += dirs[i] * (a * w * c * 1.25);
    }

    // Thousands of fine capillary ripples advected smoothly in an 8s circular orbit
    vec2 orbit = vec2(cos(phase + isFront * 0.8), sin(phase + isFront * 0.8)) * 0.42;
    float r1 = fbm(p * 13.5 + orbit);
    float r2 = fbm(p * 27.0 - orbit * 1.3 + vec2(4.2, 8.7));
    float micro = (r1 * 0.6 + r2 * 0.4) * mix(0.18, 1.0, depthFactor);
    h += micro * 0.011;

    float eps = 0.032;
    float rx = fbm((p + vec2(eps, 0.0)) * 17.5 + orbit) - fbm((p - vec2(eps, 0.0)) * 17.5 + orbit);
    float rz = fbm((p + vec2(0.0, eps)) * 17.5 + orbit) - fbm((p - vec2(0.0, eps)) * 17.5 + orbit);
    grad += vec2(rx, rz) * (0.28 * mix(0.22, 1.0, depthFactor));

    return vec3(h, grad);
  }

  void main() {
    vec4 base = texture2D(u_tex, v_uv);

    // Strictly preserve the exact PNG alpha & edge silhouette
    if (base.a <= 0.005) {
      gl_FragColor = vec4(0.0);
      return;
    }

    // Perspective ocean plane coordinates (distant horizon at top of layer -> foreground at bottom)
    float depthFactor = clamp(mix(v_uv.y, 0.45 + v_uv.y * 0.55, u_is_front), 0.02, 1.0);
    float perspZ = 1.0 / (depthFactor + 0.14);
    vec2 oceanXZ = vec2((v_uv.x - 0.39) * perspZ * 1.35, perspZ * 1.15);

    vec3 wave = evalOceanWaves(oceanXZ, depthFactor, u_time, u_is_front);
    float waveH = wave.x;
    vec2 waveGrad = wave.yz;

    vec3 N = normalize(vec3(-waveGrad.x * 0.6, 1.0, -waveGrad.y * 0.6));
    vec3 V = normalize(vec3((0.39 - v_uv.x) * 0.55, 0.32 + depthFactor * 0.45, -1.0));

    // Organic UV refraction strictly within water pixels (dampened near top crest edge to avoid clipping)
    float edgeDamp = smoothstep(0.0, 0.18, v_uv.y) * smoothstep(0.05, 0.45, base.a);
    vec2 refractOffset = N.xz * vec2(0.011, 0.016) * (0.35 + 0.65 * depthFactor) * edgeDamp;
    vec2 sampleUv = clamp(v_uv + refractOffset, vec2(0.002), vec2(0.998));
    vec4 refractedSample = texture2D(u_tex, sampleUv);
    vec3 refractedTex = mix(base.rgb, refractedSample.rgb, refractedSample.a);

    // Cinematic warm sunset light aligned with the frozen sun at x ~ 0.391
    vec3 L = normalize(vec3(-0.08, 0.19, 0.97));
    vec3 H = normalize(L + V);

    // Physically based Fresnel reflectance
    float NdotV = max(dot(N, V), 0.001);
    float fresnel = 0.03 + 0.97 * pow(1.0 - NdotV, 4.6);

    // Deep ocean blue-slate & turquoise subsurface scattering
    vec3 deepWater = vec3(0.025, 0.075, 0.13);
    vec3 shallowTurquoise = vec3(0.06, 0.24, 0.30);
    vec3 sunsetSky = mix(
      vec3(0.58, 0.72, 0.84),
      vec3(1.0, 0.82, 0.52),
      pow(max(dot(reflect(-V, N), L), 0.0), 2.4)
    );

    float sss = pow(clamp(waveH * 7.0 + 0.35, 0.0, 1.0), 2.1) * max(dot(V, -L) * 0.5 + 0.5, 0.0);
    vec3 waterBody = mix(deepWater, shallowTurquoise, sss * 0.62);

    // Preserve photographed 4K seawater texture detail while infusing real-time wave shading
    vec3 baseWater = mix(waterBody, refractedTex, 0.72);
    vec3 litWater = mix(baseWater, sunsetSky, fresnel * 0.52);

    // Shimmering sunset sun-path specular reflections & crisp glitter highlights
    float sunAlign = exp(-pow((v_uv.x - 0.391) * 3.1, 2.0));
    float NdotH = max(dot(N, H), 0.0);
    float specBroad = pow(NdotH, 28.0) * (0.24 + 0.38 * sunAlign);
    float specGlint = pow(NdotH, 220.0) * (0.95 + 1.35 * sunAlign);
    vec3 sunColor = vec3(1.0, 0.88, 0.64);
    litWater += sunColor * (specBroad + specGlint) * (0.42 + 0.58 * depthFactor);

    // Realistic sea foam along wave crests, breaking apart & drifting smoothly
    vec2 foamCoord = oceanXZ * 5.2 + vec2(cos(u_time) * 0.28, sin(u_time) * 0.28);
    float foamNoise = fbm(foamCoord);
    float crestFoam = smoothstep(0.028, 0.072, waveH + (foamNoise - 0.5) * 0.048);
    float texFoam = smoothstep(0.68, 0.94, dot(refractedTex, vec3(0.333)));
    float totalFoam = clamp(crestFoam * 0.55 + texFoam * 0.5, 0.0, 1.0);
    vec3 foamColor = mix(vec3(0.92, 0.95, 0.98), vec3(1.0, 0.95, 0.86), sunAlign * 0.55);
    litWater = mix(litWater, foamColor, totalFoam * 0.55);

    gl_FragColor = vec4(litWater, base.a);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface OceanWaterCanvasProps {
  src: string;
  layer: 'back' | 'front';
  className?: string;
}

const OceanWaterCanvas = memo(
  function OceanWaterCanvas({ src, layer, className = '' }: OceanWaterCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      const gl = canvas.getContext('webgl', {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
      });
      if (!gl) return;

      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      if (!vs || !fs) return;

      const program = gl.createProgram();
      if (!program) return;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

      gl.useProgram(program);

      const posLoc = gl.getAttribLocation(program, 'a_position');
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      const timeLoc = gl.getUniformLocation(program, 'u_time');
      const isFrontLoc = gl.getUniformLocation(program, 'u_is_front');
      const texLoc = gl.getUniformLocation(program, 'u_tex');

      const texture = gl.createTexture();
      const image = new Image();
      image.src = src;

      let rafId = 0;
      let startTime = 0;
      let disposed = false;

      const renderFrame = (now: number) => {
        if (disposed) return;
        if (!startTime) startTime = now;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
        const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
        }

        // Seamless 8-second loop mapped to 0 .. 2*PI
        const elapsedSec = prefersReducedMotion ? 0 : ((now - startTime) / 1000) % 8.0;
        const phase = (elapsedSec / 8.0) * Math.PI * 2.0;

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(timeLoc, phase);
        gl.uniform1f(isFrontLoc, layer === 'front' ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (!prefersReducedMotion) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      image.onload = () => {
        if (disposed) return;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        gl.uniform1i(texLoc, 0);

        rafId = window.requestAnimationFrame(renderFrame);
      };

      return () => {
        disposed = true;
        if (rafId) window.cancelAnimationFrame(rafId);
        gl.deleteTexture(texture);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      };
    }, [src, layer]);

    return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
  },
  (prev, next) => prev.src === next.src && prev.layer === next.layer && prev.className === next.className
);

export default OceanWaterCanvas;
