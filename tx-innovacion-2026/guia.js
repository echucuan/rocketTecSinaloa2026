(() => {
  const descriptions = {
    student: ['Alumno', 'Quién hace la pregunta', 'El alumno diseña su cohete y puede consultar a Rocky desde la pantalla en la que trabaja.'],
    browser: ['Dentro del navegador', 'El laboratorio del alumno', 'Aquí se muestra la interfaz, se guarda el diseño y se calcula el vuelo. Las herramientas de Rocky también se ejecutan aquí.'],
    worker: ['Cloudflare Worker y KV', 'El intermediario', 'Revisa las solicitudes, protege la clave y añade las instrucciones para Claude. Usa los contadores de KV para aplicar límites diarios. También recibe los registros de uso.'],
    claude: ['API de Claude Haiku', 'La conversación', 'Claude interpreta la pregunta y pide las herramientas que necesita. El simulador calcula los valores y Claude redacta la explicación.'],
    database: ['Cloudflare D1', 'La bitácora de clase', 'Conserva las métricas de actividad y las conversaciones con Rocky. Cada navegador tiene un identificador al azar.'],
    panel: ['Acceso con clave', 'El panel del profesor', 'Permite consultar el uso por grupo, día, hora y pantalla, revisar preguntas repetidas y descargar datos en CSV.'],
    code: ['Claude Code · GitHub', 'Del objetivo al programa', 'El profesor describe la experiencia que quiere crear. Claude Code escribe el código y GitHub permite gestionar sus versiones.'],
    tests: ['Vitest', 'El control de calidad', 'Las pruebas automáticas revisan cada versión. Si una falla, la publicación se detiene.'],
    pages: ['GitHub Pages', 'La página publicada', 'Al pasar las pruebas, la nueva versión se publica automáticamente. El alumno la abre en su navegador.']
  };
  const nodes = document.querySelectorAll('.map button');
  const explanation = document.querySelector('.explain');
  nodes.forEach(node => {
    node.setAttribute('aria-pressed', String(node.dataset.node === 'browser'));
    node.onclick = () => {
      nodes.forEach(item => item.setAttribute('aria-pressed', String(item === node)));
      const labels = descriptions[node.dataset.node];
      [...explanation.children].forEach((element, index) => element.textContent = labels[index]);
    };
  });

  const steps = [
    [0, 'El alumno escribe en el chat de Rocky la pregunta que aparece arriba.'],
    [1, 'El navegador envía la pregunta al servidor intermediario.'],
    [2, 'El servidor revisa el grupo, el origen, el tamaño y los límites. Agrega la clave y las instrucciones y envía la pregunta a Claude.'],
    [3, 'Claude solicita ver el diseño actual del cohete.'],
    [1, 'El navegador simula el vuelo del diseño original y devuelve los números a través del intermediario.'],
    [3, 'Claude solicita una segunda simulación con las aletas más grandes.'],
    [1, 'El navegador simula el cambio en una copia y devuelve los valores de antes y después. El diseño original se conserva.'],
    [3, 'Claude explica la comparación. La respuesta aparece poco a poco en el chat de Rocky.']
  ];
  const actors = [...document.querySelectorAll('.actors span')];
  const previous = document.querySelector('#prev-step');
  const next = document.querySelector('#next-step');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  function showStep(index) {
    current = index;
    const [actor, text] = steps[index];
    actors.forEach((item, i) => item.classList.toggle('active', actor === i));
    document.querySelector('#step-label').textContent = 'Paso ' + (index + 1) + ' de 8 · ' + actors[actor].textContent;
    const message = document.querySelector('#step-text');
    message.textContent = text;
    if (!reduced.matches) {
      message.animate([{opacity: 0, transform: 'translateY(6px)'}, {opacity: 1, transform: 'translateY(0)'}], {duration: 300});
    }
    document.querySelector('.journey progress').value = index + 1;
    previous.disabled = index === 0;
    next.textContent = index === steps.length - 1 ? 'Reiniciar' : 'Siguiente';
  }
  previous.onclick = () => showStep(Math.max(current - 1, 0));
  next.onclick = () => showStep((current + 1) % steps.length);
  showStep(0);

  document.querySelectorAll('.motion-group').forEach(group => {
    const control = group.querySelector('button');
    const items = group.querySelectorAll('li');
    const cycle = group.querySelector('.cycle');
    const label = cycle ? ' ciclo' : ' flujo';
    let paused = reduced.matches;
    let timer;
    let position = 0;
    function highlight() {
      items.forEach((item, i) => item.classList.toggle('active', position === i));
    }
    function update() {
      clearInterval(timer);
      control.textContent = (paused ? 'Reanudar' : 'Pausar') + label;
      if (paused) return;
      timer = setInterval(() => {
        position = (position + 1) % items.length;
        highlight();
      }, cycle ? 1700 : 4700);
    }
    control.onclick = () => {
      paused = !paused;
      update();
    };
    highlight();
    update();
  });
})();
