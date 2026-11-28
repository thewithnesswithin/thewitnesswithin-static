// Home page slider: shows the slides from data/slides.js in random order
(function () {
  var box = document.getElementById('slider'); if (!box || typeof SLIDES === 'undefined') return;
  var s = SLIDES.slice(); for (var i = s.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = s[i]; s[i] = s[j]; s[j] = t; }
  function esc(x) { return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var PLAY = '<svg class="play-icon" viewBox="0 0 68 48"><rect width="68" height="48" rx="10" fill="rgba(0,0,0,0.7)"/><polygon points="27,13 27,35 50,24" fill="white"/></svg>';
  var h = '<div class="track">';
  s.forEach(function (x, n) {
    h += '<div class="slide' + (n ? '' : ' active') + '"><a href="' + esc(x[3]) + '"' + (/^http/.test(x[3]) ? ' target="_blank" rel="noopener"' : '') + '><img src="' + esc(x[0]) + '" alt="">' + PLAY +
      '<div class="overlay"><span class="badge">' + esc(x[1]) + '</span><div class="stitle">' + esc(x[2]) + '</div></div></a></div>';
  });
  h += '</div><button class="nav prev" aria-label="Previous">&#10094;</button><button class="nav next" aria-label="Next">&#10095;</button><div class="dots">';
  s.forEach(function (x, n) { h += '<button class="dot' + (n ? '' : ' active') + '" data-i="' + n + '" aria-label="Slide ' + (n + 1) + '"></button>'; });
  box.innerHTML = h + '</div>';
  var slides = box.querySelectorAll('.slide'), dots = box.querySelectorAll('.dot'), cur = 0, timer;
  function go(n) { slides[cur].classList.remove('active'); dots[cur].classList.remove('active'); cur = (n + slides.length) % slides.length; slides[cur].classList.add('active'); dots[cur].classList.add('active'); }
  function auto() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 6000); }
  box.querySelector('.prev').onclick = function () { go(cur - 1); auto(); };
  box.querySelector('.next').onclick = function () { go(cur + 1); auto(); };
  box.querySelectorAll('.dot').forEach(function (d) { d.onclick = function () { go(+d.getAttribute('data-i')); auto(); }; });
  auto();
})();
