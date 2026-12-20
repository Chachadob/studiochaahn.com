// 게임 페이지: 영상은 누를 때만 유튜브를 불러오고(그 전엔 우리 썸네일만), 스크린샷 줄은 PC에서 좌우 버튼으로 넘김.
document.querySelectorAll('a.player[data-yt]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
    f.title = a.getAttribute('aria-label') || 'YouTube';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    var box = document.createElement('div');
    box.className = a.className;
    box.appendChild(f);
    a.replaceWith(box);
  });
});
document.querySelectorAll('.media .shots').forEach(function (row) {
  var wrap = row.parentNode;
  var prev = document.createElement('button'), next = document.createElement('button');
  prev.className = 'shots-nav prev'; prev.type = 'button'; prev.setAttribute('aria-label', '이전'); prev.textContent = '‹';
  next.className = 'shots-nav next'; next.type = 'button'; next.setAttribute('aria-label', '다음'); next.textContent = '›';
  function step(d) { row.scrollBy({ left: d * row.clientWidth * 0.9, behavior: 'smooth' }); }
  prev.onclick = function () { step(-1); }; next.onclick = function () { step(1); };
  function update() {
    prev.disabled = row.scrollLeft < 4;
    next.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 4;
  }
  row.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  wrap.appendChild(prev); wrap.appendChild(next); wrap.classList.add('has-nav');
  update();
});
