
				document.addEventListener("DOMContentLoaded", () => {
    const parrafo = document.querySelector("p");
    const svgNS = "http://www.w3.org/2000/svg";

    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "600");
    svg.setAttribute("height", "400");
    svg.setAttribute("viewBox", "0 0 600 400");
    svg.style.display = "block";
    svg.style.margin = "30px auto";
    svg.style.overflow = "visible";

    parrafo.insertAdjacentElement("afterend", svg);

    function crearLirio(xBase, delay, escala) {
      const grupo = document.createElementNS(svgNS, "g");
      grupo.setAttribute("transform", `translate(${xBase},0) scale(${escala})`);
      svg.appendChild(grupo);

      // === Tallo ===
      const tallo = document.createElementNS(svgNS, "rect");
      tallo.setAttribute("x", "95");
      tallo.setAttribute("y", "350");
      tallo.setAttribute("width", "10");
      tallo.setAttribute("height", "0");
      tallo.setAttribute("fill", "#3ba03b");
      grupo.appendChild(tallo);

      // === Hojas ===
      const hojaIzq = document.createElementNS(svgNS, "path");
      hojaIzq.setAttribute("d", "M95 250 C70 230, 70 270, 95 270 Z");
      hojaIzq.setAttribute("fill", "#4bc24b");
      hojaIzq.style.opacity = "0";
      grupo.appendChild(hojaIzq);

      const hojaDer = document.createElementNS(svgNS, "path");
      hojaDer.setAttribute("d", "M105 230 C130 210, 130 260, 105 260 Z");
      hojaDer.setAttribute("fill", "#4bc24b");
      hojaDer.style.opacity = "0";
      grupo.appendChild(hojaDer);

      // === Pétalos en forma de abanico ===
      const petalos = [];
      const centroX = 100;
      const centroY = 160;

      // Definición de pétalos: [ángulo, color, rx, ry, distancia]
      // Ángulos: -60° (izq ext), -30° (izq int), 0° (centro), 30° (der int), 60° (der ext)
      const configuracionPetalos = [
        { angulo: -60, color: "#FFFFFF", rx: 12, ry: 25, distancia: 25 }, // Exterior izquierdo blanco
        { angulo: 60, color: "#FFFFFF", rx: 12, ry: 25, distancia: 25 },  // Exterior derecho blanco
        { angulo: -30, color: "#ef3397ff", rx: 11, ry: 23, distancia: 20 }, // Intermedio izquierdo rosa claro
        { angulo: 30, color: "#ef3397ff", rx: 11, ry: 23, distancia: 20 },  // Intermedio derecho rosa claro
        { angulo: 0, color: "#88c039ff", rx: 4, ry: 20, distancia: 15 }    // Centro marrón
      ];

      configuracionPetalos.forEach((config) => {
        const e = document.createElementNS(svgNS, "ellipse");
        const angleRad = (config.angulo * Math.PI) / 180;

        // Posición del pétalo - mismo lugar que el capullo
        const cx = centroX + Math.sin(angleRad) * config.distancia;
        const cy = centroY - Math.cos(angleRad) * config.distancia;

        e.setAttribute("cx", cx);
        e.setAttribute("cy", cy);
        e.setAttribute("rx", config.rx);
        e.setAttribute("ry", config.ry);
        e.setAttribute("fill", config.color);
        e.setAttribute("stroke", "#ffffff");
        e.setAttribute("stroke-width", "0.8");
        e.setAttribute("transform", `rotate(${config.angulo} ${cx} ${cy})`);

        e.style.opacity = "0";

        grupo.appendChild(e);
        petalos.push(e);
      });

      // === Capullo ===
      const capullo = document.createElementNS(svgNS, "path");
      capullo.setAttribute("d", "M100 160 C115 130, 85 130, 100 160 Z");
      capullo.setAttribute("fill", "#FFB6C1");
      capullo.style.opacity = "0";
      capullo.style.position = "relative";
      capullo.style.zIndex = "1";
      grupo.appendChild(capullo);

      // === Animaciones ===
      setTimeout(() => {
        let altura = 0;
        const animarTallo = setInterval(() => {
          if (altura < 190) {
            altura += 2;
            tallo.setAttribute("y", 350 - altura);
            tallo.setAttribute("height", altura);
          } else {
            clearInterval(animarTallo);

            // Mostrar hojas
            hojaIzq.style.transition = "opacity 1.5s ease-in";
            hojaDer.style.transition = "opacity 1.5s ease-in";
            hojaIzq.style.opacity = "1";
            hojaDer.style.opacity = "1";

            // Mostrar capullo
            setTimeout(() => {
              capullo.style.transition = "opacity 1.5s ease-in";
              capullo.style.opacity = "1";

              setTimeout(() => {
                capullo.style.transition = "opacity 2s ease-out"; // Más tiempo para desaparecer
                capullo.style.opacity = "0";

                // Aparecer pétalos: primero los 2 exteriores, luego los 2 intermedios, luego el central
                // Índices: 0 y 1 = exteriores blancos, 2 y 3 = intermedios rosas, 4 = central marrón
                const ordenAparicion = [
                  [0, 1],    // Exteriores blancos
                  [2, 3],    // Intermedios rosa claro
                  [4]        // Central marrón
                ];

                ordenAparicion.forEach((grupo, grupoIndex) => {
                  setTimeout(() => {
                    grupo.forEach((index) => {
                      const p = petalos[index];
                      p.style.transition = "opacity 0.8s ease-in";
                      p.style.opacity = "1";
                    });
                  }, grupoIndex * 600);
                });
              }, 2000);
            }, 1500);
          }
        }, 30);
      }, delay);
    }

    // ==== Crear varios lirios distribuidos (ramo) ====
    const posiciones = [-150, -90, -40, 0, 40, 90, 150];
    posiciones.forEach((x, i) => {
        const escala = 0.9 + Math.random() * 0.3;
        crearLirio(x + 250, i * 800, escala);
    });
});

