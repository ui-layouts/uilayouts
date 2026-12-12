'use client';

import { useEffect, useRef } from 'react';
import AiSparklesIcon from '@hugeicons/core-free-icons/AiSparklesIcon';
import { HugeiconsIcon } from '@hugeicons/react';
import { LIQUID_GLASS_FRAME, LiquidGlass } from './liquid-glass';
import { LiquidPageRipple } from './liquid-page-ripple';
import styles from './liquid-glass-notification.module.css';

function paintScreen(canvas: HTMLCanvasElement) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext('2d');
  if (!context) return;
  context.scale(scale, scale);

  const ground = context.createLinearGradient(0, 0, width, height);
  ground.addColorStop(0, '#7f2fe5');
  ground.addColorStop(0.43, '#e82677');
  ground.addColorStop(0.72, '#9e1859');
  ground.addColorStop(1, '#240d36');
  context.fillStyle = ground;
  context.fillRect(0, 0, width, height);

  function glow(x: number, y: number, radius: number, color: string) {
    const gradient = context!.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, color + '00');
    context!.fillStyle = gradient;
    context!.fillRect(0, 0, width, height);
  }

  glow(width * 0.86, height * 0.08, width * 0.65, '#ff613f');
  glow(width * 0.16, height * 0.53, width * 0.7, '#fb4eb6');
  glow(width * 0.04, height * 0.87, width * 0.44, '#6558f6');

  for (let row = 0; row < 5; row++) {
    context.beginPath();
    const y = height * (0.58 + row * 0.082);
    context.moveTo(-12, y);
    context.bezierCurveTo(width * 0.24, y - 66, width * 0.68, y + 62, width + 12, y - 26);
    context.strokeStyle = 'rgba(255, 224, 251, 0.14)';
    context.lineWidth = 1;
    context.stroke();
  }
  canvas.dispatchEvent(new Event(LIQUID_GLASS_FRAME));
}

const rest = 'rotateX(13deg) rotateY(-18deg) rotateZ(13deg)';

export interface LiquidGlassNotificationProps {
  title?: string;
  description?: string;
  className?: string;
}

export function LiquidGlassNotification({
  title = 'Signal received',
  description = 'Your relay is online',
  className,
}: LiquidGlassNotificationProps) {
  const wallpaper = useRef<HTMLCanvasElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const notice = useRef<HTMLButtonElement>(null);
  const bloom = useRef<HTMLSpanElement>(null);
  const motion = useRef<Animation[]>([]);

  useEffect(() => {
    const canvas = wallpaper.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => paintScreen(canvas));
    observer.observe(canvas);
    paintScreen(canvas);
    return () => {
      observer.disconnect();
      motion.current.forEach((animation) => animation.cancel());
    };
  }, []);

  function play() {
    const surface = screen.current?.firstElementChild;
    const device = plane.current;
    const card = notice.current?.parentElement;
    const light = bloom.current;
    if (!surface || !device || !card || !light || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const origin = card.getBoundingClientRect();
    surface.dispatchEvent(new MouseEvent('dblclick', {
      bubbles: true,
      clientX: origin.x + origin.width * 0.6,
      clientY: origin.y + origin.height * 0.58,
    }));
    motion.current.forEach((animation) => animation.cancel());
    const timing = { duration: 2050, easing: 'cubic-bezier(.22,.72,.22,1)' };
    motion.current = [
      light.animate([
        { opacity: 0, transform: 'scale(.89, .66)' },
        { opacity: 0.93, transform: 'scale(1, 1.5)', offset: 0.31 },
        { opacity: 0.52, transform: 'scale(1.04, 1.2)', offset: 0.65 },
        { opacity: 0, transform: 'scale(1.08, 1.04)' },
      ], timing),
      device.animate([
        { transform: rest },
        { transform: 'rotateX(6deg) rotateY(-8deg) rotateZ(6deg)', offset: 0.3 },
        { transform: 'rotateX(9deg) rotateY(-12deg) rotateZ(9deg)', offset: 0.62 },
        { transform: rest },
      ], timing),
      card.animate([
        { transform: 'translate3d(0,0,0)', filter: 'brightness(1)' },
        { transform: 'translate3d(0,-9px,28px) scale(1.055)', filter: 'brightness(1.2) drop-shadow(0 7px 15px #f552b8bd)', offset: 0.3 },
        { transform: 'translate3d(0,-5px,16px) scale(1.026)', filter: 'brightness(1.1) drop-shadow(0 4px 9px #f552b88c)', offset: 0.64 },
        { transform: 'translate3d(0,0,0)', filter: 'brightness(1)' },
      ], timing),
    ];
  }

  return (
    <section aria-label='Liquid Glass notification' className={className ? styles.stage + ' ' + className : styles.stage}>
      <div className={styles.camera}>
        <div className={styles.device} ref={plane}>
          <div className={styles.screen} ref={screen} aria-hidden='true'>
            <LiquidPageRipple tabIndex={-1} duration={1900} strength={110} dispersion={3.2} className={styles.waveSurface}>
              <canvas className={styles.wallpaper} ref={wallpaper} />
            </LiquidPageRipple>
          </div>
          <div className={styles.status} aria-hidden='true'>
            <span>Relay</span>
            <span className={styles.indicators}><i /><i /><i /></span>
          </div>
          <div className={styles.notification}>
            <span ref={bloom} className={styles.bloom} aria-hidden='true' />
            <LiquidGlass
              backdropCanvas={wallpaper}
              width='100%'
              height='100%'
              borderRadius='19px'
              bevel={0.29}
              refraction={1.85}
              frost={1.2}
              edgeHighlight={0.75}
              glowIntensity='none'
              shadowIntensity='none'
              aria-hidden='true'
            />
            <button ref={notice} type='button' onClick={play} className={styles.press} aria-label='Play notification ripple'>
              <span className={styles.icon}><HugeiconsIcon icon={AiSparklesIcon} size={23} aria-hidden='true' /></span>
              <span className={styles.message}><strong>{title}</strong><span>{description}</span></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
