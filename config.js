// Cambia estos dos textos para actualizar el mensaje de la pantalla.
// No se requiere instalación, base de datos ni compilación.
// Agrega ventanas a esta lista con fecha ISO y zona horaria de Sinaloa (-07:00).
// La pantalla selecciona la ventana abierta o la siguiente y avanza al terminar.
window.ROCKET_WINDOWS = [
  // estado: 'programada', 'cancelada' o 'exitosa'. El resultado se conserva al publicar.
  {nombre:'ALFA-1', inicio:'2026-11-10T08:30:00-07:00', fin:'2026-11-10T11:30:00-07:00', estado:'programada', motivo:''},
  {nombre:'ALFA-2', inicio:'2026-11-11T07:00:00-07:00', fin:'2026-11-11T08:00:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-ALFA-2.png', pagina:'https://echucuan.github.io/rocketTecSinaloa2026/ventanas/ALFA-2.html'},
  {nombre:'ALFA-3', inicio:'2026-11-11T10:00:00-07:00', fin:'2026-11-11T11:00:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-ALFA-3.png', pagina:'https://echucuan.github.io/rocketTecSinaloa2026/ventanas/ALFA-3.html'},
  {nombre:'ALFA-4', inicio:'2026-11-13T07:30:00-07:00', fin:'2026-11-13T08:30:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-ALFA-4.png', pagina:'https://echucuan.github.io/rocketTecSinaloa2026/ventanas/ALFA-4.html'},
  {nombre:'ALFA-5', inicio:'2026-11-13T10:30:00-07:00', fin:'2026-11-13T11:30:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-ALFA-5.png', pagina:'https://echucuan.github.io/rocketTecSinaloa2026/ventanas/ALFA-5.html'},
  {nombre:'BETA-1', inicio:'2026-11-25T08:00:00-07:00', fin:'2026-11-25T12:00:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-BETA-1.png', pagina:'https://echucuan.github.io/rocketTecSinaloa2026/ventanas/BETA-1.html'},
  {nombre:'BETA-2', inicio:'2026-11-27T08:00:00-07:00', fin:'2026-11-27T12:00:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-BETA-2.png', pagina:'https://echucuan.github.io/rocketTecSinaloa2026/ventanas/BETA-2.html'},
  {nombre:'BETA-3', inicio:'2026-12-01T08:00:00-07:00', fin:'2026-12-01T12:00:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-BETA-3.png', pagina:'https://echucuan.github.io/rocketTecSinaloa2026/ventanas/BETA-3.html'},
  {nombre:'BETA-4', inicio:'2026-12-02T08:00:00-07:00', fin:'2026-12-02T12:00:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-BETA-4.png', pagina:'https://echucuan.github.io/rocketTecSinaloa2026/ventanas/BETA-4.html'},
  {nombre:'GAMMA', fecha:'2026-12-04', estado:'pendiente', qr:'assets/qr-GAMMA.png', pagina:'ventanas/GAMMA.html'}
];
window.ROCKET_TEC = {
  etiqueta: 'NUESTRA MISIÓN',
  mensaje: 'Diseñar, construir y poner a prueba\nlo que somos capaces de imaginar.'
};
