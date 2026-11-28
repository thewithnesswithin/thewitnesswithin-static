// Renders videos.html and audio.html from data/videos.js and data/audio.js
(function () {
  var box = document.getElementById('list');
  var q = document.getElementById('q');
  var flip = document.getElementById('flip');
  var count = document.getElementById('count');
  var isVideo = typeof VIDEOS !== 'undefined';
  var items = (isVideo ? VIDEOS : AUDIO).slice();
  var newestFirst = !isVideo;            // audio starts newest first, videos oldest first
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function card(it) {
    if (isVideo) {
      return '<figure class="card video" data-id="' + it[0] + '"><button class="thumb" aria-label="Play ' + esc(it[1]) + '">' +
        '<img loading="lazy" src="https://i.ytimg.com/vi/' + it[0] + '/mqdefault.jpg" alt=""><span class="play"></span></button>' +
        '<figcaption><a href="https://www.youtube.com/watch?v=' + it[0] + '" target="_blank" rel="noopener">' + esc(it[1]) + '</a></figcaption></figure>';
    }
    return '<div class="card audio"><div class="t"><span class="n">#' + it[0] + '</span> <a href="' + it[3].replace(/\.mp3$/, '') + '" target="_blank" rel="noopener">' + esc(it[1]) + '</a> <span class="meta">' + esc(it[2]) + '</span></div>' +
      '<audio controls preload="none" src="' + it[3] + '"></audio></div>';
  }
  function render() {
    var term = (q.value || '').toLowerCase();
    var list = items.filter(function (it) { return !term || it[1].toLowerCase().indexOf(term) > -1; });
    if (newestFirst) list = list.slice().reverse();
    count.textContent = list.length + (isVideo ? ' videos' : ' episodes');
    box.innerHTML = list.map(card).join('');
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.thumb'); if (!b) return;
    var fig = b.parentNode, id = fig.getAttribute('data-id');
    b.outerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  });
  q.addEventListener('input', render);
  flip.addEventListener('click', function () { newestFirst = !newestFirst; flip.textContent = newestFirst ? 'Show oldest first' : 'Show newest first'; render(); });
  flip.textContent = newestFirst ? 'Show oldest first' : 'Show newest first';
  var m = /[?&]q=([^&]*)/.exec(location.search); if (m) q.value = decodeURIComponent(m[1].replace(/\+/g, ' '));
  render();
})();
