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
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D scene;
uniform vec2 page;
uniform vec2 origin;
uniform float radius;
uniform float strength;
uniform float launch;
uniform vec3 paletteA;
uniform vec3 paletteB;
uniform vec3 paletteC;
uniform float paletteStrength;
uniform float dispersion;
varying vec2 uv;

// Ease the sampling ray toward the edge before it can repeat border pixels.
vec2 limitToPage(vec2 point, vec2 shift) {
  vec2 space = mix(point, page - point, step(vec2(0.), shift));
  return shift * (1. - exp(-space / max(abs(shift), vec2(.001))));
}

void main() {
  vec2 point = uv * page;
  vec2 offset = point - origin;
  float distanceFromCenter = length(vec2(offset.x, offset.y / .76));
  vec2 direction = offset / max(distanceFromCenter, .001);
  float width = clamp(min(page.x, page.y) * .25, 105., 190.);
  float center = distanceFromCenter / width;
  float originWeight = 1. - exp(-center * center);
  float azimuth = atan(direction.y / .76, direction.x + .0001);
  float swell = 11. * sin(3. * azimuth - radius * .009) * originWeight * launch;
  float band = (distanceFromCenter - radius + swell) / width;
  float height = exp(-band * band);
  float slope = band * height;

  // Roll off the Snell ray smoothly so the crest stretches without folding its shoulders.
  float incident = 2.8 * slope;
  float sine = incident * inversesqrt(1. + incident * incident);
  float ray = tan(asin(sine) - asin(sine / 1.48));
  float power = strength * originWeight;
  float bend = width * ray * .92 * power;
  vec2 samplePoint = (point + limitToPage(point, direction * bend)) / page;

  // Keep the small color fringe on the warped ray, including at the page boundary.
  vec2 spread = direction * slope * slope * min(power, 1.) * 7. * dispersion;
  vec2 samplePixels = samplePoint * page;
  vec3 color = vec3(
    texture2D(scene, (samplePixels + limitToPage(samplePixels, -spread)) / page).r,
    texture2D(scene, samplePoint).g,
    texture2D(scene, (samplePixels + limitToPage(samplePixels, spread)) / page).b
  );

  // Carry the old crest light and shadow with the wave, plus the image's own highlights.
  float light = dot(direction, normalize(vec2(-.55, -.8)));
  float facing = .5 + .5 * light;
  float luminance = dot(color, vec3(.2126, .7152, .0722));
  float reflection = smoothstep(.18, .82, luminance) * max(slope, 0.);
  float glint = reflection * facing * originWeight * min(strength, 1.) * .22;
  vec3 reflectedColor = mix(color, vec3(1.), .34);
  color += (1. - color) * reflectedColor * glint;
  color += vec3(.045, .060, .079) * height * power;
  color -= vec3(.105, .118, .136) * (1.414 * slope) * light * power;
  color -= vec3(.068, .052, .033) * max(0., 1.414 * slope) * power;
  // Carry the page's own palette along the moving crest.
  float flow = azimuth - radius * .007 + band * 1.7;
  vec3 weights = pow(.5 + .5 * cos(flow + vec3(0., 2.0944, 4.1888)), vec3(2.5));
  vec3 reflected = (paletteA * weights.x + paletteB * weights.y + paletteC * weights.z) /
    (weights.x + weights.y + weights.z);
  float tint = paletteStrength * power * (.17 * height + .27 * abs(slope));
  color = mix(color, mix(reflected, vec3(1.), .38), min(.36, tint));
  gl_FragColor = vec4(color, 1.);
}`;

function samplePalette(scene: HTMLCanvasElement) {
  const sampler = document.createElement('canvas');
  sampler.width = 56;
  sampler.height = 40;
  const context = sampler.getContext('2d');
  if (!context) return [];
  context.drawImage(scene, 0, 0, sampler.width, sampler.height);
  const { data } = context.getImageData(0, 0, sampler.width, sampler.height);
  const buckets = Array.from({ length: 12 }, (_, index) => ({
    index, weight: 0, color: [0, 0, 0],
  }));
  for (let pixel = 0; pixel < data.length; pixel += 4) {
    const r = data[pixel] / 255, g = data[pixel + 1] / 255, b = data[pixel + 2] / 255;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    if (chroma < .055 || data[pixel + 3] < 128) continue;
    const hue = Math.atan2(Math.sqrt(3) * (g - b), 2 * r - g - b);
    const index = (Math.round(hue * 6 / Math.PI) + 12) % 12;
    const weight = chroma * (.5 + chroma);
    const bucket = buckets[index];
    bucket.weight += weight;
    bucket.color[0] += r * weight;
    bucket.color[1] += g * weight;
    bucket.color[2] += b * weight;
  }
  const ranked = buckets.filter(bucket => bucket.weight > .18).sort((a, b) => b.weight - a.weight);
  const palette: typeof buckets = [];
  for (const bucket of ranked) {
    if (palette.some(color => [0, 1, 11].includes((color.index - bucket.index + 12) % 12))) continue;
    palette.push(bucket);
    if (palette.length === 3) break;
  }
  return palette.map(({ color, weight }) => color.map(channel => channel / weight));
}

function createRefractiveWave(scene: HTMLCanvasElement, width: number, height: number, x: number, y: number, dispersion: number) {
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
  gl.uniform1f(gl.getUniformLocation(program, 'dispersion'), dispersion);
  const palette = samplePalette(scene);
  if (palette.length) {
    for (const [index, name] of ['paletteA', 'paletteB', 'paletteC'].entries()) {
      gl.uniform3fv(gl.getUniformLocation(program, name), palette[index % palette.length]);
    }
    gl.uniform1f(gl.getUniformLocation(program, 'paletteStrength'), 1);
  }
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

// The SVG clone can wrap a word differently at an intrinsic width, even with the
// same font size. Keep the line breaks the browser already laid out on the page.
function preserveSnapshotLines(source: HTMLElement, snapshot: HTMLElement) {
  const style = getComputedStyle(source);
  if (style.writingMode !== 'horizontal-tb' ||
      !['block', 'inline-block', 'flow-root', 'list-item'].includes(style.display) ||
      !['normal', 'pre-line', 'pre-wrap', 'break-spaces'].includes(style.whiteSpace)) return;

  const pairs: Array<{ original: Text; copy: Text }> = [];
  let hasText = false;
  function collect(original: Node, copy: Node): boolean {
    if (original.nodeType === Node.TEXT_NODE && copy.nodeType === Node.TEXT_NODE) {
      if (original.textContent !== copy.textContent) return false;
      pairs.push({ original: original as Text, copy: copy as Text });
      hasText ||= /\S/.test(original.textContent ?? '');
      return true;
    }
    if (!(original instanceof HTMLElement) || !(copy instanceof HTMLElement)) return false;
    if (original !== source && !['inline', 'contents'].includes(getComputedStyle(original).display)) return false;
    const children = (node: Node) => Array.from(node.childNodes).filter(child =>
      child.nodeType !== Node.COMMENT_NODE &&
      !(child instanceof Element && (child.localName === 'style' || child.hasAttribute('data-page-ripple-overlay')))
    );
    const from = children(original), to = children(copy);
    return from.length === to.length && from.every((node, index) => collect(node, to[index]));
  }
  if (!collect(source, snapshot) || !hasText) return;

  const range = document.createRange();
  let previous: DOMRect | undefined;
  for (const { original, copy } of pairs) {
    const breaks: number[] = [];
    const text = original.data;
    function record(rect: DOMRect, offset: number) {
      if (!rect.width || !rect.height) return;
      const overlapsPrevious = previous && Math.min(previous.bottom, rect.bottom) - Math.max(previous.top, rect.top);
      if (previous && overlapsPrevious !== undefined && overlapsPrevious < Math.min(previous.height, rect.height) * .2) {
        // Preformatted newlines and existing BR elements already survive the clone.
        const hasNewline = style.whiteSpace !== 'normal' && /\n[^\S\n]*$/.test(text.slice(0, offset));
        if (!hasNewline && !(offset === 0 && original.previousSibling?.nodeName === 'BR')) breaks.push(offset);
      }
      previous = rect;
    }
    for (const match of text.matchAll(/\S+/gu)) {
      const start = match.index;
      range.setStart(original, start);
      range.setEnd(original, start + match[0].length);
      const rects = range.getClientRects();
      if (rects.length === 1) record(rects[0], start);
      else if (rects.length > 1) {
        let offset = start;
        for (const character of match[0]) {
          range.setStart(original, offset);
          range.setEnd(original, offset + character.length);
          const rect = range.getClientRects()[0];
          if (rect) record(rect, offset);
          offset += character.length;
        }
      }
    }
    for (const offset of breaks.reverse()) {
      const nextLine = copy.splitText(offset);
      nextLine.before(snapshot.ownerDocument.createElementNS('http://www.w3.org/1999/xhtml', 'br'));
    }
  }
  snapshot.style.setProperty('text-wrap-mode', 'nowrap');
  if (style.whiteSpace === 'normal') snapshot.style.whiteSpace = 'nowrap';
}

function restoreSnapshotLayout(source: Element, snapshot: Element) {
  if (source.localName !== snapshot.localName || !(snapshot instanceof HTMLElement)) return;
  snapshot.style.fontSize = getComputedStyle(source).fontSize;

  // The snapshot library inserts style elements for pseudo-elements and embedded fonts.
  const layoutChildren = (parent: ParentNode) =>
    Array.from(parent.children).filter(child =>
      child.localName !== 'style' && !child.hasAttribute('data-page-ripple-overlay')
    );
  const originals = layoutChildren(source.shadowRoot ?? source);
  const copies = layoutChildren(snapshot);
  if (originals.length !== copies.length) return;
  originals.forEach((child, index) => restoreSnapshotLayout(child, copies[index]));
  if (source instanceof HTMLElement) preserveSnapshotLines(source, snapshot);
}

async function capturePage(host: HTMLElement, width: number, height: number, backgroundColor: string) {
  const { toSvg } = await import('html-to-image');
  await document.fonts.ready;
  const snapshot = await toSvg(host, {
    width, height,
    style: { margin: '0', transform: 'none' },
    filter: node => !(node instanceof Element && node.hasAttribute('data-page-ripple-overlay')),
  });

  // html-to-image rounds down computed font sizes when copying styles in Chromium.
  const markup = decodeURIComponent(snapshot.slice(snapshot.indexOf(',') + 1));
  const documentCopy = new DOMParser().parseFromString(markup, 'image/svg+xml');
  const content = documentCopy.querySelector('foreignObject')?.firstElementChild;
  if (!content) throw new Error('Could not capture the ripple surface');
  restoreSnapshotLayout(host, content);
  const image = new Image();
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(documentCopy));
  await image.decode();

  const resolution = Math.min(window.devicePixelRatio || 1, 2048 / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width * resolution));
  canvas.height = Math.max(1, Math.round(height * resolution));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not create the ripple snapshot canvas');
  context.fillStyle = backgroundColor;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}

interface LiquidPageRippleProps extends ComponentPropsWithoutRef<'div'> {
  /** Time for the wave to cross the surface, in milliseconds. */
  duration?: number;
  /** Peak refraction range, in CSS pixels. */
  strength?: number;
  /** Controls the separation of colors along the moving wave. */
  dispersion?: number;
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
  dispersion = 1,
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
      let backdrop: HTMLElement = host;
      while (backdrop.parentElement && !getComputedStyle(backdrop).backgroundColor.startsWith('rgb(')) {
        backdrop = backdrop.parentElement;
      }
      const color = getComputedStyle(backdrop).backgroundColor;
      const scene = await capturePage(host, width, height, color.startsWith('rgb(') ? color : '#fff');
      if (current !== request.current || !layer.isConnected) return;
      const colorSpread = Number.isFinite(dispersion) ? Math.max(0, Math.min(5, dispersion)) : 1;
      lens = createRefractiveWave(scene, width, height, x, y, colorSpread);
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
      layer.style.opacity = String(easeInOut(progress / .06) * easeInOut((1 - progress) / .24));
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
      return { x: dx + x, y: dy + y, radius, nx: radius ? dx / radius : 0, ny: radius ? dy / radius : 0 };
    }) : [];
    const limitToBounds = (shift: number, point: number, size: number) => {
      const space = shift < 0 ? point : size - point;
      return shift * -Math.expm1(-space / Math.max(Math.abs(shift), .001));
    };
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
        samples.forEach(({ x, y, radius, nx, ny }, index) => {
          const center = radius / band;
          const originWeight = 1 - Math.exp(-center * center);
          const azimuth = Math.atan2(ny / .76, nx + .0001);
          const swell = 11 * Math.sin(3 * azimuth - front * .009) * originWeight * launch;
          const phase = (radius - front + swell) / band;
          const incident = 2.8 * phase * Math.exp(-phase * phase);
          const sine = incident / Math.hypot(1, incident);
          const ray = Math.tan(Math.asin(sine) - Math.asin(sine / 1.48));
          const bend = band * ray * originWeight * intensity * .92 * opticalStrength / 72;
          const pixel = index * 4;
          field.data[pixel] = 127.5 + limitToBounds(nx * bend, x, bounds.width) / opticalStrength * 255;
          field.data[pixel + 1] = 127.5 + limitToBounds(ny * bend, y, bounds.height) / opticalStrength * 255;
          field.data[pixel + 3] = 255;
        });
        context.putImageData(field, 0, 0);
        image.setAttribute('href', canvas.toDataURL());
        lastMap = now;
      }
      // The wide highlight and soft shadow remain visible on browsers without SVG backdrop filters.
      const inner = Math.max(0, front - band * .95);
      const light = Math.max(inner, front - band * .32);
      layer.style.backgroundImage = 'radial-gradient(ellipse ' + band + 'px ' + band * .76 + 'px at ' + x + 'px ' + y + 'px, transparent ' +
        inner + 'px, rgba(235, 248, 255,' + intensity * .12 + ') ' + light +
        'px, rgba(131, 163, 177,' + intensity * .08 + ') ' + (front + band * .27) +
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
