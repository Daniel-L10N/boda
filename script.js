document.addEventListener('DOMContentLoaded', () => {
    const paginas = document.querySelectorAll('.pagina');
    const musica = document.getElementById('musica-fondo');
    const btnAudio = document.getElementById('btn-audio');
    
    let paginaActual = 0; 
    let musicaIniciada = false;
    let musicaReproduciendo = false;

    // --- 1. Lógica de Audio ---
    function iniciarMusica() {
        if (!musicaIniciada) {
            musica.play().then(() => {
                musicaReproduciendo = true;
                btnAudio.innerHTML = "🔊";
            }).catch(e => console.log("Esperando interacción para audio"));
            musicaIniciada = true;
        }
    }

    btnAudio.addEventListener('click', () => {
        if (musicaReproduciendo) {
            musica.pause();
            btnAudio.innerHTML = "🔇";
            musicaReproduciendo = false;
        } else {
            musica.play();
            btnAudio.innerHTML = "🔊";
            musicaReproduciendo = true;
        }
    });

    // --- 2. Lógica Global de Deslizamiento (Swipe) ---
    let coordenadaXInicial = 0;
    let coordenadaXFinal = 0;

    const libro = document.getElementById('miLibro');

    libro.addEventListener('touchstart', (e) => {
        coordenadaXInicial = e.changedTouches[0].screenX;
    }, {passive: true});

    libro.addEventListener('touchend', (e) => {
        coordenadaXFinal = e.changedTouches[0].screenX;
        evaluarGesto();
    }, {passive: true});

    function evaluarGesto() {
        const umbral = 40; 

        // Swipe hacia la Izquierda (<--) AVANZAR PÁGINA
        if (coordenadaXInicial - coordenadaXFinal > umbral) {
            iniciarMusica(); // Intenta prender la música en el primer toque
            
            if (paginaActual < paginas.length - 1) {
                paginas[paginaActual].classList.add('vuelta');
                paginaActual++;
            }
        }
        
        // Swipe hacia la Derecha (-->) RETROCEDER PÁGINA
        else if (coordenadaXFinal - coordenadaXInicial > umbral) {
            if (paginaActual > 0) {
                paginaActual--;
                paginas[paginaActual].classList.remove('vuelta');
            }
        }
    }

    // Clic tradicional como respaldo por si fallan los gestos
    paginas.forEach((pag, index) => {
        pag.addEventListener('click', (e) => {
            // Evitar que el clic en botones cambie la página
            if(e.target.tagName.toLowerCase() === 'button') return; 
            
            iniciarMusica();
            if (index === paginaActual && paginaActual < paginas.length - 1) {
                paginas[paginaActual].classList.add('vuelta');
                paginaActual++;
            }
        });
    });

    // --- 3. Lógica de los Botones ---
    const cuadroInfo = document.getElementById('cuadro-info');
    document.getElementById('btn-vestimenta').addEventListener('click', () => {
        cuadroInfo.innerHTML = "<strong>Vestimenta:</strong> Formal de noche. Hombres de traje, mujeres de vestido largo.";
    });
    document.getElementById('btn-hospedaje').addEventListener('click', () => {
        cuadroInfo.innerHTML = "<strong>Hospedaje:</strong> Hotel Boutique Centro Tepexpan. Menciona nuestra boda para un 15% de descuento.";
    });

    // --- 4. Reloj en Reversa ---
    const fechaBoda = new Date("Dec 18, 2026 16:00:00").getTime();
    const elReloj = document.getElementById("reloj");

    setInterval(function() {
        const ahora = new Date().getTime();
        const distancia = fechaBoda - ahora;
        if (distancia < 0) { elReloj.innerHTML = "¡Es hoy!"; return; }
        const d = Math.floor(distancia / (1000 * 60 * 60 * 24));
        const h = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distancia % (1000 * 60)) / 1000);
        elReloj.innerHTML = `Faltan: ${d}d | ${h}h | ${m}m | ${s}s`;
    }, 1000);
});