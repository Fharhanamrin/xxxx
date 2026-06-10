"use client";

import { useEffect } from "react";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export default function FlowScene() {
  useEffect(() => {
    const root = document.documentElement;
    const scrollScene = document.getElementById("scrollScene");
    const sceneZoom = document.getElementById("sceneZoom");
    if (!scrollScene || !sceneZoom) return;

    let current = 0;
    let target = 0;
    let rafId = null;

    function readProgress() {
      const rect = scrollScene.getBoundingClientRect();
      const scrollable = Math.max(1, scrollScene.offsetHeight - window.innerHeight);
      target = clamp(-rect.top / scrollable);
    }

    function render() {
      current += (target - current) * 0.085;
      const p = current;

      const focus = smoothstep(0.0, 0.72, p);
      const dive = smoothstep(0.58, 1.0, p);

      const scale = lerp(1, 2.35, focus) + lerp(0, 3.55, dive);
      const tx = lerp(0, -25, focus) + lerp(0, -23, dive);
      const ty = lerp(0, -2.4, focus) + lerp(0, -10, dive);

      sceneZoom.style.transform = `translate3d(${tx}vw, ${ty}vh, 0) scale(${scale})`;

      const blankOpacity = smoothstep(0.34, 0.88, p);
      const blankScale = lerp(0.64, 4.2, smoothstep(0.38, 1.0, p));
      const exitOpacity = smoothstep(0.9, 1.0, p);
      const flowOpacity = lerp(1, 0.18, smoothstep(0.55, 0.96, p));
      const brightness = lerp(1, 1.24, smoothstep(0.44, 1.0, p));
      const blur = lerp(0, 1.4, smoothstep(0.78, 1.0, p));

      if (p > 0.88) {
        document.getElementById("flowTwoShell")?.classList.add("is-visible");
      }

      root.style.setProperty("--blank-opacity", blankOpacity.toFixed(3));
      root.style.setProperty("--blank-scale", blankScale.toFixed(3));
      root.style.setProperty("--exit-opacity", exitOpacity.toFixed(3));
      root.style.setProperty("--flow-opacity", flowOpacity.toFixed(3));
      root.style.setProperty("--scene-brightness", brightness.toFixed(3));
      root.style.setProperty("--scene-blur", `${blur.toFixed(2)}px`);

      rafId = requestAnimationFrame(render);
    }

    function start() {
      readProgress();
      if (!rafId) rafId = requestAnimationFrame(render);
    }

    window.addEventListener("scroll", readProgress, { passive: true });
    window.addEventListener("resize", readProgress);
    window.addEventListener("load", start);
    start();

    return () => {
      window.removeEventListener("scroll", readProgress);
      window.removeEventListener("resize", readProgress);
      window.removeEventListener("load", start);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <main
      id="scrollScene"
      className="flow-one-shell scroll-scene"
      aria-label="Masterprompt flow scroll zoom trigger"
    >
      <section className="stage" aria-hidden="false">
        <div id="sceneZoom" className="scene-zoom">
          <img
            className="source-image"
            alt="Masterprompt workflow background"
            src="/workflow-background.png"
          />
          <div className="white-film-grade" aria-hidden="true"></div>

          <div className="flow-layer" aria-hidden="true">
            <div className="ambient-pulse"></div>
            <div className="top-flow"></div>
            <div className="bottom-flow"></div>

            <div className="card-glow card-1"></div>
            <div className="card-glow card-2"></div>
            <div className="card-glow card-3"></div>
            <div className="card-glow card-4"></div>
            <div className="card-glow card-5"></div>

            <div className="panel-glow panel-builder"></div>
            <div className="panel-glow panel-library"></div>
            <div className="panel-glow panel-processing"></div>

            <div className="data-spark spark-1"></div>
            <div className="data-spark spark-2"></div>
            <div className="data-spark spark-3"></div>
            <div className="data-spark spark-4"></div>
            <div className="data-spark spark-5"></div>
          </div>

          <div className="workflow-white-blank" aria-hidden="true"></div>
          <div className="readability-vignette" aria-hidden="true"></div>
        </div>

        <div className="white-exit" aria-hidden="true"></div>
        <div className="scroll-hint" aria-hidden="true">
          Scroll untuk zoom ke workflow
        </div>
      </section>
    </main>
  );
}
