/**
 * ============================================================
 * TEMA NAVIDEÑO AUTOMÁTICO - SIVIERNESJUEGAS.COM
 * Activo automáticamente del 12 de diciembre al 9 de enero
 * Música de fondo: https://www.youtube.com/watch?v=lh1pUP-D8-8
 * ============================================================
 */

(function () {
  const VIDEO_ID_NAVIDAD = "lh1pUP-D8-8";
  const VOLUMEN_INICIAL = 35; // Volumen ambiental suave (0 a 100)

  function esEpocaNavidena(fecha = new Date()) {
    const mes = fecha.getMonth(); // Enero = 0, Diciembre = 11
    const dia = fecha.getDate();

    // Del 12 de diciembre (mes 11, día >= 12) al 9 de enero (mes 0, día <= 9)
    return (mes === 11 && dia >= 12) || (mes === 0 && dia <= 9);
  }

  function inyectarEstilosNavidad() {
    if (document.getElementById("estilos-navidad-svj")) return;

    const style = document.createElement("style");
    style.id = "estilos-navidad-svj";
    style.textContent = `
      body.tema-navidad {
        --svj-navidad-rojo: #9b1c1c;
        --svj-navidad-verde: #14532d;
        --svj-navidad-dorado: #f59e0b;
        background-image: radial-gradient(circle at top, rgba(155, 28, 28, 0.12), transparent 65%) !important;
      }

      /* Guirnalda superior fija */
      body.tema-navidad::before {
        content: "";
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 6px;
        background: repeating-linear-gradient(
          90deg,
          #b91c1c 0px,
          #b91c1c 22px,
          #15803d 22px,
          #15803d 44px,
          #f59e0b 44px,
          #f59e0b 56px
        );
        z-index: 99999;
        pointer-events: none;
        box-shadow: 0 2px 8px rgba(245, 158, 11, 0.45);
      }

      /* Detalles festivos en cabecera y tarjetas */
      body.tema-navidad header,
      body.tema-navidad nav {
        border-bottom: 2px solid #f59e0b !important;
      }

      body.tema-navidad article,
      body.tema-navidad .card,
      body.tema-navidad .noticia,
      body.tema-navidad section {
        border-color: rgba(245, 158, 11, 0.35);
      }

      body.tema-navidad h1::after {
        content: " 🎄";
        font-size: 0.85em;
      }

      /* Contenedor de copos de nieve */
      #nieve-navidad-svj {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 99998;
        overflow: hidden;
      }

      .copo-svj {
        position: absolute;
        top: -24px;
        color: #ffffff;
        text-shadow: 0 0 6px rgba(255, 255, 255, 0.7), 0 0 2px rgba(0, 0, 0, 0.35);
        user-select: none;
        animation: caerNieveSVJ linear infinite;
      }

      @keyframes caerNieveSVJ {
        0% {
          transform: translateY(-24px) rotate(0deg);
        }
        100% {
          transform: translateY(105vh) rotate(360deg);
        }
      }

      /* Reproductor flotante de música navideña */
      #widget-musica-navidad-svj {
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 100000;
        display: flex;
        align-items: center;
        gap: 8px;
        background: linear-gradient(135deg, #9b1c1c 0%, #6b1414 100%);
        border: 2px solid #f59e0b;
        border-radius: 999px;
        padding: 8px 16px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
        font-family: system-ui, -apple-system, sans-serif;
      }

      #btn-musica-navidad-svj {
        background: transparent;
        border: none;
        color: #fef3c7;
        font-size: 14px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0;
      }

      #btn-musica-navidad-svj:hover {
        color: #ffffff;
      }

      #vol-musica-navidad-svj {
        width: 65px;
        accent-color: #f59e0b;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
  }

  function crearNieve() {
    if (document.getElementById("nieve-navidad-svj")) return;

    const contenedor = document.createElement("div");
    contenedor.id = "nieve-navidad-svj";
    const simbolos = ["❄", "❅", "❆"];

    for (let i = 0; i < 38; i++) {
      const copo = document.createElement("div");
      copo.className = "copo-svj";
      copo.textContent = simbolos[i % simbolos.length];
      copo.style.left = Math.random() * 100 + "vw";
      copo.style.animationDuration = (Math.random() * 6 + 6) + "s";
      copo.style.animationDelay = (Math.random() * 6) + "s";
      copo.style.fontSize = (Math.random() * 11 + 10) + "px";
      copo.style.opacity = (Math.random() * 0.65 + 0.3).toFixed(2);
      contenedor.appendChild(copo);
    }

    document.body.appendChild(contenedor);
  }

  function crearReproductorYouTube() {
    if (document.getElementById("widget-musica-navidad-svj")) return;

    const widget = document.createElement("div");
    widget.id = "widget-musica-navidad-svj";
    widget.innerHTML = `
      <div id="yt-player-navidad-svj" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;"></div>
      <button id="btn-musica-navidad-svj" type="button" title="Música navideña de fondo">
        <span id="icono-musica-svj">🎄</span>
        <span id="texto-musica-svj">Música Navideña</span>
      </button>
      <input id="vol-musica-navidad-svj" type="range" min="0" max="100" value="${VOLUMEN_INICIAL}" title="Volumen" />
    `;
    document.body.appendChild(widget);

    let player = null;
    let reproduciendo = false;
    let listo = false;

    const btn = document.getElementById("btn-musica-navidad-svj");
    const texto = document.getElementById("texto-musica-svj");
    const icono = document.getElementById("icono-musica-svj");
    const sliderVol = document.getElementById("vol-musica-navidad-svj");

    function inicializarPlayer() {
      player = new window.YT.Player("yt-player-navidad-svj", {
        height: "1",
        width: "1",
        videoId: VIDEO_ID_NAVIDAD,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: VIDEO_ID_NAVIDAD,
          playsinline: 1
        },
        events: {
          onReady: (event) => {
            listo = true;
            event.target.setVolume(Number(sliderVol.value));
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              reproduciendo = true;
              icono.textContent = "🔊";
              texto.textContent = "Pausar Navidad";
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              reproduciendo = false;
              icono.textContent = "🎄";
              texto.textContent = "Música Navideña";
            }
          }
        }
      });
    }

    if (window.YT && window.YT.Player) {
      inicializarPlayer();
    } else {
      const previa = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = function () {
        if (typeof previa === "function") previa();
        inicializarPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(tag);
      }
    }

    btn.addEventListener("click", () => {
      if (!listo || !player) return;
      if (!reproduciendo) {
        player.playVideo();
      } else {
        player.pauseVideo();
      }
    });

    sliderVol.addEventListener("input", (e) => {
      if (listo && player) {
        player.setVolume(Number(e.target.value));
      }
    });
  }

  function iniciarNavidad() {
    if (!esEpocaNavidena()) return;

    document.body.classList.add("tema-navidad");
    inyectarEstilosNavidad();
    crearNieve();
    crearReproductorYouTube();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarNavidad);
  } else {
    iniciarNavidad();
  }
})();