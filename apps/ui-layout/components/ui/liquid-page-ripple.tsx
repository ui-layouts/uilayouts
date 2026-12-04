'use client';

import {
  type ComponentPropsWithoutRef,
  useEffect,
  useId,
  useRef,
} from 'react';

// Optical renderer ported from the UI Icons Curve and Drag transition.
const vertex = `
attribute vec2 corner;
varying vec2 uv;
void main() {
  uv = vec2(corner.x * .5 + .5, .5 - corner.y * .5);
  gl_Position = vec4(corner, 0., 1.);
}`;

const fragment = `
precision mediump float;
uniform sampler2D scene;
uniform vec2 page;
uniform vec2 origin;
uniform float radius;
uniform float strength;
uniform float launch;
varying vec2 uv;

void main() {
  vec2 offset = uv * page - origin;
  vec2 ellipse = vec2(offset.x, offset.y / .76);
  float distanceFromCenter = length(ellipse);
  vec2 normal = normalize(ellipse + vec2(.001));
  float swell = 11. * sin(3. * atan(normal.y, normal.x) - radius * .009);
  float width = clamp(min(page.x, page.y) * .25, 105., 190.);
  // A young wave is shallow at the point of impact. Let its refraction build as it spreads.
  float sourceGain = mix(smoothstep(0., width * .9, distanceFromCenter), 1., launch);
  float localStrength = strength * sourceGain;
  float band = (distanceFromCenter - radius + swell * launch) / width;
  float height = exp(-band * band);
  float slope = -1.414 * band * height;
  float angle = asin(clamp(slope * 1.8, -.85, .85));
  // As in Liquid Glass, bend the sampling ray according to the curved surface normal.
  float refraction = tan(angle - asin(sin(angle) / 1.48)) * width * .92 * localStrength;
  vec2 direction = vec2(normal.x, normal.y * .76);
  vec2 samplePoint = uv - direction * refraction / page;
  vec2 spread = direction * abs(slope) * localStrength * 3. / page;
  vec3 color = vec3(texture2D(scene, samplePoint - spread).r,
    texture2D(scene, samplePoint).g, texture2D(scene, samplePoint + spread).b);

  float light = dot(direction, normalize(vec2(-.55, -.8)));
  color += vec3(.045, .060, .079) * height * localStrength;
  color += vec3(.105, .118, .136) * slope * light * localStrength;
  color -= vec3(.068, .052, .033) * max(0., -slope) * localStrength;
  gl_FragColor = vec4(color, 1.);
}`;

