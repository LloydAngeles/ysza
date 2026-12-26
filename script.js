const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
const pages = all('.page'), nav = $('nav'), audio = $('#audio');

// Pages
pages.forEach((p, i) => {
  const b = document.createElement('button');
  b.textContent = p.dataset.tab;
  b.onclick = () => go(i);
  nav.append(b);
});
let current = 0;
function go(i) {
  pages.forEach((p, n) => p.classList.toggle('on', n === i));
  [...nav.children].forEach((b, n) => b.classList.toggle('on', n === i));
  nav.hidden = i === 0;
  current = i;
  $('#num').textContent = 'Page ' + (i + 1) + ' of ' + pages.length;
  $('#prev').disabled = i === 0;
  $('#next').disabled = i === pages.length - 1;
  scrollTo({ top: 0, behavior: 'smooth' });
}
all('[data-go]').forEach(b => b.onclick = () => go(+b.dataset.go));

// Themes (pink is the default)
const themes = { pink: 'Pink', light: 'Light', dark: 'Dark' };
function setTheme(t) {
  if (!themes[t]) t = 'pink';
  document.documentElement.dataset.theme = t;
  $('#theme').textContent = themes[t];
  try { localStorage.setItem('theme', t); } catch (e) {}
}
$('#theme').onclick = () => {
  const k = Object.keys(themes);
  setTheme(k[(k.indexOf(document.documentElement.dataset.theme) + 1) % k.length]);
};
let saved; try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved);

// Music: to change the song, replace music.mp3 and edit the title and artist in index.html
const fmt = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '0:00';
const fail = () => $('#err').hidden = false;
audio.volume = 0.6;
audio.loop = true;
all('.play').forEach(b => b.onclick = () => audio.paused ? audio.play().catch(fail) : audio.pause());
function state() {
  document.body.classList.toggle('playing', !audio.paused);
  all('.play').forEach(b => b.textContent = audio.paused ? 'Play' : 'Pause');
}
audio.onplay = audio.onpause = state;
audio.onerror = fail;
const duration = () => $('#dur').textContent = fmt(audio.duration);
audio.onloadedmetadata = duration;
if (audio.readyState) duration();
audio.ontimeupdate = () => {
  const pct = audio.currentTime / audio.duration * 100 || 0;
  $('#seek').value = $('#bar').value = pct;
  $('#now').textContent = fmt(audio.currentTime);
};
$('#seek').oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };
$('#vol').oninput = e => audio.volume = e.target.value;

// Floating hearts and stars
setInterval(() => {
  if (document.hidden) return;
  const s = document.createElement('span');
  s.className = 'float';
  s.textContent = '';
  s.style.left = Math.random() * 95 + 'vw';
  s.style.width = s.style.height = 6 + Math.random() * 8 + 'px';
  s.style.borderRadius = '50% 0';
  s.style.background = 'var(--paper)';
  s.onanimationend = () => s.remove();
  document.body.append(s);
}, 900);


// Book controls
$('#prev').onclick = () => go(current - 1);
$('#next').onclick = () => go(current + 1);
go(0);
