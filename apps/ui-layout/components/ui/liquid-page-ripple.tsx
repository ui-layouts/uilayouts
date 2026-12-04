'use client';

import {
  type ComponentPropsWithoutRef,
  useEffect,
  useId,
  useRef,
} from 'react';

interface LiquidPageRippleProps extends ComponentPropsWithoutRef<'div'> {
  /** Time for the wave to cross the surface, in milliseconds. */
  duration?: number;
  /** Peak refraction range, in CSS pixels. */
  strength?: number;
}

const clampUnit = (value: number) => Math.min(1, Math.max(0, value));

export function LiquidPageRipple({
  children,
  duration = 2700,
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

  function stop() {
    if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    frame.current = null;
    overlay.current?.removeAttribute('data-rippling');
    if (overlay.current) overlay.current.style.visibility = 'hidden';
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

  function ripple(clientX: number, clientY: number) {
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
    const band = Math.min(170, Math.max(65, Math.min(bounds.width, bounds.height) * .24));
    const distance = Math.hypot(Math.max(x, bounds.width - x), Math.max(y, bounds.height - y)) + band * 2;
    const opticalStrength = Number.isFinite(strength) ? Math.max(0, Math.min(140, strength)) : 72;
    const travelTime = Number.isFinite(duration) ? Math.max(120, duration) : 2700;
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
      const radius = Math.hypot(dx, dy);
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

      const front = distance * progress ** 1.13;
      const intensity = Math.min(1, progress * 12) * (1 - progress ** 3);
      if (context && field && now - lastMap >= 30) {
        // The height profile's slope bends the sampling ray, as in Liquid Glass.
        samples.forEach(({ radius, nx, ny }, index) => {
          const phase = (radius - front) / band;
          const slope = -1.414 * phase * Math.exp(-phase * phase);
          const angle = Math.asin(Math.max(-.88, Math.min(.88, slope * 1.9)));
          const ray = Math.tan(angle - Math.asin(Math.sin(angle) / 1.48)) * intensity;
          const pixel = index * 4;
          field.data[pixel] = 127.5 + nx * ray * 255;
          field.data[pixel + 1] = 127.5 + ny * ray * 255;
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
        if (!event.defaultPrevented) ripple(event.clientX, event.clientY);
      }}
      onKeyDown={event => {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.target !== event.currentTarget || event.key !== 'Enter' || event.repeat) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        ripple(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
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
        aria-hidden='true'
        style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', visibility: 'hidden' }}
      />
    </div>
  );
}
