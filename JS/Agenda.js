// Objeto donde se guarda la info de cada campo
var datosCita = {
  nombre: '',
  apellido: '',
  telefono: '',
  servicio: '',
  fecha: '',
  hora: ''
};

// onfocus  pone el fondo amarillo cuando el usuario entra al campo
function enfocar(elementoInput) {
  elementoInput.setAttribute('style', 'background-color: Pink !important');
}


// onblur  regresa el fondo a blanco cuando el usuario sale del campo
function desenfocar(elementoInput) {
  elementoInput.setAttribute('style', 'background-color: white !important');
}

// Guarda el valor en el objeto cada vez que el usuario escribe
function guardarDato(campo, valor) {
  datosCita[campo] = valor;
}

// Se ejecuta al presionar el botón "Agendar cita"
function agendarCita() {
  var nombre   = datosCita.nombre;
  var apellido = datosCita.apellido;
  var telefono = datosCita.telefono;
  var servicio = datosCita.servicio;
  var fecha    = datosCita.fecha;
  var hora     = datosCita.hora;

  if (!nombre || !apellido || !telefono || !servicio || !fecha || !hora) {
    alert('⚠️ Por favor completa todos los campos antes de agendar.');
    return;
  }

  alert(
    '✅ ¡Cita agendada con éxito!\n\n' +
    '👤 Nombre: '   + nombre + ' ' + apellido + '\n' +
    '📞 Teléfono: ' + telefono + '\n' +
    '💅 Servicio: ' + servicio + '\n' +
    '📅 Fecha: '    + fecha + '\n' +
    '🕐 Hora: '     + hora
  );

  console.log('=== CITA AGENDADA ===');
  console.log('Nombre:',   nombre, apellido);
  console.log('Teléfono:', telefono);
  console.log('Servicio:', servicio);
  console.log('Fecha:',    fecha);
  console.log('Hora:',     hora);
  console.log('Objeto completo:', datosCita);
}