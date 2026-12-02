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
  // Misión GAMMA · viernes 4 de diciembre de 2026.
  {nombre:'GAMMA-503-01', inicio:'2026-12-04T08:00:00-07:00', fin:'2026-12-04T08:10:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-503-01.svg', pagina:'ventanas/GAMMA-503-01.html'},
  {nombre:'GAMMA-503-02', inicio:'2026-12-04T08:15:00-07:00', fin:'2026-12-04T08:25:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-503-02.svg', pagina:'ventanas/GAMMA-503-02.html'},
  {nombre:'GAMMA-503-03', inicio:'2026-12-04T08:30:00-07:00', fin:'2026-12-04T08:40:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-503-03.svg', pagina:'ventanas/GAMMA-503-03.html'},
  {nombre:'GAMMA-503-04', inicio:'2026-12-04T08:45:00-07:00', fin:'2026-12-04T08:55:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-503-04.svg', pagina:'ventanas/GAMMA-503-04.html'},
  {nombre:'GAMMA-502-01', inicio:'2026-12-04T09:00:00-07:00', fin:'2026-12-04T09:10:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-502-01.svg', pagina:'ventanas/GAMMA-502-01.html'},
  {nombre:'GAMMA-502-02', inicio:'2026-12-04T09:12:00-07:00', fin:'2026-12-04T09:22:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-502-02.svg', pagina:'ventanas/GAMMA-502-02.html'},
  {nombre:'GAMMA-502-03', inicio:'2026-12-04T09:24:00-07:00', fin:'2026-12-04T09:34:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-502-03.svg', pagina:'ventanas/GAMMA-502-03.html'},
  {nombre:'GAMMA-502-04', inicio:'2026-12-04T09:36:00-07:00', fin:'2026-12-04T09:46:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-502-04.svg', pagina:'ventanas/GAMMA-502-04.html'},
  {nombre:'GAMMA-502-05', inicio:'2026-12-04T09:48:00-07:00', fin:'2026-12-04T09:58:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-502-05.svg', pagina:'ventanas/GAMMA-502-05.html'},
  {nombre:'GAMMA-501-01', inicio:'2026-12-04T10:00:00-07:00', fin:'2026-12-04T10:10:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-501-01.svg', pagina:'ventanas/GAMMA-501-01.html'},
  {nombre:'GAMMA-501-02', inicio:'2026-12-04T10:12:00-07:00', fin:'2026-12-04T10:22:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-501-02.svg', pagina:'ventanas/GAMMA-501-02.html'},
  {nombre:'GAMMA-501-03', inicio:'2026-12-04T10:24:00-07:00', fin:'2026-12-04T10:34:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-501-03.svg', pagina:'ventanas/GAMMA-501-03.html'},
  {nombre:'GAMMA-501-04', inicio:'2026-12-04T10:36:00-07:00', fin:'2026-12-04T10:46:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-501-04.svg', pagina:'ventanas/GAMMA-501-04.html'},
  {nombre:'GAMMA-501-05', inicio:'2026-12-04T10:48:00-07:00', fin:'2026-12-04T10:58:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-501-05.svg', pagina:'ventanas/GAMMA-501-05.html'},
  {nombre:'GAMMA-504-01', inicio:'2026-12-04T11:00:00-07:00', fin:'2026-12-04T11:10:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-504-01.svg', pagina:'ventanas/GAMMA-504-01.html'},
  {nombre:'GAMMA-504-02', inicio:'2026-12-04T11:12:00-07:00', fin:'2026-12-04T11:22:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-504-02.svg', pagina:'ventanas/GAMMA-504-02.html'},
  {nombre:'GAMMA-504-03', inicio:'2026-12-04T11:24:00-07:00', fin:'2026-12-04T11:34:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-504-03.svg', pagina:'ventanas/GAMMA-504-03.html'},
  {nombre:'GAMMA-504-04', inicio:'2026-12-04T11:36:00-07:00', fin:'2026-12-04T11:46:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-504-04.svg', pagina:'ventanas/GAMMA-504-04.html'},
  {nombre:'GAMMA-504-05', inicio:'2026-12-04T11:48:00-07:00', fin:'2026-12-04T11:58:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-504-05.svg', pagina:'ventanas/GAMMA-504-05.html'},
  {nombre:'GAMMA-RECUPERACION', inicio:'2026-12-04T12:00:00-07:00', fin:'2026-12-04T13:00:00-07:00', estado:'programada', motivo:'', qr:'assets/qr-GAMMA-RECUPERACION.svg', pagina:'ventanas/GAMMA-RECUPERACION.html', etiqueta:'GAMMA-RECUPERACIÓN'}
];
window.ROCKET_TEC = {
  etiqueta: 'NUESTRA MISIÓN',
  mensaje: 'Diseñar, construir y poner a prueba\nlo que somos capaces de imaginar.'
};
