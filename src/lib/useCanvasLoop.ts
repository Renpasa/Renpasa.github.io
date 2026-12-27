import { type RefObject, useCallback, useEffect, useEffectEvent, useRef } from "react";
import type { Ctx } from "./canvasKit";

export interface CanvasLoopOptions {
  /** Minimum ms between animation frames (e.g. 33 for ~30fps on slow ambient scenes). */
  minFrameMs?: number;
  /** Maximum devicePixelRatio cap (defaults to 2; 1.5 saves ~44% fill rate on full-bleed canvases). */
  maxDpr?: number;
  /** Pause rAF painting briefly during active window scroll so scrolling stays locked at 60–120fps. */
  pauseOnScroll?: boolean;
}

/**
 * Sizes a 2D canvas to its box and calls `onFrame` once per animation frame
 * while `playing` and on screen. Pausing stops the loop without clearing or
 * resizing the canvas, so the exact current frame remains frozen on screen.
 */
export function useCanvasLoop(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  playing: boolean,
  onFrame: (ctx: Ctx, w: number, h: number, dt: number) => void,
  options?: CanvasLoopOptions,
) {
  const paintFrame = useEffectEvent(onFrame);
  const playingRef = useRef(playing);
  const syncRef = useRef<(() => void) | null>(null);
  const repaintRef = useRef<(() => void) | null>(null);
  const minFrameMs = options?.minFrameMs ?? 0;
  const maxDpr = options?.maxDpr ?? 2;
  const pauseOnScroll = options?.pauseOnScroll ?? false;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    let scale = 1;
    let frameId = 0;
    let last = 0;
    let visible = true;
    let scrolling = false;
    let scrollTimer = 0;
    let hasPainted = false;

    const paint = (dt: number) => {
      if (w === 0 || h === 0) return;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, w, h);
      paintFrame(ctx, w, h, dt);
      hasPainted = true;
    };

    const tick = (now: number) => {
      if (!playingRef.current || !visible || scrolling) {
        frameId = 0;
        return;
      }
      const elapsedMs = now - last;
      if (minFrameMs > 0 && elapsedMs < minFrameMs) {
        frameId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(elapsedMs / 1000, 0.05);
      last = now;
      paint(dt);
      frameId = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (frameId !== 0) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const syncLoop = () => {
      if (!playingRef.current || !visible || scrolling) {
        stop();
        // Never wipe the canvas on pause; only draw a still if nothing was painted yet.
        if (!hasPainted && w > 0 && h > 0) paint(0);
      } else if (frameId === 0) {
        last = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (!scrolling) {
        scrolling = true;
        stop();
      }
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        syncLoop();
      }, 120);
    };

    const sizeCanvas = () => {
      const nextW = canvas.clientWidth;
      const nextH = canvas.clientHeight;
      if (nextW === 0 || nextH === 0) return;
      const nextScale = Math.min(window.devicePixelRatio || 1, maxDpr);
      const nextPixelW = Math.round(nextW * nextScale);
      const nextPixelH = Math.round(nextH * nextScale);
      const changed =
        nextW !== w ||
        nextH !== h ||
        canvas.width !== nextPixelW ||
        canvas.height !== nextPixelH;
      w = nextW;
      h = nextH;
      scale = nextScale;
      if (canvas.width !== nextPixelW || canvas.height !== nextPixelH) {
        canvas.width = nextPixelW;
        canvas.height = nextPixelH;
      }
      if (changed || !hasPainted) paint(0);
    };

    sizeCanvas();
    const resize = new ResizeObserver(sizeCanvas);
    resize.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncLoop();
    });
    visibility.observe(canvas);

    syncRef.current = syncLoop;
    repaintRef.current = () => {
      if (w === 0 || h === 0) sizeCanvas();
      else paint(0);
    };

    if (pauseOnScroll) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    syncLoop();

    return () => {
      stop();
      window.clearTimeout(scrollTimer);
      if (pauseOnScroll) {
        window.removeEventListener("scroll", onScroll);
      }
      resize.disconnect();
      visibility.disconnect();
      syncRef.current = null;
      repaintRef.current = null;
    };
  }, [canvasRef, minFrameMs, maxDpr, pauseOnScroll]);

  useEffect(() => {
    playingRef.current = playing;
    syncRef.current?.();
  }, [playing]);

  return useCallback(() => repaintRef.current?.(), []);
}
