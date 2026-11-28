// Renders the cards on videos.html and audio.html from data/videos.js or data/audio.js
// The same toolbar (search, sort, count, pages) is shown above and below the list.
(function () {
  var PER_PAGE = 10;
  var box = document.getElementById('list');
  var bars = [].slice.call(document.querySelectorAll('.toolbar'));
  var isVideo = typeof VIDEOS !== 'undefined';
  var items = isVideo ? VIDEOS.map(function (v, i) { return { n: i + 1, id: v[0], title: v[1], date: v[2] || '' }; })
                      : AUDIO.map(function (a) { return { n: a[0], title: a[1], date: a[2], mp3: a[3], img: a[4], ex: a[5] }; });
  var newestFirst = !isVideo, page = 1, term = '';   // videos: oldest first, audio: newest first (like the original site)
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function card(it) {
    var img = isVideo ? 'https://i.ytimg.com/vi/' + it.id + '/hqdefault.jpg' : it.img;
    var link = isVideo ? 'https://www.youtube.com/watch?v=' + it.id : it.mp3.replace(/\.mp3$/, '');
    var h = '<article class="card"><div class="card-img' + (isVideo ? ' playable" data-id="' + it.id : '') + '">' +
      '<img loading="lazy" src="' + esc(img) + '" alt="">' + (isVideo ? '<span class="play"></span>' : '') +
      '<span class="num">#' + it.n + '</span></div><div class="card-body">' +
      '<h2><a href="' + link + '" target="_blank" rel="noopener">#' + it.n + ' ' + esc(it.title) + '</a></h2>' +
      (it.date ? '<div class="date">' + esc(it.date) + '</div>' : '') + (it.ex ? '<p>' + esc(it.ex) + '</p>' : '');
    if (isVideo) h += '<a class="more" href="' + link + '" target="_blank" rel="noopener">Watch on YouTube &raquo;</a>';
    else h += '<audio controls preload="none" src="' + esc(it.mp3) + '"></audio><a class="more" href="' + link + '" target="_blank" rel="noopener">Podcast page &raquo;</a>';
    return h + '</div></article>';
  }
  function list() {
    var t = term.toLowerCase().trim();
    var l = items.filter(function (it) { return !t || it.title.toLowerCase().indexOf(t) > -1 || String(it.n) === t.replace('#', ''); });
    return newestFirst ? l.slice().reverse() : l;
  }
  function pagerHtml(total) {
    var last = Math.max(1, Math.ceil(total / PER_PAGE)), out = [], shown = {}, prev = 0;
    function b(p, label, cls) { out.push('<button type="button" data-p="' + p + '" class="' + (cls || '') + '">' + (label || p) + '</button>'); }
    if (page > 1) b(page - 1, '&larr; Previous');
    [1, 2, page - 1, page, page + 1, last - 1, last].forEach(function (p) { if (p >= 1 && p <= last) shown[p] = 1; });
    Object.keys(shown).map(Number).sort(function (a, c) { return a - c; }).forEach(function (p) {
      if (prev && p - prev > 1) out.push('<span>&hellip;</span>');
      b(p, null, p === page ? 'on' : ''); prev = p;
    });
    if (page < last) b(page + 1, 'Next &rarr;');
    return out.join('');
  }
  // build each toolbar once: [search] [sort] [count] ........ [pages]
  bars.forEach(function (bar) {
    bar.innerHTML = '<div class="tb-left"><input type="search" class="q" placeholder="Search by title or number..." aria-label="Search">' +
      '<button type="button" class="btn flip"></button><span class="count meta"></span></div><nav class="pager"></nav>';
  });
  function sync() {
    bars.forEach(function (bar) {
      var q = bar.querySelector('.q'); if (q !== document.activeElement) q.value = term;
      bar.querySelector('.flip').textContent = newestFirst ? 'Show oldest first' : 'Show newest first';
    });
  }
  function render(keepPage) {
    var l = list(); if (!keepPage) page = 1;
    box.innerHTML = l.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(card).join('');
    var p = pagerHtml(l.length), c = l.length + (isVideo ? ' videos' : ' talks');
    bars.forEach(function (bar) { bar.querySelector('.pager').innerHTML = p; bar.querySelector('.count').textContent = c; });
    sync();
  }
  bars.forEach(function (bar) {
    bar.querySelector('.q').addEventListener('input', function (e) { term = e.target.value; render(); });
    bar.querySelector('.flip').addEventListener('click', function () { newestFirst = !newestFirst; render(); });
    bar.querySelector('.pager').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      page = +b.getAttribute('data-p'); render(true);
      bars[0].scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  box.addEventListener('click', function (e) {
    var c = e.target.closest('.playable'); if (!c) return;
    c.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + c.getAttribute('data-id') + '?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    c.classList.remove('playable');
  });
  var m = /[?&]q=([^&]*)/.exec(location.search); if (m) term = decodeURIComponent(m[1].replace(/\+/g, ' '));
  render();
})();
