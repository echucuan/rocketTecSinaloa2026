'use strict';
const $=id=>document.getElementById(id);
const windows=window.ROCKET_WINDOWS||[];
let records = null;
let registryFailed = false;
for(const launch of windows){
  const option=document.createElement('option');option.value=launch.nombre;option.textContent=launch.nombre;$('window').append(option);
}
function readFilters(){
  const params=new URLSearchParams(window.location.search);
  $('by-pattern').checked=params.get('vista')==='resultados';
  $('chronological').checked=!$('by-pattern').checked;
  const selected=params.get('ventana')||'';
  $('window').value=windows.some(item=>item.nombre===selected)?selected:'';
  const group=params.get('grupo')||'';
  $('group').value=['501','502','503','504'].includes(group)?group:'';
}
function text(tag,content,className){
  const node=document.createElement(tag);node.textContent=content;if(className)node.className=className;return node;
}

// Siluetas de línea para distinguir los estados incluso sin color.
const paths = {
  launch: 'M12 3v13 M7 8l5-5 5 5 M5 20h14',
  stop: 'M6 6h12v12H6z',
  straight: 'M12 21V3 M6 9l6-6 6 6',
  drift: 'M5 21v-4c0-5 4-8 13-12 M11 5h7v7',
  spin: 'M4 19c11 0 15-10 10-12-5-2-8 4-4 6 4 2 9-4 10-10',
  chute: 'M2 11a10 10 0 0 1 20 0H2z M7 11c0-5 2-8 5-10 3 2 5 5 5 10 M3 11l9 10 9-10 M8 11l4 10 4-10',
  partial: 'M3 11c2-6 8-9 15-6l3 5-7-1-4 4-7-2z M4 12l9 9 7-10',
  cross: 'M5 5l14 14 M19 5L5 19',
  fire: 'M12 2c1 5 6 6 5 11 2-1 3-3 3-4 4 9-1 13-8 13-7 0-11-7-6-13 0 3 1 4 3 5-1-5 4-7 3-12z',
  check: 'M3 12l6 6L21 6',
  part: 'M3 12l5 5 9-10 M16 17h5',
  unknown: 'M5 12h14'
};
const states = {
  'Encendió y salió de la base':['launch','Despegó','good'],
  'Encendió, pero no salió de la base':['stop','Quedó en la base','warn'],
  'No hubo encendido':['cross','Sin encendido','alert'],
  'Principalmente vertical':['straight','Vertical','good'],
  'Se desvió lateralmente':['drift','Desvío lateral','warn'],
  'Presentó giros u oscilaciones':['spin','Giros u oscilaciones','warn'],
  'No pude distinguirla':['unknown','No distinguible','muted'],
  'Se desplegó completamente':['chute','Despliegue completo','good'],
  'Se desplegó parcialmente':['partial','Despliegue parcial','warn'],
  'No se desplegó':['cross','Sin despliegue','alert'],
  'No pude observarlo':['unknown','No observado','muted'],
  'Quemaduras':['fire','Quemaduras','alert'],
  'Recuperado completo':['check','Completa','good'],
  'Recuperado parcialmente':['part','Parcial','warn'],
  'No recuperado':['cross','Sin recuperar','alert'],
  'No salió de la base':['stop','En la base','muted']
};
function statusLine(value){
  const [symbol,label,tone]=states[value] || ['unknown','Sin dato','muted'];
  const line=text('span','','state '+tone);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');
  svg.setAttribute('aria-hidden','true');
  const path=document.createElementNS(svg.namespaceURI,'path');
  path.setAttribute('d',paths[symbol]);
  svg.append(path);
  line.append(svg,text('span',label));
  return line;
}
function cell(label,value){
  const section=text('div','','phase');
  section.append(text('span',label,'field-label'),statusLine(value));
  return section;
}
const dateFormat=new Intl.DateTimeFormat('es-MX',{day:'numeric',month:'long',year:'numeric',timeZone:'America/Mazatlan'});

