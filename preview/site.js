// Each static entry renders its own page. Mount its neighbors for continuous scrolling.
document.querySelectorAll('template[data-neighbor]').forEach(t => t.replaceWith(t.content));
const $ = (q) => document.querySelector(q);
const glyph = (id, cls='') => '<svg aria-hidden="true" class="icon '+cls+'"><use href="#'+id+'"/></svg>';
const grid = $('#projects');
const surfaces = Array.from(document.querySelectorAll('main > .page > .scene'), section => [section, portfolio[section.id]]);
portfolio.projects.forEach((p, i) => {
  const project = document.createElement('article');
  project.id = p.id;
  project.className = 'project reveal';
  project.setAttribute('aria-labelledby', p.id+'-title');
  project.innerHTML = `
    <div class="project-visual" aria-hidden="true">
      <div class="screen"><img src="${p.image}" alt="" width="960" height="540" loading="lazy"></div>
    </div>
    <div class="project-copy">
      <p class="label"><span>0${i+1}</span> ${p.category}</p>
      <h3 id="${p.id}-title">${p.title}</h3>
      <p class="description">${p.description}</p>
      <ul class="tags" aria-label="Technology">${p.stack.map(t=>'<li>'+t+'</li>').join('')}</ul>
      <div class="links">${[[p.repo,'GitHub'],[p.demo,'Live demo'],[p.study,'Case study']]
        .filter(([url])=>url)
        .map(([url,text])=>`<a class="textlink" aria-label="${p.title} ${text}" href="${url}" target="_blank" rel="noopener">${text} ${glyph('up-right','external')}</a>`).join('')}
      </div>
    </div>`;
  grid.append(project);
  surfaces.push([project,p]);
});

$('#cat-pin').src = portfolio.moodboard.cat;
$('#flower-pin').src = portfolio.moodboard.flower;
$('#contact-photo').src = portfolio.contact.portrait;

// Render pages locally, including on phones without an embedded PDF viewer.
document.querySelectorAll('[data-resume-pdf]').forEach(a => a.href = portfolio.resume.pdfUrl);
$('#resume-page').src = portfolio.resume.pageUrl;
const reader = $('#resume-reader');
const pageArea = $('.reader-scroll');
let zoom = 100;
function zoomPage(value) {
  const next = Math.min(400, Math.max(100, value));
  const scale = next / zoom;
  const x = pageArea.scrollLeft * scale;
  const y = pageArea.scrollTop * scale;
  zoom = next;
  pageArea.style.setProperty('--page-width', zoom + '%');
  pageArea.scrollTo(x, y);
  $('#zoom-reset span').textContent = zoom + '%';
  $('#zoom-out').disabled = zoom === 100;
  $('#zoom-in').disabled = zoom === 400;
}
function openDocument({title, pdfUrl, pages, year}) {
  const name = year ? title + ' · ' + year : title;
  reader.setAttribute('aria-label', name);
  $('#reader-title').textContent = name + (pages.length > 1 ? ' · ' + pages.length + ' pages' : '');
  $('#reader-pdf').href = $('#reader-download').href = pdfUrl;
  pageArea.replaceChildren(...pages.map((url, i) => {
    const image = new Image();
    image.alt = name + ', page ' + (i + 1) + ' of ' + pages.length;
    image.src = url;
    return image;
  }));
  reader.showModal();
  zoomPage(100);
  pageArea.scrollTo(0, 0);
  syncMedia();
}
$('#read-resume').addEventListener('click', () => openDocument({
  title: 'Resume', pdfUrl: portfolio.resume.pdfUrl, pages: [portfolio.resume.pageUrl]
}));
for (const result of portfolio.resume.results) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'result';
  button.setAttribute('aria-controls', reader.id);
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-label', `View ${result.title} result, ${result.year}, ${result.score}`);
  button.innerHTML = `<span>${result.title} · ${result.year}</span>
    <strong>${result.score}</strong>${glyph('magnify')}`;
  button.addEventListener('click', () => openDocument(result));
  $('.result-list').append(button);
}
$('#zoom-out').addEventListener('click', () => zoomPage(zoom - 25));
$('#zoom-in').addEventListener('click', () => zoomPage(zoom + 25));
$('#zoom-reset').addEventListener('click', () => zoomPage(100));
reader.addEventListener('close', () => {
  pageArea.replaceChildren();
  syncMedia();
});

// Keep one decoder for the entire work section, including its five cards.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const toggle = $('#motion');
let paused = false;
const players = new Map();

for(const [element, config] of surfaces){
  const gif = config.hasGifBackground && config.gifUrl;
  if(!gif && !config.posterUrl && !config.videoUrl) continue;
  const player = { config, gif, visible: false };
  if(config.posterUrl || config.videoUrl) {
    const layer = document.createElement('div');
    layer.className = 'film';
    layer.setAttribute('aria-hidden','true');
    const video = document.createElement('video');
    video.muted = video.defaultMuted = video.loop = video.playsInline = true;
    video.disablePictureInPicture = true;
    video.preload = 'none';
    if (config.posterUrl && element.id === document.body.dataset.entry) {
      video.poster = config.posterUrl;
    }
    layer.append(video);
    element.prepend(layer);
    player.video = video;
  }
  players.set(element,player);
}

