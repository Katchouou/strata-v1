"use client";

import { useEffect, useRef } from "react";

/**
 * Port of nor.ma's "tilt" globe: a dark wireframe sphere with a blue position dot and a
 * heading beam. On desktop the pointer steers it: yaw/pitch follow the cursor inside the
 * card and the beam points at the cursor; leaving the card eases it back to rest.
 */

const DEG = Math.PI / 180;
const BLUE = [61, 139, 253];

type P3 = { x: number; y: number; z: number };
type LatLon = { lat: number; lon: number };

const MERIDIANS: LatLon[][] = [];
for (let lon = 0; lon < 360; lon += 10) {
  const line: LatLon[] = [];
  for (let lat = -90; lat <= 90; lat += 2) line.push({ lat, lon });
  MERIDIANS.push(line);
}
const PARALLELS: LatLon[][] = [];
for (let lat = -80; lat <= 80; lat += 10) {
  const line: LatLon[] = [];
  for (let lon = 0; lon <= 360; lon += 2) line.push({ lat, lon });
  PARALLELS.push(line);
}

function project(lat: number, lon: number, yaw: number, pitch: number): P3 {
  const la = lat * DEG;
  const lo = (lon - yaw) * DEG;
  const p = pitch * DEG;
  const cl = Math.cos(la);
  const sl = Math.sin(la);
  const co = Math.cos(lo);
  const cp = Math.cos(p);
  const sp = Math.sin(p);
  return { x: cl * Math.sin(lo), y: cp * sl - sp * cl * co, z: sp * sl + cp * cl * co };
}

/** Point where a segment crosses the visible horizon (z = 0), pushed onto the rim. */
function horizon(a: P3, b: P3): P3 {
  const t = b.z / (b.z - a.z);
  const x = b.x + (a.x - b.x) * t;
  const y = b.y + (a.y - b.y) * t;
  const len = Math.hypot(x, y) || 1;
  return { x: x / len, y: y / len, z: 0 };
}

function strokeLine(ctx: CanvasRenderingContext2D, pts: P3[], cx: number, cy: number, R: number) {
  ctx.beginPath();
  let drawing = false;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const prev = pts[i - 1];
    if (p.z >= 0) {
      if (drawing) ctx.lineTo(cx + p.x * R, cy - p.y * R);
      else {
        if (prev && prev.z < 0) {
          const h = horizon(prev, p);
          ctx.moveTo(cx + h.x * R, cy - h.y * R);
          ctx.lineTo(cx + p.x * R, cy - p.y * R);
        } else ctx.moveTo(cx + p.x * R, cy - p.y * R);
        drawing = true;
      }
    } else if (drawing) {
      const h = horizon(p, prev);
      ctx.lineTo(cx + h.x * R, cy - h.y * R);
      drawing = false;
    }
  }
  ctx.stroke();
}

const lerpAngle = (from: number, to: number, t: number) => (((from + ((((to - from) % 360) + 540) % 360 - 180) * t) % 360) + 360) % 360;

function layout(w: number, h: number) {
  if (w / h < 0.9) return { cx: w / 2, cy: 0.2 * h, R: 0.72 * h, dotD: Math.min(0.14 * w, 60), dot: { lat: 32, lon: -5 } };
  const R = 1.45 * h;
  return { cx: w / 2, cy: 0.9 * h - R, R, dotD: Math.min(0.05 * w, 76), dot: { lat: -4.5, lon: -12.3 } };
}

export function GlobeCanvas({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const s = { yaw: 0, pitch: 30, tYaw: 0, tPitch: 0, heading: 141, tHeading: 141, lastT: 0, dot: null as null | { x: number; y: number } };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let pointer: { x: number; y: number } | null = null;
    const steer = () => {
      if (!pointer) return;
      const r = wrap.getBoundingClientRect();
      if (!(pointer.x >= r.left && pointer.x <= r.right && pointer.y >= r.top && pointer.y <= r.bottom)) {
        s.tYaw = 0;
        s.tPitch = 0;
        s.tHeading = 141;
        return;
      }
      s.tYaw = ((pointer.x - r.left) / r.width - 0.5) * 30;
      s.tPitch = -(((pointer.y - r.top) / r.height - 0.5) * 18);
      if (s.dot) s.tHeading = Math.atan2(pointer.y - r.top - s.dot.y, pointer.x - r.left - s.dot.x) / DEG;
    };
    const onMove = (e: MouseEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      steer();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", steer, { passive: true });

    let raf = 0;
    let running = false;
    const frame = (t: number) => {
      const dt = s.lastT ? Math.min(48, t - s.lastT) : 16.7;
      s.lastT = t;
      const k = dt / 16.7;
      const ease = reduced ? 1 : 0.08 * k;
      s.yaw += (s.tYaw - s.yaw) * ease;
      s.pitch += (30 + s.tPitch - s.pitch) * ease;
      s.heading = lerpAngle(s.heading, s.tHeading, reduced ? 1 : 0.1 * k);

      const { cx, cy, R, dotD, dot } = layout(w, h);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);
      ctx.save();

      ctx.fillStyle = "#2c2c2e";
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = "#3a3a3c";
      ctx.lineWidth = dpr > 1.5 ? 0.75 : 1;
      ctx.lineJoin = "round";
      for (const line of MERIDIANS) strokeLine(ctx, line.map((p) => project(p.lat, p.lon, s.yaw, s.pitch)), cx, cy, R);
      for (const line of PARALLELS) strokeLine(ctx, line.map((p) => project(p.lat, p.lon, s.yaw, s.pitch)), cx, cy, R);
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, 2 * Math.PI);
      ctx.stroke();

      const d = project(dot.lat, dot.lon, s.yaw, s.pitch);
      if (d.z > 0) {
        const x = cx + d.x * R;
        const y = cy - d.y * R;
        s.dot = { x, y };
        const rgba = (a: number) => `rgba(${BLUE[0]},${BLUE[1]},${BLUE[2]},${a})`;
        const heading = s.heading * DEG;
        const reach = 2.5 * dotD;
        const spread = 17 * DEG;
        const falloff = (v: number) => (v < 0.55 ? 1 : Math.cos(((v - 0.55) / 0.45) * (Math.PI / 2)) ** 2);
        const grad = ctx.createRadialGradient(x, y, 0.2 * dotD, x, y, reach);
        grad.addColorStop(0, rgba(1));
        grad.addColorStop(0.45, rgba(0.6));
        grad.addColorStop(1, rgba(0));
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, 2 * Math.PI);
        ctx.clip();
        ctx.fillStyle = grad;
        for (let i = 0; i < 28; i++) {
          const n = 1 - i / 28;
          ctx.globalAlpha = 0.6 * (falloff(1 - (i + 1) / 28) - falloff(n));
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.arc(x, y, reach, heading - spread * n, heading + spread * n);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,0.5)";
        ctx.shadowBlur = 0.28 * dotD;
        ctx.shadowOffsetY = 0.06 * dotD;
        ctx.fillStyle = "rgba(214,214,218,0.97)";
        ctx.beginPath();
        ctx.arc(x, y, dotD / 2, 0, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = rgba(1);
        ctx.beginPath();
        ctx.arc(x, y, 0.29 * dotD, 0, 2 * Math.PI);
        ctx.fill();
      } else s.dot = null;

      ctx.restore();
      raf = running ? requestAnimationFrame(frame) : 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting;
        if (running && !raf) {
          s.lastT = 0;
          raf = requestAnimationFrame(frame);
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", steer);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`overflow-hidden bg-black ${className ?? ""}`}>
      <canvas ref={canvasRef} className="absolute inset-0 block" />
    </div>
  );
}
