(() => {
  'use strict';

  const teams = window.ROCKET_CATALOG;
  const launches = [];
  for (const windowInfo of window.ROCKET_WINDOWS || []) {
    const match = /^GAMMA-(50[1-4])-(\d{2})$/.exec(windowInfo.nombre);
    if (!match) continue;
    const [, group, number] = match;
    const start = Date.parse(windowInfo.inicio);
    const end = Date.parse(windowInfo.fin);
    if (!Number.isFinite(start) || !(end > start)) continue;
    launches.push({...windowInfo, group, number, start, end});
  }
  launches.sort((a, b) => a.start - b.start);

  const groups = new Map();
  for (const launch of launches) {
    if (!groups.has(launch.group)) groups.set(launch.group, []);
    groups.get(launch.group).push(launch);
  }
  const pages = Array.from(groups.entries());
  if (!pages.length) return;

  const home = document.getElementById('mission-home');
  const board = document.getElementById('airport-board');
  const page = board.parentElement;
  const open = document.getElementById('airport-open');
  const pause = document.getElementById('airport-pause');
  const heading = document.getElementById('airport-group');
  const subtitle = document.getElementById('airport-date');
  const table = document.getElementById('airport-rows');
  const brief = board.querySelector('.airport-brief');
  const briefLabel = brief.querySelector('.airport-brief-label');
  const briefTeam = brief.querySelector('.airport-brief-team');
  const fullscreen = document.getElementById('fullscreen');
  const fullscreenNext = fullscreen.nextSibling;
  const controls = board.querySelector('.airport-controls');
  const timeZone = 'America/Mazatlan';
  const formatTime = new Intl.DateTimeFormat('es-MX', {timeZone, hour:'2-digit', minute:'2-digit', hourCycle:'h23'});
  const formatDate = new Intl.DateTimeFormat('es-MX', {timeZone, day:'numeric', month:'long', year:'numeric'});
  const rotationDelay = 45000;

  let pageIndex = 0;
  let paused = false;
  let rotationTimer;
  let clockTimer;
  let activeRows = [];

  function formatDuration(seconds) {
    const days = Math.floor(seconds / 86400);
    const parts = [Math.floor(seconds % 86400 / 3600), Math.floor(seconds % 3600 / 60), seconds % 60];
    const clock = parts.map(part => String(part).padStart(2, '0')).join(':');
    return days ? days + ':' + clock : clock;
  }

  function updateClocks(now = Date.now()) {
    const upcoming = launches.filter(launch => launch.end > now &&
      launch.estado !== 'cancelada' && launch.estado !== 'exitosa');
    const current = upcoming.find(launch => launch.start <= now);
    const next = upcoming.find(launch => launch.start > now);
    const featured = current || next;
    const briefKey = featured ? featured.nombre + (current ? '-open' : '-next') : 'closed';
    if (brief.dataset.window !== briefKey) {
      brief.dataset.window = briefKey;
      brief.dataset.state = current ? 'open' : next ? 'next' : 'closed';
      briefLabel.textContent = current ? 'Ventana abierta' : next ? 'Próxima ventana' : 'Jornada finalizada';
      if (featured) {
        const team = teams?.equipo(featured.group, featured.number);
        const time = formatTime.format(current ? featured.end : featured.start);
        briefTeam.textContent = (team?.nombre || 'Equipo ' + featured.number) + ' · G' + featured.group +
          (current ? ' · cierre ' : ' · ') + time;
      } else {
        briefTeam.textContent = 'Ventanas programadas concluidas';
      }
    }
    for (const {launch, row, clock, teamMeta} of activeRows) {
      let phase;
      let label;
      if (launch.estado === 'cancelada' || launch.estado === 'exitosa') {
        phase = 'closed';
        label = launch.estado === 'cancelada' ? 'Ventana cancelada' : 'Ventana exitosa';
      } else if (now >= launch.end) {
        phase = 'closed';
        label = 'Ventana cerrada';
      } else if (now < launch.start) {
        phase = 'before';
        label = 'T− ' + formatDuration(Math.ceil((launch.start - now) / 1000));
      } else if (now - launch.start < 1000) {
        phase = 'open';
        label = 'T = 0';
      } else {
        phase = 'open';
        label = 'T+ ' + formatDuration(Math.floor((now - launch.start) / 1000));
      }
      if (row.dataset.phase !== phase) row.dataset.phase = phase;
      const isNext = launch === next;
      row.classList.toggle('airport-next-window', isNext);
      const meta = 'Equipo ' + launch.number + (phase === 'open' ? ' · En ventana' : isNext ? ' · Próxima' : '');
      if (teamMeta.textContent !== meta) teamMeta.textContent = meta;
      if (clock.textContent !== label) clock.textContent = label;
    }
  }

  function renderGroup() {
    const [group, flights] = pages[pageIndex];
    heading.textContent = 'Grupo ' + group;
    subtitle.textContent = formatDate.format(flights[0].start) + ' · Hora de Sinaloa';
    table.replaceChildren();
    activeRows = flights.map(launch => {
      const team = teams?.equipo(group, launch.number);
      const slot = formatTime.format(launch.start) + '–' + formatTime.format(launch.end);
      const row = document.createElement('tr');

      const teamCell = document.createElement('th');
      teamCell.scope = 'row';
      const teamLabel = document.createElement('div');
      teamLabel.className = 'airport-team';
      const logo = document.createElement('img');
      logo.src = team?.logo || 'assets/rocket-tec-oficial.png';
      logo.alt = '';
      logo.width = 64;
      logo.height = 64;
      const identity = document.createElement('div');
      const teamLink = document.createElement('a');
      teamLink.href = launch.pagina || 'ventanas/' + launch.nombre + '.html';
      teamLink.textContent = team?.nombre || 'Equipo ' + launch.number;
      const compactTime = document.createElement('span');
      compactTime.className = 'airport-compact-time';
      compactTime.textContent = slot;
      const teamMeta = document.createElement('span');
      teamMeta.className = 'airport-team-meta';
      identity.append(teamMeta, teamLink, compactTime);
      teamLabel.append(logo, identity);
      teamCell.append(teamLabel);

      const scheduleCell = document.createElement('td');
      scheduleCell.className = 'airport-schedule';
      scheduleCell.textContent = slot;
      const clock = document.createElement('td');
      clock.className = 'airport-time';
      const qrCell = document.createElement('td');
      qrCell.className = 'airport-qr-cell';
      if (launch.qr) {
        const qrLink = document.createElement('a');
        qrLink.className = 'airport-qr';
        qrLink.href = teamLink.href;
        qrLink.setAttribute('aria-label', 'Abrir ficha de ' + teamLink.textContent);
        const qr = document.createElement('img');
        qr.src = launch.qr;
        qr.alt = '';
        qr.width = 96;
        qr.height = 96;
        qrLink.append(qr);
        qrCell.append(qrLink);
      }

      row.append(teamCell, scheduleCell, clock, qrCell);
      table.append(row);
      return {launch, row, clock, teamMeta};
    });
    updateClocks();
  }

  function restartRotation() {
    clearInterval(rotationTimer);
    if (!paused && !board.hidden) {
      rotationTimer = setInterval(() => changeGroup(1), rotationDelay);
    }
  }

  function changeGroup(step) {
    pageIndex = (pageIndex + step + pages.length) % pages.length;
    renderGroup();
  }

  function moveManually(step) {
    changeGroup(step);
    restartRotation();
  }

  function showBoard() {
    if (!board.hidden) return;
    controls.append(fullscreen);
    fullscreen.classList.replace('fullscreen', 'airport-control');
    home.hidden = true;
    board.hidden = false;
    page.classList.add('airport-active');
    renderGroup();
    restartRotation();
    clockTimer = setInterval(updateClocks, 1000);
    heading.focus();
  }

  open.addEventListener('click', showBoard);

  document.getElementById('airport-close').addEventListener('click', () => {
    clearInterval(rotationTimer);
    clearInterval(clockTimer);
    document.body.insertBefore(fullscreen, fullscreenNext);
    fullscreen.classList.replace('airport-control', 'fullscreen');
    const url = new URL(location.href);
    if (url.searchParams.get('vista') === 'tv') {
      url.searchParams.delete('vista');
      history.replaceState(null, '', url.href);
    }
    board.hidden = true;
    page.classList.remove('airport-active');
    home.hidden = false;
    open.focus();
  });

  document.getElementById('airport-prev').addEventListener('click', () => moveManually(-1));
  document.getElementById('airport-next').addEventListener('click', () => moveManually(1));
  pause.addEventListener('click', () => {
    paused = !paused;
    pause.textContent = paused ? 'Reanudar rotación' : 'Pausar rotación';
    restartRotation();
  });

  open.hidden = false;
  if (new URLSearchParams(location.search).get('vista') === 'tv') {
    const now = Date.now();
    const first = launches.find(launch => launch.end > now &&
      launch.estado !== 'cancelada' && launch.estado !== 'exitosa');
    if (first) pageIndex = pages.findIndex(([group]) => group === first.group);
    showBoard();
  }
})();
