// Configuración inicial
document.addEventListener('DOMContentLoaded', function() {
    console.log('PANQUESITOS JERMARCAL Bank - Sistema Iniciado');
    
    // Configurar eventos para las opciones
    const opciones = document.querySelectorAll('.opcion');
    opciones.forEach(opcion => {
        opcion.addEventListener('click', function() {
            const tipoOperacion = this.getAttribute('data-opcion');
            redirigirAOperacion(tipoOperacion);
        });
    });

    // Configurar eventos para el teclado virtual
    const teclas = document.querySelectorAll('.tecla');
    teclas.forEach(tecla => {
        tecla.addEventListener('click', function() {
            const valorTecla = this.getAttribute('data-tecla');
            manejarTecla(valorTecla);
            // Efecto de pulsación
            this.style.transform = 'translateY(0)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
    
    // Configurar botón de cerrar ayuda
    document.querySelector('.btn-cerrar-ayuda').addEventListener('click', cerrarAyuda);
    
    // Configurar detección de teclado físico
    document.addEventListener('keydown', function(event) {
        manejarTecladoFisico(event);
    });
});

// Función para redirigir a la operación seleccionada
function redirigirAOperacion(tipoOperacion) {
    // Efecto visual de selección mejorado
    const opcion = document.querySelector(`[data-opcion="${tipoOperacion}"]`);
    opcion.style.transform = 'scale(0.95)';
    opcion.style.background = 'linear-gradient(135deg, #8e44ad, #9b59b6)';
    
    setTimeout(() => {
        switch(tipoOperacion) {
            case 'retirar':
                window.location.href = 'retirar.html';
                break;
            case 'depositar':
                window.location.href = 'depositar.html';
                break;
            case 'pago-servicio':
                window.location.href = 'pago-servicio.html';
                break;
            case 'consulta':
                window.location.href = 'consulta.html';
                break;
        }
    }, 300);
}

// Función para manejar teclas (en página principal)
function manejarTecla(valorTecla) {
    const tecla = document.querySelector(`[data-tecla="${valorTecla}"]`);
    
    // Efecto visual para cualquier tecla
    tecla.style.background = 'linear-gradient(135deg, #2980b9, #3498db)';
    setTimeout(() => {
        tecla.style.background = '';
    }, 200);
    
    switch(valorTecla) {
        case 'CANCEL':
            // Efecto visual específico
            tecla.style.background = 'linear-gradient(135deg, #c0392b, #e74c3c)';
            setTimeout(() => {
                tecla.style.background = '';
            }, 200);
            break;
        case 'CLEAR':
            // Efecto visual específico
            tecla.style.background = 'linear-gradient(135deg, #d35400, #f39c12)';
            setTimeout(() => {
                tecla.style.background = '';
            }, 200);
            break;
        case 'ENTER':
            // Efecto visual específico
            tecla.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
            setTimeout(() => {
                tecla.style.background = '';
            }, 200);
            break;
        case ' ':
            // Efecto visual para espacio
            tecla.style.background = 'linear-gradient(135deg, #95a5a6, #7f8c8d)';
            setTimeout(() => {
                tecla.style.background = '';
            }, 200);
            break;
        case 'LEFT':
            // Efecto visual para izquierda
            tecla.style.background = 'linear-gradient(135deg, #2980b9, #3498db)';
            setTimeout(() => {
                tecla.style.background = '';
            }, 200);
            break;
        case 'RIGHT':
            // Efecto visual para derecha
            tecla.style.background = 'linear-gradient(135deg, #2980b9, #3498db)';
            setTimeout(() => {
                tecla.style.background = '';
            }, 200);
            break;
        case 'BACKSPACE':
            // Efecto visual para borrar
            tecla.style.background = 'linear-gradient(135deg, #e67e22, #d35400)';
            setTimeout(() => {
                tecla.style.background = '';
            }, 200);
            break;
        default:
            // Para números y letras, ya tenemos el efecto general
            break;
    }
    
    console.log(`Tecla presionada: ${valorTecla}`);
}

// Función para manejar teclado físico
function manejarTecladoFisico(event) {
    // Prevenir comportamiento por defecto para las teclas que manejamos
    event.preventDefault();
    
    const teclaPresionada = event.key.toUpperCase();
    
    // Verificar si la tecla presionada existe en nuestro teclado virtual
    const teclaVirtual = document.querySelector(`[data-tecla="${teclaPresionada}"]`);
    
    if (teclaVirtual) {
        // Simular clic en la tecla virtual
        teclaVirtual.click();
        
        // Efecto visual adicional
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

// Función para mostrar ayuda
function mostrarAyuda() {
    document.querySelector('.overlay-ayuda').style.display = 'flex';
}

function cerrarAyuda() {
    document.querySelector('.overlay-ayuda').style.display = 'none';
}

// Animación de shake para efectos
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);