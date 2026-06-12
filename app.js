const form = document.getElementById('registro-evento');
const mensajeDiv = document.getElementById('mensaje');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    mensajeDiv.className = '';
    mensajeDiv.style.display = 'none';

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const fecha = document.getElementById('fecha').value;
    const intereses = document.querySelectorAll('input[name="intereses"]:checked');
    const horario = document.querySelector('input[name="horario"]:checked');

    if (nombre.length < 4) {
        mostrarError('El nombre debe tener al menos 4 caracteres.');
        return;
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) {
        mostrarError('Por favor, ingrese un correo electrónico válido.');
        return;
    }

    const regexTelefono = /^\d{10}$/;
    if (!regexTelefono.test(telefono)) {
        mostrarError('El número de teléfono debe contener exactamente 10 dígitos.');
        return;
    }

    if (intereses.length === 0) {
        mostrarError('Debe seleccionar al menos un interés.');
        return;
    }

    if (!horario) {
        mostrarError('Debe seleccionar un horario preferido.');
        return;
    }

    const fechaSeleccionada = new Date(fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    fechaSeleccionada.setMinutes(fechaSeleccionada.getMinutes() + fechaSeleccionada.getTimezoneOffset());

    if (!fecha || fechaSeleccionada < hoy) {
        mostrarError('La fecha del evento no puede ser en el pasado.');
        return;
    }

    mensajeDiv.textContent = '¡Registro validado y enviado con éxito!';
    mensajeDiv.className = 'exito';

    const formData = new FormData(form);
    const datosFinales = Object.fromEntries(formData.entries());
    datosFinales.intereses = Array.from(intereses).map(cb => cb.value);

    console.log('Datos listos para enviar al servidor:', datosFinales);
    
    form.reset();
});

function mostrarError(mensaje) {
    mensajeDiv.textContent = mensaje;
    mensajeDiv.className = 'error';
}