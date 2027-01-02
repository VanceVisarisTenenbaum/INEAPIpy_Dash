function mostrar_notificacion(mensaje, duracion = 2000) {
    let contenedor = document.getElementById('notificaciones-contenedor');

    if (!contenedor) {
        contenedor = document.createElement('div');
        contenedor.id = 'notificaciones-contenedor';
        document.body.appendChild(contenedor);
    }

    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.setAttribute('role', 'status');
    notificacion.setAttribute('aria-live', 'polite');
    notificacion.textContent = mensaje;

    contenedor.appendChild(notificacion);

    // Forzar reflow para que la transición de entrada se ejecute
    requestAnimationFrame(() => notificacion.classList.add('visible'));

    setTimeout(() => {
        notificacion.classList.remove('visible');
        setTimeout(() => notificacion.remove(), 300); // espera a que termine la animación de salida
    }, duracion);
}

export default mostrar_notificacion