function syncPlayer(element, player){
  const { config, gif, video, visible } = player;
  if (visible && video && config.posterUrl && !video.hasAttribute("poster")) {
    video.poster = config.posterUrl;
  }
  const play = visible && !document.hidden && !reader.open && !paused && !reduced.matches;
  // GIFs cannot pause. Remove them to reveal the original still or project preview.
  if(gif){
    if(!play && player.picture){
      player.picture.remove();
      player.picture = null;
      element.classList.remove('animated');
    } else if(play && !player.picture){
      const image = new Image();
      image.alt = '';
      image.className = 'backdrop';
      image.onload = () => {if(image.isConnected) element.classList.add('animated')};
      image.onerror = () => image.remove();
      element.prepend(image);
      player.picture = image;
      image.src = gif;
    }
  } else if(video && config.videoUrl){
    if(play){
      if(!video.hasAttribute('src')) video.src = config.videoUrl;
      // Browsers can refuse playback in low-power mode. Leave the poster visible.
      video.play().catch(()=>{});
    } else {
      video.pause();
      if(reduced.matches && video.hasAttribute('src')){
        video.removeAttribute('src');
        video.load();
      }
    }
  }
}

function syncMedia(){
  toggle.hidden = reduced.matches || ![...players.values()].some(p=>p.gif || p.config.videoUrl);
  toggle.classList.toggle('paused', paused);
  toggle.title = paused ? 'Play backgrounds' : 'Pause backgrounds';
  toggle.setAttribute('aria-label',toggle.title);
  players.forEach((player,element)=>syncPlayer(element,player));
}

if('IntersectionObserver' in window){
  const observer = new IntersectionObserver(entries => {
    for(const {target, isIntersecting, intersectionRatio} of entries){
      const element = target.classList.contains('page') ? target.firstElementChild : target;
      const player = players.get(element);
      player.visible = isIntersecting && intersectionRatio >= 0.001;
      syncPlayer(element,player);
    }
  }, {threshold: [0, 0.001]});
  players.forEach((_,element)=>observer.observe(element.classList.contains('scene') ? element.parentElement : element));
} else {
  players.forEach(player=>player.visible=true);
}
toggle.addEventListener('click',()=>{paused=!paused;syncMedia()});
reduced.addEventListener('change',syncMedia);
document.addEventListener('visibilitychange',syncMedia);
syncMedia();

// Start with the browser clock. An unavailable lookup should never show the owner's city.
(() => {
  const place = $('#intro-place');
  const time = $('#time');
  const options = {hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'shortOffset'};
  let clock = new Intl.DateTimeFormat('en-GB', options);
  let timer;
  function tick() {
    clearTimeout(timer);
    if (document.hidden) return;
    const now = new Date();
    time.dateTime = now.toISOString();
    time.textContent = clock.format(now);
    timer = setTimeout(tick, 60000 - now.getTime() % 60000);
  }
  place.textContent = 'Local time';
  tick();
  document.addEventListener('visibilitychange', tick);
  window.addEventListener('pageshow', tick);

  async function showVisitor() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(portfolio.intro.locationUrl, {
        cache: 'no-store', credentials: 'omit', signal: controller.signal
      });
      if (!response.ok) return;
      const data = await response.json();
      const code = data.country?.toUpperCase();
      if (!code || !/^[A-Z]{2}$/.test(code) || code === 'XX' || code === 'ZZ') return;
      const country = typeof Intl.DisplayNames === 'function'
        ? new Intl.DisplayNames(['en'], {type: 'region'}).of(code) : code;
      let city = data.city?.trim() || '';
      // Older IP databases can still return the former name of Sri Vijaya Puram.
      if (code === 'IN' && /^(port[ -]?blair|sri[ -]?vijaya[ -]?puram)$/i.test(city)) {
        city = 'Sri Vijaya Puram';
      }
      if (data.timeZone) {
        try {
          clock = new Intl.DateTimeFormat('en-GB', {...options, timeZone: data.timeZone});
        } catch { /* Keep the browser's time zone if this one is unsupported. */ }
      }
      place.textContent = [city, country].filter(Boolean).join(', ');
      tick();
    } catch { /* Offline or static-only hosting retains the local clock. */ }
    finally { clearTimeout(timeout); }
  }
  showVisitor();
})();
const menuButton = $('.menu-toggle');
const menu = $('#menu');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open',open);
}
menuButton.addEventListener('click',()=> {
  const open = !menu.classList.contains('open');
  setMenu(open);
  if(open) menu.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click', e=>{
  if(!menuButton.contains(e.target)) setMenu(false);
});
document.addEventListener('focusin', e=>{
  if(!menu.contains(e.target) && !menuButton.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e=>{
  if(e.key==='Escape' && menu.classList.contains('open')) {setMenu(false);menuButton.focus()}
});
const about = $('#about');
$('[data-about]').addEventListener('click',()=> {
  if(menu.classList.contains('open')) menuButton.focus();
  about.showModal();
});
for(const dialog of [about,reader]){
  dialog.addEventListener('click',e=>{
    if(e.target !== dialog) return;
    const rect=dialog.getBoundingClientRect();
    if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) dialog.close();
  });
}
if (location.hash==='#about') about.showModal();
let timeout;
$('.copy').addEventListener('click',async()=>{
  const email = $('.mail-row a');
  const message = $('.copy-state');
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    message.textContent='Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    message.textContent='Email selected. Use Copy to save it.';
  }
  clearTimeout(timeout);
  timeout=setTimeout(()=>{message.textContent=''},2600);
});
