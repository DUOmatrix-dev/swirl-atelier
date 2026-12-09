import React, { useEffect, useRef, useState } from 'react';
import { MotionValue, motion, useMotionValueEvent, useReducedMotion, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STAGE_1_CAROUSEL, STAGE_IMAGES } from '../data/swirlCatalog';

interface HeroCanvasStageProps {
  scrollProgress: MotionValue<number>;
  activeCarouselIndex: number;
  onPrevCarousel: () => void;
  onNextCarousel: () => void;
  onSelectCarousel: (index: number) => void;
  onInspectVariant: (productId: string) => void;
}

interface CrumbParticle {
  xRatio: number;
  yRatio: number;
  radius: number;
  speed: number;
  phase: number;
  rotation: number;
  kind: 'crumb' | 'glaze' | 'gold';
}

const PARTICLES: CrumbParticle[] = [
  { xRatio: 0.2, yRatio: 0.72, radius: 3.2, speed: 0.7, phase: 0.4, rotation: 0.2, kind: 'crumb' },
  { xRatio: 0.78, yRatio: 0.68, radius: 4.1, speed: 0.55, phase: 1.8, rotation: 1.1, kind: 'crumb' },
  { xRatio: 0.34, yRatio: 0.81, radius: 2.6, speed: 0.9, phase: 2.9, rotation: 2.2, kind: 'crumb' },
  { xRatio: 0.67, yRatio: 0.78, radius: 3.0, speed: 0.65, phase: 3.7, rotation: 0.7, kind: 'crumb' },
  { xRatio: 0.16, yRatio: 0.48, radius: 2.2, speed: 0.45, phase: 4.4, rotation: 1.6, kind: 'crumb' },
  { xRatio: 0.84, yRatio: 0.44, radius: 2.4, speed: 0.5, phase: 5.2, rotation: 2.7, kind: 'crumb' },
  { xRatio: 0.46, yRatio: 0.16, radius: 2.3, speed: 0.85, phase: 0.9, rotation: 0, kind: 'glaze' },
  { xRatio: 0.53, yRatio: 0.24, radius: 1.9, speed: 1.05, phase: 2.1, rotation: 0, kind: 'glaze' },
  { xRatio: 0.49, yRatio: 0.31, radius: 2.7, speed: 0.75, phase: 3.5, rotation: 0, kind: 'glaze' },
  { xRatio: 0.27, yRatio: 0.26, radius: 2.2, speed: 0.6, phase: 1.2, rotation: 0.4, kind: 'gold' },
  { xRatio: 0.74, yRatio: 0.29, radius: 2.5, speed: 0.55, phase: 4.1, rotation: 1.9, kind: 'gold' },
  { xRatio: 0.61, yRatio: 0.77, radius: 2.0, speed: 0.7, phase: 2.6, rotation: 0.8, kind: 'gold' },
];

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  scale: number,
  offsetY: number,
  alpha: number
) {
  if (!img.complete || img.naturalWidth === 0 || alpha <= 0.005) return;

  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = width / height;

  let drawW = width;
  let drawH = height;
  if (imgRatio > boxRatio) {
    drawH = height;
    drawW = height * imgRatio;
  } else {
    drawW = width;
    drawH = width / imgRatio;
  }

  drawW *= scale;
  drawH *= scale;

  const dx = (width - drawW) / 2;
  const dy = (height - drawH) / 2 + offsetY;

  ctx.drawImage(img, dx, dy, drawW, drawH);
  ctx.restore();
}

