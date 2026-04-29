(function () {
  'use strict';

  // Configuración
  const CONFIG = {
    speed: 250,          // Velocidad del desplazamiento (ms)
    pause: 2000,         // Pausa al completar ciclo (ms)
    separator: ' ',    // Separador opcional
    animation: 'scroll', // 'scroll' o 'marquee'
    debug: false         // Mostrar logs en consola
  };

  // Esperar a que el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    const titleElement = document.getElementById('scrolling-title') ||
      document.querySelector('title');

    if (!titleElement) {
      console.warn('No se encontró el elemento title con id="scrolling-title"');
      return;
    }

    // Guardar título original
    const originalTitle = titleElement.textContent.trim();
    let displayTitle = originalTitle + ' '; // Espacio extra para separación
    let position = 0;
    let isPaused = false;
    let cycleCount = 0;

    if (CONFIG.debug) {
      console.log('Iniciando desplazamiento de título:', originalTitle);
    }

    function updateTitle() {
      if (isPaused) return;

      // Crear nuevo título desplazado
      const newTitle = displayTitle.substring(position) +
        CONFIG.separator +
        displayTitle.substring(0, position);

      titleElement.textContent = newTitle;

      // Actualizar posición
      position++;

      // Si completó un ciclo
      if (position >= displayTitle.length) {
        position = 0;
        cycleCount++;

        if (CONFIG.debug) {
          console.log(`Ciclo completado: ${cycleCount}`);
        }

        // Pausar si está configurado
        if (CONFIG.pause > 0) {
          isPaused = true;
          setTimeout(() => {
            isPaused = false;
            if (CONFIG.debug) console.log('Reiniciando desplazamiento');
          }, CONFIG.pause);
        }
      }
    }

    // Iniciar intervalo
    const intervalId = setInterval(updateTitle, CONFIG.speed);

    // Para detener si es necesario (opcional)
    window.stopTitleScroll = function () {
      clearInterval(intervalId);
      titleElement.textContent = originalTitle;
      if (CONFIG.debug) console.log('Desplazamiento detenido');
    };

    // Para reiniciar (opcional)
    window.restartTitleScroll = function () {
      clearInterval(intervalId);
      position = 0;
      isPaused = false;
      setInterval(updateTitle, CONFIG.speed);
      if (CONFIG.debug) console.log('Desplazamiento reiniciado');
    };
  }
})();