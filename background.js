const audio = document.querySelector('#background-audio');
const toggle = document.querySelector('#sound-toggle');
const hint = document.querySelector('#sound-hint');
let enabled = true;
try {
  enabled = sessionStorage.getItem('background-sound') !== 'off';
} catch {}

function updateButton() {
  const playing = enabled && !audio.paused;
  toggle.setAttribute('aria-pressed', String(playing));
  toggle.setAttribute('aria-label', playing ? 'Отключить звук фона' : 'Включить звук фона');
}

function startAudio() {
  if (!enabled || document.hidden) return;
  audio.play().then(() => {
    if (!enabled) audio.pause();
    updateButton();
  }).catch(updateButton);
}

function dismissHint() {
  hint.hidden = true;
  toggle.removeAttribute('aria-describedby');
}

toggle.addEventListener('click', () => {
  enabled = !enabled || audio.paused;
  try {
    sessionStorage.setItem('background-sound', enabled ? 'on' : 'off');
  } catch {}
  if (enabled) startAudio();
  else audio.pause();
  updateButton();
});

function handleInteraction(event) {
  dismissHint();
  if (!toggle.contains(event.target) && audio.paused) startAudio();
}
document.addEventListener('pointerdown', handleInteraction, { passive: true });
document.addEventListener('click', handleInteraction);
document.addEventListener('keydown', handleInteraction);
audio.addEventListener('play', updateButton);
audio.addEventListener('pause', updateButton);
window.addEventListener('pagehide', () => audio.pause());
window.addEventListener('pageshow', startAudio);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) audio.pause();
  else startAudio();
});
startAudio();