function createRefractiveWave(scene: HTMLCanvasElement, width: number, height: number, x: number, y: number) {
  const canvas = document.createElement('canvas');
  canvas.width = scene.width;
  canvas.height = scene.height;
  Object.assign(canvas.style, { display: 'block', width: '100%', height: '100%' });
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return;
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const texture = gl.createTexture();
  if (!program || !buffer || !texture) return;

  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.uniform2f(gl.getUniformLocation(program, 'page'), width, height);
  gl.uniform2f(gl.getUniformLocation(program, 'origin'), x, y);
  const radiusUniform = gl.getUniformLocation(program, 'radius');
  const strengthUniform = gl.getUniformLocation(program, 'strength');
  const launchUniform = gl.getUniformLocation(program, 'launch');
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, scene);

  return {
    canvas,
    paint(radius: number, strength: number, launch: number) {
      if (gl.isContextLost()) return false;
      gl.uniform1f(radiusUniform, radius);
      gl.uniform1f(strengthUniform, strength);
      gl.uniform1f(launchUniform, launch);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      return true;
    },
    dispose() {
      canvas.remove();
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

interface LiquidPageRippleProps extends ComponentPropsWithoutRef<'div'> {
  /** Time for the wave to cross the surface, in milliseconds. */
  duration?: number;
  /** Peak refraction range, in CSS pixels. */
  strength?: number;
}

const clampUnit = (value: number) => Math.min(1, Math.max(0, value));
function easeInOut(value: number) {
  const t = clampUnit(value);
  return t * t * (3 - 2 * t);
}
const waveLaunch = (progress: number) => easeInOut(progress / .3);

export function LiquidPageRipple({
  children,
  duration = 2650,
  strength = 72,
  onDoubleClick,
  onKeyDown,
  style,
  ...props
}: LiquidPageRippleProps) {
  const filterId = useId();
  const surface = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const texture = useRef<SVGFEImageElement>(null);
  const displacement = useRef<SVGFEDisplacementMapElement>(null);
  const frame = useRef<number | null>(null);

  const request = useRef(0);
  const disposeLens = useRef<(() => void) | null>(null);
  function stop() {
    request.current++;
    disposeLens.current?.();
    disposeLens.current = null;
    if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    frame.current = null;
    overlay.current?.removeAttribute('data-rippling');
    if (overlay.current) {
      overlay.current.style.visibility = 'hidden';
      overlay.current.style.removeProperty('opacity');
    }
  }

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new ResizeObserver(() => stop());
    if (surface.current) observer.observe(surface.current);
    preference.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', stop);
      stop();
    };
  }, []);

  async function ripple(clientX: number, clientY: number) {
    const host = surface.current, layer = overlay.current;
    if (!host || !layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stop();
    const current = request.current;
    const bounds = host.getBoundingClientRect();
    const width = host.offsetWidth, height = host.offsetHeight;
    if (!width || !height || !bounds.width || !bounds.height || strength <= 0) return;
    const x = clampUnit((clientX - bounds.left) / bounds.width) * width;
    const y = clampUnit((clientY - bounds.top) / bounds.height) * height;
    let lens: ReturnType<typeof createRefractiveWave>;
    try {
      const { toCanvas } = await import('html-to-image');
      const resolution = Math.min(window.devicePixelRatio || 1, 2048 / Math.max(width, height));
      let backdrop: HTMLElement = host;
      while (backdrop.parentElement && !getComputedStyle(backdrop).backgroundColor.startsWith('rgb(')) {
        backdrop = backdrop.parentElement;
      }
      const color = getComputedStyle(backdrop).backgroundColor;
      const scene = await toCanvas(host, {
        width, height, pixelRatio: 1,
        canvasWidth: Math.max(1, Math.round(width * resolution)),
        canvasHeight: Math.max(1, Math.round(height * resolution)),
        backgroundColor: color.startsWith('rgb(') ? color : '#fff',
        style: { margin: '0', transform: 'none' },
        filter: node => !(node instanceof Element && node.hasAttribute('data-page-ripple-overlay')),
      });
      if (current !== request.current || !layer.isConnected) return;
      lens = createRefractiveWave(scene, width, height, x, y);
    } catch {
      if (current !== request.current || !layer.isConnected) return;
    }
    if (!lens) {
      paintBackdrop(clientX, clientY);
      return;
    }

    disposeLens.current = lens.dispose;
    layer.style.backdropFilter = '';
    layer.style.backgroundImage = '';
    layer.style.visibility = 'visible';
    layer.dataset.rippling = 'webgl';
    layer.append(lens.canvas);
    const reach = Math.hypot(Math.max(x, width - x), Math.max(y, height - y) / .76) + 260;
    const travelTime = Number.isFinite(duration) ? Math.max(120, duration) : 2650;
    const opticalStrength = Number.isFinite(strength) ? Math.min(2, strength / 72) : 1;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = clampUnit((now - start) / travelTime);
      const launch = waveLaunch(progress);
      const power = opticalStrength * launch * (1 - progress ** 4);
      layer.style.opacity = String(easeInOut(progress / .06));
      if (progress >= 1 || !layer.isConnected) {
        stop();
        return;
      }
      if (!lens.paint(reach * progress ** 1.18, power, launch)) {
        paintBackdrop(clientX, clientY);
        return;
      }
      frame.current = requestAnimationFrame(tick);
    };
    tick(start);
  }

  function paintBackdrop(clientX: number, clientY: number) {
    const host = surface.current;
    const layer = overlay.current;
    const image = texture.current;
    const map = displacement.current;
    if (!host || !layer || !image || !map ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    stop();
    const bounds = host.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = clampUnit((clientX - bounds.left) / bounds.width) * bounds.width;
    const y = clampUnit((clientY - bounds.top) / bounds.height) * bounds.height;
    const band = Math.min(190, Math.max(105, Math.min(bounds.width, bounds.height) * .25));
    const distance = Math.hypot(Math.max(x, bounds.width - x), Math.max(y, bounds.height - y) / .76) + 260;
    const opticalStrength = Number.isFinite(strength) ? Math.max(0, Math.min(140, strength)) : 72;
    const travelTime = Number.isFinite(duration) ? Math.max(120, duration) : 2650;
    const supportsDisplacement = opticalStrength > 0 && CSS.supports('backdrop-filter', 'url(#ripple)');
    const canvas = document.createElement('canvas');
    const resolution = 144 / Math.max(bounds.width, bounds.height);
    canvas.width = Math.max(2, Math.round(bounds.width * resolution));
    canvas.height = Math.max(2, Math.round(bounds.height * resolution));
    const context = supportsDisplacement ? canvas.getContext('2d') : null;
    const field = context?.createImageData(canvas.width, canvas.height);
    const samples = field ? Array.from({ length: canvas.width * canvas.height }, (_, index) => {
      const dx = (index % canvas.width + .5) * bounds.width / canvas.width - x;
      const dy = (Math.floor(index / canvas.width) + .5) * bounds.height / canvas.height - y;
      const radius = Math.hypot(dx, dy / .76);
      return { radius, nx: radius ? dx / radius : 0, ny: radius ? dy / radius : 0 };
    }) : [];
    map.setAttribute('scale', String(opticalStrength));
    layer.style.backdropFilter = field ? 'url("#' + filterId + '")' : '';
    layer.dataset.rippling = '';
    layer.style.visibility = 'visible';

    const start = performance.now();
    let lastMap = -Infinity;
    const tick = (now: number) => {
      const progress = clampUnit((now - start) / travelTime);
      if (progress >= 1 || !layer.isConnected) {
        stop();
        return;
      }

      const front = distance * progress ** 1.18;
      const launch = waveLaunch(progress);
      const intensity = launch * (1 - progress ** 4);
      if (context && field && now - lastMap >= 30) {
        // The height profile's slope bends the sampling ray, as in Liquid Glass.
        samples.forEach(({ radius, nx, ny }, index) => {
          const swell = 11 * Math.sin(3 * Math.atan2(ny / .76, nx) - front * .009);
          const phase = (radius - front + swell * launch) / band;
          const slope = -1.414 * phase * Math.exp(-phase * phase);
          const angle = Math.asin(Math.max(-.85, Math.min(.85, slope * 1.8)));
          const ray = Math.tan(angle - Math.asin(Math.sin(angle) / 1.48)) * intensity;
          const sourceGain = launch + (1 - launch) * easeInOut(radius / (band * .9));
          const offset = ray * sourceGain * band * .92 / 72;
          const pixel = index * 4;
          field.data[pixel] = 127.5 + nx * offset * 255;
          field.data[pixel + 1] = 127.5 + ny * offset * 255;
          field.data[pixel + 3] = 255;
        });
        context.putImageData(field, 0, 0);
        image.setAttribute('href', canvas.toDataURL());
        lastMap = now;
      }
      // The wide highlight and soft shadow remain visible on browsers without SVG backdrop filters.
      const inner = Math.max(0, front - band * .95);
      const light = Math.max(inner, front - band * .32);
      layer.style.backgroundImage = 'radial-gradient(circle at ' + x + 'px ' + y + 'px, transparent ' +
        inner + 'px, rgba(235, 248, 255,' + intensity * .24 + ') ' + light +
        'px, rgba(131, 163, 177,' + intensity * .18 + ') ' + (front + band * .27) +
        'px, transparent ' + (front + band) + 'px)';
      frame.current = requestAnimationFrame(tick);
    };
    tick(start);
  }

  return (
    <div
      {...props}
      ref={surface}
      tabIndex={props.tabIndex ?? 0}
      aria-keyshortcuts={props['aria-keyshortcuts'] ?? 'Enter'}
      style={{ position: 'relative', isolation: 'isolate', ...style }}
      onDoubleClick={event => {
        onDoubleClick?.(event);
        if (!event.defaultPrevented) void ripple(event.clientX, event.clientY);
      }}
      onKeyDown={event => {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.target !== event.currentTarget || event.key !== 'Enter' || event.repeat) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        void ripple(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
      }}
    >
      {children}
      <svg aria-hidden='true' width='0' height='0' style={{ position: 'absolute' }}>
        <defs>
          <filter id={filterId} x='0%' y='0%' width='100%' height='100%' colorInterpolationFilters='sRGB'>
            <feImage ref={texture} width='100%' height='100%' preserveAspectRatio='none' result='wave' />
            <feDisplacementMap ref={displacement} in='SourceGraphic' in2='wave' xChannelSelector='R' yChannelSelector='G' />
          </filter>
        </defs>
      </svg>
      <div
        ref={overlay}
        data-page-ripple-overlay=''
        aria-hidden='true'
        style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', visibility: 'hidden', overflow: 'hidden' }}
      />
    </div>
  );
}
