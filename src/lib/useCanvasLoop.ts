import { type RefObject, useCallback, useEffect, useEffectEvent, useRef } from "react";
import type { Ctx } from "./canvasKit";

/**
 * Sizes a 2D canvas to its box and calls `onFrame` once per animation frame
 * while `playing` and on screen. Pausing stops the loop without clearing or
 * resizing the canvas, so the exact current frame remains frozen on screen.
 */
export function useCanvasLoop(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  playing: boolean,
  onFrame: (ctx: Ctx, w: number, h: number, dt: number) => void,
) {
  const paintFrame = useEffectEvent(onFrame);
  const playingRef = useRef(playing);
  const syncRef = useRef<(() => void) | null>(null);
  const repaintRef = useRef<(() => void) | null>(null);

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
    let hasPainted = false;

    const paint = (dt: number) => {
      if (w === 0 || h === 0) return;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, w, h);
      paintFrame(ctx, w, h, dt);
      hasPainted = true;
    };

    const tick = (now: number) => {
      if (!playingRef.current || !visible) {
        frameId = 0;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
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
      if (!playingRef.current || !visible) {
        stop();
        // Never wipe the canvas on pause; only draw a still if nothing was painted yet.
        if (!hasPainted && w > 0 && h > 0) paint(0);
      } else if (frameId === 0) {
        last = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    };

    const sizeCanvas = () => {
      const nextW = canvas.clientWidth;
      const nextH = canvas.clientHeight;
      if (nextW === 0 || nextH === 0) return;
      const nextScale = Math.min(window.devicePixelRatio || 1, 2);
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

    syncLoop();

    return () => {
      stop();
      resize.disconnect();
      visibility.disconnect();
      syncRef.current = null;
      repaintRef.current = null;
    };
  }, [canvasRef]);

  useEffect(() => {
    playingRef.current = playing;
    syncRef.current?.();
  }, [playing]);

  return useCallback(() => repaintRef.current?.(), []);
}