export const HeroCanvasStage: React.FC<HeroCanvasStageProps> = ({
  scrollProgress,
  activeCarouselIndex,
  onPrevCarousel,
  onNextCarousel,
  onSelectCarousel,
  onInspectVariant,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const progressRef = useRef(0);
  const carouselIndexRef = useRef(activeCarouselIndex);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const [imagesReady, setImagesReady] = useState(false);

  const stage1ControlsOpacity = useTransform(scrollProgress, [0, 0.24, 0.34], [1, 1, 0]);
  const stageIndicatorText = useTransform(scrollProgress, (v) => {
    if (v < 0.36) return 'Stage 01 · Laminated Brioche';
    if (v < 0.72) return 'Stage 02 · Warm Vanilla Bean Glaze';
    return 'Stage 03 · Keepsake Gift Presentation';
  });

  const [stageLabel, setStageLabel] = useState('Stage 01 · Laminated Brioche');

  useMotionValueEvent(stageIndicatorText, 'change', (latest) => {
    setStageLabel(latest);
  });

  useMotionValueEvent(scrollProgress, 'change', (latest) => {
    progressRef.current = latest;
  });

  useEffect(() => {
    carouselIndexRef.current = activeCarouselIndex;
  }, [activeCarouselIndex]);

  // Preload all studio assets for zero-flicker canvas frame scrubbing
  useEffect(() => {
    const urls = Array.from(
      new Set([
        STAGE_IMAGES.goldenRoll,
        STAGE_IMAGES.vanillaGlaze,
        STAGE_IMAGES.keepsakeBox,
        ...STAGE_1_CAROUSEL.map((v) => v.image),
      ])
    );

    let loadedCount = 0;
    const map: Record<string, HTMLImageElement> = {};

    urls.forEach((url) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        loadedCount += 1;
        if (loadedCount >= 3) {
          setImagesReady(true);
        }
      };
      img.onerror = () => {
        loadedCount += 1;
      };
      img.src = url;
      map[url] = img;
    });

    imagesRef.current = map;
  }, []);

  // Canvas animation & scroll-scrubbing frame loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const startTime = performance.now();

    const syncDimensions = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.floor(rect.width * dpr));
      const targetH = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      return { width: rect.width, height: rect.height, dpr };
    };

    const renderFrame = (now: number) => {
      const { width, height, dpr } = syncDimensions();
      const elapsed = (now - startTime) * 0.001;
      const p = progressRef.current;

      // Smooth pointer parallax
      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.08;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Compute continuous stage weights across 0 -> 1
      // Stage 1: 0.00 - 0.34, Blend 1->2: 0.30 - 0.46, Stage 2: 0.42 - 0.68, Blend 2->3: 0.64 - 0.80, Stage 3: 0.76 - 1.00
      const w2In = Math.max(0, Math.min(1, (p - 0.28) / 0.16));
      const w3In = Math.max(0, Math.min(1, (p - 0.64) / 0.16));

      const stage1Alpha = 1 - w2In;
      const stage2Alpha = w2In * (1 - w3In);
      const stage3Alpha = w3In;

      const levitation = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.45) * 6 * stage1Alpha;
      const parallaxX = prefersReducedMotion ? 0 : pointerRef.current.x * 10;
      const parallaxY = prefersReducedMotion ? 0 : pointerRef.current.y * 8;

      const activeVariant = STAGE_1_CAROUSEL[carouselIndexRef.current] ?? STAGE_1_CAROUSEL[0];
      const img1 = imagesRef.current[activeVariant.image];
      const img2 = imagesRef.current[STAGE_IMAGES.vanillaGlaze];
      const img3 = imagesRef.current[STAGE_IMAGES.keepsakeBox];

      // Draw soft rounded clipping frame
      const cornerRadius = 28;
      ctx.beginPath();
      ctx.roundRect(0, 0, width, height, cornerRadius);
      ctx.clip();

      // Stage 1 Layer: Floating artisanal cinnamon roll
      if (img1 && stage1Alpha > 0.01) {
        const scale1 = 1.04 - p * 0.06;
        ctx.save();
        ctx.translate(parallaxX * 0.6, levitation + parallaxY * 0.6);
        drawCoverImage(ctx, img1, width, height, scale1, 0, stage1Alpha);
        ctx.restore();
      }

      // Stage 2 Layer: Warm Madagascar vanilla bean glaze pour
      if (img2 && stage2Alpha > 0.01) {
        const glazeProgress = Math.max(0, Math.min(1, (p - 0.28) / 0.36));
        const scale2 = 1.08 - glazeProgress * 0.06;
        const offset2 = (1 - glazeProgress) * 14;
        ctx.save();
        ctx.translate(parallaxX * 0.45, parallaxY * 0.45);
        drawCoverImage(ctx, img2, width, height, scale2, offset2, stage2Alpha);

        // Scroll-linked silky cream glaze sheen overlay descending over spiral
        const streamProgress = Math.max(0, Math.min(1, (p - 0.3) / 0.28));
        const streamGrad = ctx.createLinearGradient(0, 0, 0, height * 0.65);
        streamGrad.addColorStop(0, `rgba(251, 249, 245, ${0.28 * stage2Alpha * (1 - streamProgress * 0.5)})`);
        streamGrad.addColorStop(0.5, `rgba(246, 238, 224, ${0.14 * stage2Alpha})`);
        streamGrad.addColorStop(1, 'rgba(246, 238, 224, 0)');
        ctx.fillStyle = streamGrad;
        ctx.fillRect(0, 0, width, height * (0.25 + streamProgress * 0.45));
        ctx.restore();
      }

      // Stage 3 Layer: Salted amber caramel, Georgia pecans & matte-black keepsake box
      if (img3 && stage3Alpha > 0.01) {
        const boxProgress = Math.max(0, Math.min(1, (p - 0.64) / 0.26));
        const scale3 = 1.07 - boxProgress * 0.06;
        ctx.save();
        ctx.translate(parallaxX * 0.35, parallaxY * 0.35);
        drawCoverImage(ctx, img3, width, height, scale3, (1 - boxProgress) * 12, stage3Alpha);

        // Subtle warm amber rim vignette on Dark Obsidian
        const vignette = ctx.createRadialGradient(
          width * 0.5,
          height * 0.48,
          width * 0.24,
          width * 0.5,
          height * 0.5,
          width * 0.72
        );
        vignette.addColorStop(0, 'rgba(214, 197, 179, 0)');
        vignette.addColorStop(1, `rgba(20, 17, 15, ${0.34 * stage3Alpha})`);
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      // Animated delicate crumbs / glaze specks / gold dust particles
      if (!prefersReducedMotion) {
        PARTICLES.forEach((pt) => {
          if (pt.kind === 'crumb' && stage1Alpha > 0.15) {
            const floatY = Math.sin(elapsed * pt.speed + pt.phase) * 7;
            const px = pt.xRatio * width + parallaxX * 1.1;
            const py = pt.yRatio * height + floatY + parallaxY * 1.1;
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(pt.rotation + elapsed * 0.15);
            ctx.globalAlpha = 0.65 * stage1Alpha;
            ctx.fillStyle = '#9C6233';
            ctx.beginPath();
            ctx.ellipse(0, 0, pt.radius * 1.2, pt.radius * 0.75, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          if (pt.kind === 'glaze' && stage2Alpha > 0.2) {
            const drop = ((elapsed * pt.speed * 18 + pt.phase * 20) % 90);
            const px = pt.xRatio * width + parallaxX * 0.5;
            const py = pt.yRatio * height + drop;
            ctx.save();
            ctx.globalAlpha = 0.5 * stage2Alpha * (1 - drop / 90);
            ctx.fillStyle = '#FFFDF8';
            ctx.beginPath();
            ctx.arc(px, py, pt.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          if (pt.kind === 'gold' && stage3Alpha > 0.2) {
            const shimmer = 0.35 + 0.45 * Math.sin(elapsed * 1.8 + pt.phase);
            const px = pt.xRatio * width + parallaxX * 0.4;
            const py = pt.yRatio * height + Math.cos(elapsed * pt.speed + pt.phase) * 5;
            ctx.save();
            ctx.globalAlpha = shimmer * stage3Alpha;
            ctx.fillStyle = '#D6C5B3';
            ctx.beginPath();
            ctx.arc(px, py, pt.radius * 0.85, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        });
      }

      ctx.restore();
      animId = window.requestAnimationFrame(renderFrame);
    };

    animId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(animId);
  }, [prefersReducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerRef.current.targetX = nx * 2;
    pointerRef.current.targetY = ny * 2;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  const activeVariant = STAGE_1_CAROUSEL[activeCarouselIndex] ?? STAGE_1_CAROUSEL[0];

  return (
    <div className="w-full max-w-[560px] mx-auto flex flex-col items-center">
      {/* Stage Canvas Viewport */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full aspect-square rounded-[28px] overflow-hidden shadow-[0_32px_72px_-24px_rgba(20,17,15,0.28)] bg-[#EDE4D8]"
      >
        {/* Instant crisp image fallback behind canvas */}
        <img
          src={activeVariant.image}
          alt={activeVariant.title}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            imagesReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />

        <canvas
          ref={canvasRef}
          aria-label="Interactive scroll-linked cinnamon roll visual stage"
          className="relative z-10 w-full h-full block"
        />

        {/* Subtle editorial caption tag at top-left of visual stage */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
          <span className="text-[11px] uppercase tracking-[0.16em] font-medium px-3 py-1.5 rounded-full backdrop-blur-md bg-[#14110F]/65 text-[#FBF9F5]">
            {stageLabel}
          </span>
        </div>

        {/* Left / Right Carousel Arrows (Active during Stage 1) */}
        <motion.div
          style={{ opacity: stage1ControlsOpacity }}
          className="absolute inset-x-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between pointer-events-none"
        >
          <button
            type="button"
            onClick={onPrevCarousel}
            aria-label="Previous pastry preview"
            className="pointer-events-auto w-11 h-11 rounded-full bg-[#FBF9F5]/90 hover:bg-[#FBF9F5] text-[#1A1412] border border-[#1A1412]/12 shadow-md flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1412]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onNextCarousel}
            aria-label="Next pastry preview"
            className="pointer-events-auto w-11 h-11 rounded-full bg-[#FBF9F5]/90 hover:bg-[#FBF9F5] text-[#1A1412] border border-[#1A1412]/12 shadow-md flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1412]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      {/* 4-Dot Pagination Indicator & Active Variant Metadata below Visual Stage */}
      <motion.div
        style={{ opacity: stage1ControlsOpacity }}
        className="w-full mt-5 flex flex-col items-center gap-3 text-center"
      >
        <div className="flex items-center gap-2.5" role="tablist" aria-label="Pastry showcase slides">
          {STAGE_1_CAROUSEL.map((variant, idx) => {
            const isActive = idx === activeCarouselIndex;
            return (
              <button
                key={variant.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Select ${variant.title}`}
                onClick={() => onSelectCarousel(idx)}
                className="p-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1412] rounded-full"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-[#1A1412]'
                      : 'w-2 bg-[#1A1412]/25 hover:bg-[#1A1412]/50'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#5C534E]">
          <span className="font-medium text-[#1A1412]">{activeVariant.title}</span>
          <span aria-hidden="true">·</span>
          <span>{activeVariant.note}</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onInspectVariant(activeVariant.productId)}
            className="underline underline-offset-4 text-[#1A1412] hover:opacity-75 transition-opacity cursor-pointer"
          >
            Configure
          </button>
        </div>
      </motion.div>
    </div>
  );
};
