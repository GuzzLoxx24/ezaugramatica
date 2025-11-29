// Configuración para la página de CONSULTA
document.addEventListener('DOMContentLoaded', function() {
    console.log('Módulo de Consulta - Iniciado');
    
    // Gramática válida para consulta
    const SECUENCIA_CORRECTA = [
        'INSERTAR_TARJETA',
        'INGRESAR_PIN',
        'SELECCIONAR_CONSULTA',
        'VER_SALDO',
        'ESPERAR',
        'RETIRAR_TARJETA'
    ];
    
    let secuenciaUsuario = ['', '', '', '', '', ''];
    let posicionActual = 0;
    let palabraActual = '';

    // Configurar eventos del teclado virtual
    const teclas = document.querySelectorAll('.tecla');
    teclas.forEach(tecla => {
        tecla.addEventListener('click', function() {
            const valorTecla = this.getAttribute('data-tecla');
            manejarTecla(valorTecla);
            this.style.transform = 'translateY(0)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
    
    // Configurar detección de teclado físico
    document.addEventListener('keydown', function(event) {
        manejarTecladoFisico(event);
    });
    
    document.querySelector('.btn-cerrar-resultado').addEventListener('click', cerrarResultado);
    
    function manejarTecla(valorTecla) {
        const tecla = document.querySelector(`[data-tecla="${valorTecla}"]`);
        
        switch(valorTecla) {
            case 'CANCEL':
                tecla.style.background = 'linear-gradient(135deg, #c0392b, #e74c3c)';
                setTimeout(() => {
                    tecla.style.background = '';
                    window.location.href = 'index.html';
                }, 200);
                break;
                
            case 'CLEAR':
                tecla.style.background = 'linear-gradient(135deg, #d35400, #f39c12)';
                setTimeout(() => {
                    tecla.style.background = '';
                    limpiarPalabraActual();
                }, 200);
                break;
                
            case 'BACKSPACE':
                tecla.style.background = 'linear-gradient(135deg, #e67e22, #d35400)';
                setTimeout(() => {
                    tecla.style.background = '';
                    borrarUltimoCaracter();
                }, 200);
                break;
                
            case 'ENTER':
                tecla.style.background = 'linear-gradient(135deg, #2980b9, #3498db)';
                setTimeout(() => {
                    tecla.style.background = '';
                    verificarSecuencia();
                }, 200);
                break;
                
            case 'LEFT':
                tecla.style.background = 'linear-gradient(135deg, #2980b9, #3498db)';
                setTimeout(() => {
                    tecla.style.background = '';
                    moverIzquierda();
                }, 200);
                break;
                
            case 'RIGHT':
                tecla.style.background = 'linear-gradient(135deg, #2980b9, #3498db)';
                setTimeout(() => {
                    tecla.style.background = '';
                    moverDerecha();
                }, 200);
                break;
                
            case ' ':
                tecla.style.background = 'linear-gradient(135deg, #95a5a6, #7f8c8d)';
                setTimeout(() => {
                    tecla.style.background = '';
                    agregarGuionBajo();
                }, 200);
                break;
                
            default:
                // Letras y números
                if (valorTecla.length === 1) {
                    tecla.style.background = 'linear-gradient(135deg, #2980b9, #3498db)';
                    setTimeout(() => {
                        tecla.style.background = '';
                    }, 200);
                    agregarCaracter(valorTecla);
                }
        }
    }
    
    function manejarTecladoFisico(event) {
        event.preventDefault();
        
        const teclaPresionada = event.key.toUpperCase();
        
        // Verificar si la tecla presionada existe en nuestro teclado virtual
        const teclaVirtual = document.querySelector(`[data-tecla="${teclaPresionada}"]`);
        
        if (teclaVirtual) {
            teclaVirtual.click();
            teclaVirtual.style.transform = 'scale(0.9)';
            setTimeout(() => {
                teclaVirtual.style.transform = '';
            }, 100);
        } else {
            // Manejar teclas especiales
            switch(event.key) {
                case 'Enter':
                    document.querySelector('[data-tecla="ENTER"]').click();
                    break;
                case 'Escape':
                    document.querySelector('[data-tecla="CANCEL"]').click();
                    break;
                case 'Backspace':
                    document.querySelector('[data-tecla="BACKSPACE"]').click();
                    break;
                case ' ':
                    document.querySelector('[data-tecla=" "]').click();
                    break;
                case 'ArrowLeft':
                    document.querySelector('[data-tecla="LEFT"]').click();
                    break;
                case 'ArrowRight':
                    document.querySelector('[data-tecla="RIGHT"]').click();
                    break;
            }
        }
    }
    
    function agregarCaracter(caracter) {
        // SIN LÍMITE - el usuario puede escribir tantos caracteres como quiera
        palabraActual += caracter;
        actualizarVisualizacionPalabraActual();
    }
    
    function agregarGuionBajo() {
        // SIN LÍMITE - el usuario puede escribir tantos caracteres como quiera
        palabraActual += '_';
        actualizarVisualizacionPalabraActual();
    }
    
    function borrarUltimoCaracter() {
        if (palabraActual.length > 0) {
            palabraActual = palabraActual.slice(0, -1);
            actualizarVisualizacionPalabraActual();
        }
    }
    
    function limpiarPalabraActual() {
        palabraActual = '';
        actualizarVisualizacionPalabraActual();
    }
    
    function actualizarVisualizacionPalabraActual() {
        const slot = document.getElementById(`slot-${posicionActual}`);
        const textoSpan = slot.querySelector('.texto-slot');
        
        if (slot && textoSpan) {
            if (palabraActual.length > 0) {
                textoSpan.textContent = palabraActual;
                slot.classList.add('lleno');
                secuenciaUsuario[posicionActual] = palabraActual;
                
                // Auto-scroll al final del texto
                textoSpan.scrollLeft = textoSpan.scrollWidth;
            } else {
                textoSpan.textContent = '_______';
                slot.classList.remove('lleno');
                secuenciaUsuario[posicionActual] = '';
            }
        }
    }
    
    function moverIzquierda() {
        if (posicionActual > 0) {
            // Guardar la palabra actual antes de mover
            secuenciaUsuario[posicionActual] = palabraActual;
            
            posicionActual--;
            palabraActual = secuenciaUsuario[posicionActual];
            actualizarPosicionActiva();
            actualizarVisualizacionPalabraActual();
        }
    }
    
    function moverDerecha() {
        if (posicionActual < 5) {
            // Guardar la palabra actual antes de mover
            secuenciaUsuario[posicionActual] = palabraActual;
            
            posicionActual++;
            palabraActual = secuenciaUsuario[posicionActual];
            actualizarPosicionActiva();
            actualizarVisualizacionPalabraActual();
        }
    }
    
    function actualizarPosicionActiva() {
        // Quitar clase activa de todos los slots
        document.querySelectorAll('.slot-palabra').forEach(slot => {
            slot.classList.remove('activo');
        });
        
        // Agregar clase activa al slot actual
        const slotActual = document.getElementById(`slot-${posicionActual}`);
        if (slotActual) {
            slotActual.classList.add('activo');
        }
        
        // Actualizar indicador de posición
        document.getElementById('posicion-actual').textContent = posicionActual + 1;
    }
    
    window.verificarSecuencia = function() {
        // Guardar la palabra actual antes de verificar
        secuenciaUsuario[posicionActual] = palabraActual;
        
        // Verificar si todas las posiciones están llenas
        const secuenciaCompleta = secuenciaUsuario.every(palabra => palabra.length > 0);
        
        if (!secuenciaCompleta) {
            mostrarResultado(false, 'Secuencia incompleta. Debe ingresar todas las palabras.');
            return;
        }
        
        // Verificar si la secuencia es correcta
        let esCorrecta = true;
        let mensajeError = '';
        
        for (let i = 0; i < SECUENCIA_CORRECTA.length; i++) {
            if (secuenciaUsuario[i].toUpperCase() !== SECUENCIA_CORRECTA[i]) {
                esCorrecta = false;
                mensajeError = `Error en posición ${i + 1}: Esperado "${SECUENCIA_CORRECTA[i]}", Obtenido "${secuenciaUsuario[i]}"`;
                break;
            }
        }
        
        if (esCorrecta) {
            mostrarResultado(true, '¡Secuencia correcta! Consulta realizada exitosamente.');
        } else {
            mostrarResultado(false, `El orden del procedimiento es incorrecto. ${mensajeError}`);
        }
    }
    
    function mostrarResultado(esCorrecta, mensajeAdicional = '') {
        const overlay = document.querySelector('.overlay-resultado');
        const mensaje = document.querySelector('.contenido-mensaje');
        const contenedorMensaje = document.querySelector('.mensaje-resultado');
        
        // Generar un saldo aleatorio para mostrar
        const saldoAleatorio = (Math.random() * 10000 + 1000).toFixed(2);
        
        if (esCorrecta) {
            contenedorMensaje.className = 'mensaje-resultado exito';
            mensaje.innerHTML = `
                <div class="animacion-consulta">
                    <div class="saldo-display">${saldoAleatorio}</div>
                </div>
                <h3>CONSULTA EXITOSA</h3>
                <p>SU SALDO HA SIDO MOSTRADO</p>
                <p>${mensajeAdicional}</p>
            `;
        } else {
            contenedorMensaje.className = 'mensaje-resultado error';
            mensaje.innerHTML = `
                <h3>CONSULTA DENEGADA</h3>
                <p>VERIFIQUE EL ORDEN DEL PROCEDIMIENTO</p>
                <p>${mensajeAdicional}</p>
            `;
        }
        
        overlay.style.display = 'flex';
    }
    
    function cerrarResultado() {
        const overlay = document.querySelector('.overlay-resultado');
        const fueExito = document.querySelector('.mensaje-resultado.exito') !== null;
        
        overlay.style.display = 'none';
        
        // SOLAMENTE limpiar si fue operación exitosa
        if (fueExito) {
            // Limpiar todo después de éxito
            secuenciaUsuario = ['', '', '', '', '', ''];
            palabraActual = '';
            posicionActual = 0;
            
            // Limpiar visualmente todos los slots
            for (let i = 0; i < 6; i++) {
                const slot = document.getElementById(`slot-${i}`);
                const textoSpan = slot.querySelector('.texto-slot');
                if (slot && textoSpan) {
                    textoSpan.textContent = '_______';
                    slot.classList.remove('lleno');
                    slot.classList.remove('activo');
                }
            }
            
            // Reactivar el primer slot
            const primerSlot = document.getElementById('slot-0');
            if (primerSlot) {
                primerSlot.classList.add('activo');
            }
            
            // Actualizar indicador de posición
            document.getElementById('posicion-actual').textContent = '1';

            // REDIRIGIR A LA ANIMACIÓN DESPUÉS DE 500ms
            setTimeout(() => {
                window.location.href = 'animaciones/consulta_animacion.html';
            }, 500);
        }
        // Si fue error, NO se limpia nada - los datos se mantienen
    }
    
    // Inicializar
    actualizarPosicionActiva();
});