function teamIdentity(record,withDate=false){
    const identity=text('div','','identity');
    const team=window.ROCKET_CATALOG?.equipo(record.grupo,record.equipo);
    const logo=document.createElement('img');
    logo.src=team?'../'+team.logo:'../assets/rocket-tec-oficial.png';
    logo.alt='';logo.width=56;logo.height=56;logo.loading='lazy';
    const info=text('div','','team-info');
    const link=text('a',record.nombre);
    link.href=record.pagina;
    link.className='flight-link';
    link.setAttribute('aria-haspopup','dialog');
    link.setAttribute('aria-label','Consultar bitácora de '+record.nombre+' en '+record.ventana+' a las '+record.hora);
    const title=text('h3','');
    title.append(link);
    info.append(text('span',record.ventana+' · '+(withDate?record.fecha+' · ':'')+record.hora+' h','slot'),title,
      text('span','Grupo '+record.grupo+' · Equipo '+record.equipo+(record.prueba?' · Prueba':''),'team'));
    identity.append(logo,info);
    return identity;
}

function phases(record,showDamage=false){
  const chute=cell('Paracaídas',record.paracaidas);
  if(record.dano_paracaidas==='Quemaduras')chute.append(statusLine('Quemaduras'));
  else if(showDamage)chute.append(text('span',record.dano_paracaidas||'Daño sin registrar','damage-note'));
  return [cell('Despegue',record.resultado),cell('Trayectoria',record.trayectoria),chute,cell('Recuperación',record.recuperacion)];
}

function renderPatterns(flights){
  const groups=new Map();
  for(const record of flights){
    const key=JSON.stringify([record.resultado,record.trayectoria,record.paracaidas,
      record.dano_paracaidas,record.recuperacion].map(value=>
        !value || ['Resultado no declarado','Trayectoria no declarada','Recuperación no declarada'].includes(value)?'':value));
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(record);
  }
  for(const members of [...groups.values()].sort((a,b)=>b.length-a.length)){
    const details=document.createElement('details');
    details.className='pattern';
    const summary=document.createElement('summary');
    const qty=text('span','','frequency');
    qty.append(text('strong',String(members.length)),text('span',members.length===1?'vuelo':'vuelos'));
    summary.append(qty,...phases(members[0],true));
    const list=text('ul','','members');
    for(const member of members){
      const item=document.createElement('li');
      item.append(teamIdentity(member,true));
      list.append(item);
    }
    details.append(summary,list);
    $('patterns').append(details);
  }
  return groups.size;
}

