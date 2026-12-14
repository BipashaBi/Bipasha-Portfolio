// Music is independent of the permanently silent background films.
// Nothing is loaded until the visitor explicitly enables sound.
const soundtrack = (() => {
  const control = $('#sound');
  const status = $('#sound-status');
  const urls = portfolio.audio;
  const tracks = new Map();
  let group, playing, enabled = false, context, noticeTimer;
  const duration = 650;

  function notice(message) {
    clearTimeout(noticeTimer);
    status.textContent = message;
    noticeTimer = setTimeout(() => { status.textContent = ''; }, 3200);
  }

  function draw() {
    const available = Boolean(urls[group]);
    control.hidden = !Object.values(urls).some(Boolean);
    control.setAttribute('aria-pressed', String(enabled));
    control.title = enabled ? 'Turn sound off' : 'Turn sound on';
    control.setAttribute('aria-label', control.title);
    control.querySelector('span').textContent = enabled ? (available ? 'Sound on' : 'Silent') : 'Sound off';
  }

  function getTrack(url) {
    if (!tracks.has(url)) {
      const audio = new Audio();
      audio.loop = true;
      audio.preload = 'none';
      audio.src = url;
      const track = { audio };
      if (context) {
        track.gain = context.createGain();
        track.gain.gain.value = 0;
        context.createMediaElementSource(audio).connect(track.gain).connect(context.destination);
      }
      tracks.set(url, track);
    }
    return tracks.get(url);
  }

  function level(track, value, ms) {
    if (!track.gain) {
      track.audio.volume = Math.min(1, value);
      return;
    }
    const param = track.gain.gain;
    const time = context.currentTime;
    const current = param.value;
    param.cancelScheduledValues(time);
    param.setValueAtTime(current, time);
    param.linearRampToValueAtTime(value, time + ms/1000);
  }

  function stop(track, instant) {
    clearTimeout(track.timer);
    if (instant || !track.gain) {
      track.audio.pause();
      level(track, 0, 0);
    } else {
      level(track, 0, duration);
      track.timer = setTimeout(() => track.audio.pause(), duration + 20);
    }
  }

  function sync() {
    draw();
    if (!enabled || document.hidden) {
      playing = null;
      tracks.forEach(track => stop(track, true));
      return;
    }
    const next = urls[group] ? getTrack(urls[group]) : null;
    if (playing === next) return;
    if (playing) stop(playing, false);
    playing = next;
    if (!next) return;
    clearTimeout(next.timer);
    next.audio.play().then(() => {
      if (playing === next) level(next, portfolio.audioGain[group] ?? 1, duration);
    }).catch(error => {
      if (playing !== next || error.name === 'AbortError') return;
      enabled = false;
      sync();
      notice('Sound could not start. Tap sound to retry.');
    });
  }

  control.addEventListener('click', () => {
    if (!enabled && !urls[group]) {
      notice('No soundtrack is available for this page yet.');
      return;
    }
    status.textContent = '';
    enabled = !enabled;
    if (enabled) {
      const AudioEngine = window.AudioContext || window.webkitAudioContext;
      if (!context && AudioEngine) context = new AudioEngine();
      if (context?.state === 'suspended') context.resume().catch(() => {});
    }
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pagehide', () => {
    playing = null;
    tracks.forEach(track => stop(track, true));
  });
  window.addEventListener('pageshow', sync);
  return {
    enter(id) {
      const name = portfolio[id].track;
      if (group !== name) {
        group = name;
        sync();
      }
    }
  };
})();
