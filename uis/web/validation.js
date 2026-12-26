'use strict';

const form = document.querySelector('#registro');
const estado = document.querySelector('#estado-formulario');
const modal = document.querySelector('#modal-exito');
const cerrarModal = document.querySelector('#cerrar-modal');
const reglas = [
    { id: 'nombre', errorId: 'error-nombre', label: 'El nombre' },
    { id: 'correo', errorId: 'error-correo', label: 'El correo electrónico' },
    { id: 'confirmar-correo', errorId: 'error-confirmar-correo', label: 'La confirmación del correo' },
    { id: 'direccion', errorId: 'error-direccion', label: 'La dirección' },
    { id: 'pais', errorId: 'error-pais', label: 'El país' },
    { id: 'ciudad', errorId: 'error-ciudad', label: 'La ciudad' },
    { id: 'contrasena', errorId: 'error-contrasena', label: 'La contraseña' },
    { id: 'confirmar-contrasena', errorId: 'error-confirmar-contrasena', label: 'La confirmación de la contraseña' },
    { id: 'consentimiento-datos', errorId: 'error-consentimiento-datos', label: 'El consentimiento para el uso de datos' }
];
let elementoAntesDelModal = null;

function obtenerMensaje(input, etiqueta) {
    if (input.validity.valueMissing) {
        return input.type === 'checkbox' ? 'Debes aceptar este consentimiento para continuar.' : `${etiqueta} es obligatorio.`;
    }
    if (input.validity.typeMismatch) return 'Introduce una dirección de correo electrónico válida.';
    if (input.validity.tooShort) return `Debe contener al menos ${input.minLength} caracteres.`;
    if (input.validity.tooLong) return `No puede superar ${input.maxLength} caracteres.`;

    if (input.id === 'confirmar-correo' && input.value !== document.querySelector('#correo').value) {
        return 'El correo electrónico no coincide.';
    }
    if (input.id === 'confirmar-contrasena' && input.value !== document.querySelector('#contrasena').value) {
        return 'La contraseña no coincide.';
    }
    return '';
}

function validarCampo(regla) {
    const input = document.getElementById(regla.id);
    const mensaje = document.getElementById(regla.errorId);
    const texto = obtenerMensaje(input, regla.label);
    mensaje.textContent = texto;
    mensaje.classList.toggle('hidden', !texto);
    input.classList.toggle('border-red-700', Boolean(texto));
    input.classList.toggle('border-[#b9ad9c]', !texto);
    input.setAttribute('aria-invalid', String(Boolean(texto)));
    return !texto;
}

function limpiarCampo(regla) {
    const input = document.getElementById(regla.id);
    if (!obtenerMensaje(input, regla.label)) validarCampo(regla);
}

reglas.forEach((regla) => {
    const input = document.getElementById(regla.id);
    input.addEventListener('blur', () => limpiarCampo(regla));
    input.addEventListener('input', () => {
        validarCampo(regla);
        if (regla.id === 'correo') validarCampo(reglas.find((item) => item.id === 'confirmar-correo'));
        if (regla.id === 'contrasena') validarCampo(reglas.find((item) => item.id === 'confirmar-contrasena'));
    });
    input.addEventListener('change', () => validarCampo(regla));
});

document.querySelectorAll('.toggle-password').forEach((button) => {
    button.addEventListener('click', () => {
        const input = document.getElementById(button.getAttribute('aria-controls'));
        const mostrar = input.type === 'password';
        input.type = mostrar ? 'text' : 'password';
        button.textContent = mostrar ? 'Ocultar' : 'Mostrar';
        button.setAttribute('aria-pressed', String(mostrar));
    });
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const valido = reglas.map(validarCampo).every(Boolean);
    estado.classList.add('hidden');
    if (!valido) {
        const primerInvalido = form.querySelector('[aria-invalid="true"]');
        primerInvalido?.focus();
        return;
    }
    elementoAntesDelModal = document.activeElement;
    form.reset();
    modal.showModal();
    cerrarModal.focus();
});

function cerrarDialogo() {
    if (modal.open) modal.close();
}

cerrarModal.addEventListener('click', cerrarDialogo);
modal.addEventListener('click', (event) => {
    if (event.target === modal) cerrarDialogo();
});
modal.addEventListener('close', () => elementoAntesDelModal?.focus());

form.addEventListener('reset', () => {
    window.setTimeout(() => {
        reglas.forEach((regla) => {
            const input = document.getElementById(regla.id);
            const mensaje = document.getElementById(regla.errorId);
            mensaje.textContent = '';
            mensaje.classList.add('hidden');
            input.classList.remove('border-red-700');
            input.classList.add('border-[#b9ad9c]');
            input.removeAttribute('aria-invalid');
        });
        document.querySelectorAll('.toggle-password').forEach((button) => {
            document.getElementById(button.getAttribute('aria-controls')).type = 'password';
            button.textContent = 'Mostrar';
            button.setAttribute('aria-pressed', 'false');
        });
        estado.textContent = '';
        estado.classList.add('hidden');
    }, 0);
});
