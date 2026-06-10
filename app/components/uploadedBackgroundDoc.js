// Standalone HTML document rendered inside the uploaded background iframe via srcdoc.
// Kept as a self-contained document (own <style>/animations) to match the original 1:1.
export const uploadedBackgroundDoc = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Masterprompt — Layered Flow Motion Background</title>
  <meta name="description" content="Flow motion CSS diterapkan langsung di atas image background Masterprompt tanpa memisahkan elemen lingkungan dari background." />

  <style>
    :root {
      --black: #030711;
      --white: #ffffff;
      --film-white: rgba(255, 255, 255, .68);
      --film-soft: rgba(255, 255, 255, .28);
      --gloss-black: rgba(2, 4, 7, .72);
      --gloss-edge: rgba(255, 255, 255, .70);
      --glow-white: rgba(255, 255, 255, .92);
      --glow-blue: rgba(130, 184, 255, .55);
    }

    * {
      box-sizing: border-box;
    }

    html,
    body {
      margin: 0;
      min-height: 100%;
      background: #f5f7f8;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      overflow: hidden;
    }

    .stage {
      position: relative;
      width: 100vw;
      height: 100vh;
      overflow: hidden;
      isolation: isolate;
      background:
        radial-gradient(circle at 76% 38%, rgba(255,255,255,.9), rgba(246,248,249,.78) 36%, rgba(225,228,230,.52) 100%),
        linear-gradient(90deg, #f8fafb 0%, #eef1f2 48%, #fafafa 100%);
    }

    /*
      LAYERING:
      Image tetap menjadi background utama.
      Motion CSS ditempel sebagai lapisan highlight di atas area workflow saja.
      Area environment seperti pot, meja, buku, pulpen, dan gelas tidak dibuat sebagai layer terpisah.
    */
    .scene-plane {
      position: absolute;
      inset: -1.2%;
      z-index: 1;
      overflow: hidden;
      animation: cameraDrift 18s ease-in-out infinite alternate;
      transform-origin: center center;
      will-change: transform, filter;
    }

    .source-image {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center center;
      z-index: 1;
      user-select: none;
      pointer-events: none;
    }

    .film-white-gradient {
      position: absolute;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      background:
        radial-gradient(circle at 72% 31%, rgba(255,255,255,.72) 0%, rgba(255,255,255,.20) 34%, transparent 58%),
        linear-gradient(90deg, rgba(255,255,255,.08) 0%, rgba(255,255,255,.18) 42%, rgba(255,255,255,.42) 100%);
      mix-blend-mode: soft-light;
      opacity: .74;
    }

    .flow-layer {
      position: absolute;
      inset: 0;
      z-index: 3;
      pointer-events: none;
      mix-blend-mode: screen;
      opacity: .82;
      /* Masking khusus workflow agar pot kiri, meja/buku, dan gelas kanan tetap background biasa. */
      clip-path: polygon(40% 8%, 99% 8%, 99% 76%, 40% 76%);
    }

    .ambient-pulse {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 62% 24%, rgba(255,255,255,.70), transparent 17%),
        radial-gradient(circle at 72% 42%, rgba(130,184,255,.34), transparent 22%),
        radial-gradient(circle at 86% 50%, rgba(255,255,255,.50), transparent 18%);
      opacity: .44;
      filter: blur(15px);
      animation: ambientPulse 7s ease-in-out infinite;
    }

    .top-flow {
      position: absolute;
      left: 42.6%;
      top: 17.5%;
      width: 54.2%;
      height: 22.8%;
      border-radius: 30px;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(255,255,255,0) 16%,
        rgba(255,255,255,.28) 22%,
        rgba(255,255,255,.96) 27%,
        rgba(130,184,255,.50) 31%,
        rgba(255,255,255,0) 43%,
        transparent 100%
      );
      background-size: 260% 100%;
      filter: blur(6px);
      opacity: .62;
      animation: flowSweep 5.8s cubic-bezier(.42, 0, .12, 1) infinite;
      mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
      -webkit-mask-image: linear-gradient(90deg, transparent, black 8%, black 92%, transparent);
    }

    .bottom-flow {
      position: absolute;
      left: 43.8%;
      top: 42%;
      width: 51.2%;
      height: 30.8%;
      border-radius: 34px;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(255,255,255,0) 12%,
        rgba(255,255,255,.22) 20%,
        rgba(255,255,255,.82) 25%,
        rgba(130,184,255,.34) 30%,
        rgba(255,255,255,0) 44%,
        transparent 100%
      );
      background-size: 240% 100%;
      filter: blur(9px);
      opacity: .46;
      animation: flowSweep 7.2s cubic-bezier(.42, 0, .12, 1) infinite .65s;
      mask-image: linear-gradient(90deg, transparent, black 10%, black 84%, transparent);
      -webkit-mask-image: linear-gradient(90deg, transparent, black 10%, black 84%, transparent);
    }

    .card-glow,
    .panel-glow {
      position: absolute;
      pointer-events: none;
      opacity: 0;
      background:
        linear-gradient(145deg, rgba(255,255,255,.22), rgba(255,255,255,.02) 34%, rgba(0,0,0,.06) 70%),
        linear-gradient(180deg, rgba(0,0,0,.16), rgba(0,0,0,.04));
      border: 1px solid rgba(255, 255, 255, .30);
      box-shadow:
        inset 0 1px 2px rgba(255,255,255,.62),
        inset 0 -14px 22px rgba(0,0,0,.14),
        0 0 0 rgba(255,255,255,0);
      backdrop-filter: blur(2px) saturate(1.12);
      -webkit-backdrop-filter: blur(2px) saturate(1.12);
    }

    .card-glow {
      top: 12.3%;
      width: 8.25%;
      height: 25.2%;
      border-radius: 18px;
      animation: cardPulse 5.8s ease-in-out infinite;
    }

    .card-1 { left: 43.7%; animation-delay: 0s; }
    .card-2 { left: 52.55%; animation-delay: .75s; }
    .card-3 { left: 62.05%; animation-delay: 1.5s; }
    .card-4 { left: 72.45%; animation-delay: 2.25s; }
    .card-5 { left: 84.0%; width: 11.25%; animation-delay: 3s; }

    .panel-glow {
      top: 40.2%;
      height: 31.2%;
      border-radius: 24px;
      animation: panelPulse 7.2s ease-in-out infinite;
    }

    .panel-builder {
      left: 44.4%;
      width: 24.5%;
      animation-delay: .6s;
    }

    .panel-library {
      left: 68.9%;
      width: 11.8%;
      animation-delay: 1.45s;
    }

    .panel-processing {
      left: 81.4%;
      width: 11.6%;
      animation-delay: 2.2s;
    }

    .data-spark {
      position: absolute;
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, .96);
      box-shadow: 0 0 18px rgba(255,255,255,.95), 0 0 32px rgba(130,184,255,.58);
      opacity: 0;
      filter: blur(.15px);
      animation: sparkMove 5.8s linear infinite;
    }

    .spark-1 { top: 28.2%; left: 52.2%; animation-delay: 0s; }
    .spark-2 { top: 28.2%; left: 61.5%; animation-delay: .75s; }
    .spark-3 { top: 28.2%; left: 71.9%; animation-delay: 1.5s; }
    .spark-4 { top: 28.2%; left: 83.2%; animation-delay: 2.25s; }
    .spark-5 { top: 52.6%; left: 69.3%; animation-delay: 3s; }

    .readability-vignette {
      position: absolute;
      inset: 0;
      z-index: 4;
      pointer-events: none;
      background:
        linear-gradient(90deg, rgba(255,255,255,.05) 0%, transparent 33%, rgba(255,255,255,.10) 100%),
        radial-gradient(circle at 75% 41%, transparent 0%, rgba(255,255,255,.05) 48%, rgba(255,255,255,.13) 100%);
      mix-blend-mode: soft-light;
      opacity: .68;
    }

    @keyframes cameraDrift {
      0% {
        transform: scale(1.004) translate3d(0, 0, 0);
        filter: saturate(1) contrast(1);
      }
      100% {
        transform: scale(1.025) translate3d(-.45%, .25%, 0);
        filter: saturate(1.03) contrast(1.02);
      }
    }

    @keyframes ambientPulse {
      0%, 100% {
        opacity: .30;
        transform: scale(1);
      }
      50% {
        opacity: .72;
        transform: scale(1.035);
      }
    }

    @keyframes flowSweep {
      0% {
        background-position: 180% 0;
        opacity: 0;
      }
      12% {
        opacity: .48;
      }
      58% {
        opacity: .78;
      }
      88% {
        opacity: .16;
      }
      100% {
        background-position: -90% 0;
        opacity: 0;
      }
    }

    @keyframes cardPulse {
      0%, 12%, 100% {
        opacity: 0;
        box-shadow:
          inset 0 1px 1px rgba(255,255,255,0),
          inset 0 -12px 22px rgba(0,0,0,0),
          0 0 0 rgba(255,255,255,0);
      }
      22%, 38% {
        opacity: .86;
        box-shadow:
          inset 0 1px 2px rgba(255,255,255,.58),
          inset 0 -14px 22px rgba(0,0,0,.16),
          0 0 34px rgba(255,255,255,.50),
          0 0 52px rgba(130,184,255,.30);
      }
      55% {
        opacity: 0;
      }
    }

    @keyframes panelPulse {
      0%, 18%, 100% {
        opacity: 0;
        box-shadow: 0 0 0 rgba(255,255,255,0);
      }
      35%, 58% {
        opacity: .72;
        box-shadow:
          inset 0 1px 2px rgba(255,255,255,.44),
          inset 0 -16px 26px rgba(0,0,0,.14),
          0 0 42px rgba(255,255,255,.38),
          0 0 60px rgba(130,184,255,.22);
      }
      72% {
        opacity: 0;
      }
    }

    @keyframes sparkMove {
      0%, 16%, 100% {
        opacity: 0;
        transform: translate3d(-18px, 0, 0) scale(.5);
      }
      22% {
        opacity: 1;
        transform: translate3d(0, 0, 0) scale(1);
      }
      42% {
        opacity: 0;
        transform: translate3d(54px, 0, 0) scale(.45);
      }
    }

    @media (max-width: 800px) {
      .scene-plane {
        inset: -2.5%;
      }

      .source-image {
        object-position: 66% center;
      }

      .flow-layer {
        opacity: .58;
        clip-path: polygon(29% 8%, 100% 8%, 100% 78%, 29% 78%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.001ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
      }
    }
  </style>
</head>
<body>
  <main class="stage" aria-label="Masterprompt layered flow motion background">
    <div class="scene-plane">
      <img
        class="source-image"
        src="/workflow-background.png"
        alt="Masterprompt workflow sebagai background dengan pot, meja, buku, pulpen, dan gelas"
      />

      <div class="film-white-gradient" aria-hidden="true"></div>

      <div class="flow-layer" aria-hidden="true">
        <div class="ambient-pulse"></div>

        <div class="top-flow"></div>
        <div class="bottom-flow"></div>

        <div class="card-glow card-1"></div>
        <div class="card-glow card-2"></div>
        <div class="card-glow card-3"></div>
        <div class="card-glow card-4"></div>
        <div class="card-glow card-5"></div>

        <div class="panel-glow panel-builder"></div>
        <div class="panel-glow panel-library"></div>
        <div class="panel-glow panel-processing"></div>

        <div class="data-spark spark-1"></div>
        <div class="data-spark spark-2"></div>
        <div class="data-spark spark-3"></div>
        <div class="data-spark spark-4"></div>
        <div class="data-spark spark-5"></div>
      </div>

      <div class="readability-vignette" aria-hidden="true"></div>
    </div>
  </main>
</body>
</html>
`;