function render(){
  const selected=$('window').value,group=$('group').value;
  $('title').textContent=selected?'Lanzamientos / '+selected:'Todos los lanzamientos';
  document.title=(selected||'Lanzamientos')+' · Bitácoras · Rocket Tec';
  $('back').href=selected?'../ventanas/'+encodeURIComponent(selected)+'.html':'../index.html';
  $('back').textContent=selected?'← Volver a '+selected:'← Volver a la pantalla principal';
  $('register').href=selected?'index.html?ventana='+encodeURIComponent(selected):'index.html';
  if (records === null) {
    $('empty').hidden = true;
    $('records').replaceChildren();
    $('count').textContent = registryFailed
      ? 'No se pudo cargar el listado. Recarga la página para volver a intentarlo.'
      : 'Cargando bitácoras…';
    return;
  }
  const filtered = records.filter(record => /^publicadas\/[A-Z0-9-]+\/index\.html$/.test(record.pagina) &&
    (!selected || record.ventana === selected) && (!group || record.grupo === group));
  filtered.sort((a, b) => (b.fecha + 'T' + b.hora).localeCompare(a.fecha + 'T' + a.hora));
  const examples=filtered.filter(record=>record.prueba).length,flights=filtered.length-examples;
  $('count').textContent=flights+' lanzamiento'+(flights===1?'':'s')+' publicado'+(flights===1?'':'s')+(examples?' · '+examples+' bitácora'+(examples===1?'':'s')+' de prueba':'');
  const grouped=$('by-pattern').checked;
  const visible=grouped?filtered.filter(record=>!record.prueba):filtered;
  $('empty').hidden=visible.length>0;
  $('empty-note').textContent='Las bitácoras'+(selected?' de '+selected:'')+(group?' del grupo '+group:'')+' aparecerán aquí después de que el profesor las revise y las incorpore al sitio.';
  $('all-windows').hidden=!selected&&!group;
  $('all-windows').href=grouped?'lanzamientos.html?vista=resultados':'lanzamientos.html';
  $('records').replaceChildren();
  $('patterns').replaceChildren();
  $('patterns').hidden=!grouped || !visible.length;
  $('board').hidden=grouped || !visible.length;
  if(grouped){
    const total=renderPatterns(visible);
    $('count').textContent=flights+' '+(flights===1?'vuelo':'vuelos')+' · '+total+' '+(total===1?'patrón de vuelo':'patrones de vuelo');
    return;
  }
  let day='';
  for(const record of filtered){
    if(day!==record.fecha){
      day=record.fecha;
      $('records').append(text('h2',dateFormat.format(new Date(day+'T12:00:00-07:00')),'day'));
    }
    const row=text('article','','flight');
    row.append(teamIdentity(record),...phases(record));
    $('records').append(row);
  }
}
$('filters').addEventListener('submit',event=>event.preventDefault());
for(const id of ['window','group','by-pattern','chronological'])$(id).addEventListener('change',()=>{
  const params=new URLSearchParams();if($('window').value)params.set('ventana',$('window').value);if($('group').value)params.set('grupo',$('group').value);
  if($('by-pattern').checked)params.set('vista','resultados');
  const search=params.toString();window.history.replaceState(null,'',window.location.pathname+(search?'?'+search:''));render();
});
window.addEventListener('popstate',()=>{readFilters();render();});
const detail=$('flight-detail');
const frame=$('detail-frame');
let detailTrigger=null;
function closeDetail(){
  if(detail.open)detail.close();
}
$('detail-close').addEventListener('click',closeDetail);
detail.addEventListener('click',event=>{
  if(event.target!==detail)return;
  const bounds=detail.getBoundingClientRect();
  if(event.clientX<bounds.left || event.clientX>bounds.right ||
     event.clientY<bounds.top || event.clientY>bounds.bottom)closeDetail();
});
detail.addEventListener('close',()=>{
  frame.removeAttribute('src');
  document.body.classList.remove('detail-open');
  if(detailTrigger?.isConnected)detailTrigger.focus({preventScroll:true});
  detailTrigger=null;
});
frame.addEventListener('load',()=>{
  const doc=frame.contentDocument;
  if(!detail.open || !doc)return;
  doc.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();closeDetail();}
  });
  // La navegación de regreso de la ficha devuelve al tablero que la abrió.
  doc.querySelector('nav a')?.addEventListener('click',event=>{
    event.preventDefault();
    closeDetail();
  });
});
document.querySelector('main').addEventListener('click',event=>{
  const item=event.target.closest('.flight, .members li');
  const link=item?.querySelector('.flight-link');
  if(!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
     typeof detail.showModal!=='function')return;
  event.preventDefault();
  detailTrigger=link;
  const label=link.getAttribute('aria-label').replace(/^Consultar bitácora de /,'');
  $('detail-title').textContent=label;
  frame.title='Bitácora de '+label;
  frame.src=link.href;
  detail.showModal();
  document.body.classList.add('detail-open');
});
window.addEventListener('popstate',closeDetail);
readFilters();
render();

const registry = document.createElement('script');
registry.src = 'publicadas/registros.js?v=' + Date.now();
function finishRegistryLoad() {
  if (Array.isArray(window.ROCKET_FLIGHTS)) records = window.ROCKET_FLIGHTS;
  else registryFailed = true;
  render();
}
registry.addEventListener('load', finishRegistryLoad);
registry.addEventListener('error', finishRegistryLoad);
document.head.append(registry);
