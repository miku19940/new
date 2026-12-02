// 画像スライダー（複数対応・自動送り）
document.querySelectorAll('[data-slider]').forEach(function (slider) {
  var track = slider.querySelector('.slides');
  var imgs = track.querySelectorAll('img');
  var dotsWrap = slider.querySelector('.s-dots');
  var prev = slider.querySelector('.s-prev');
  var next = slider.querySelector('.s-next');
  var i = 0;

  if (imgs.length <= 1) {
    if (prev) prev.style.display = 'none';
    if (next) next.style.display = 'none';
    return;
  }

  imgs.forEach(function (_, idx) {
    var b = document.createElement('button');
    if (idx === 0) b.className = 'active';
    b.addEventListener('click', function () { go(idx); });
    dotsWrap.appendChild(b);
  });

  function go(n) {
    i = (n + imgs.length) % imgs.length;
    track.style.transform = 'translateX(' + (-i * 100) + '%)';
    dotsWrap.querySelectorAll('button').forEach(function (d, idx) {
      d.classList.toggle('active', idx === i);
    });
  }

  if (prev) prev.addEventListener('click', function () { go(i - 1); });
  if (next) next.addEventListener('click', function () { go(i + 1); });
  setInterval(function () { go(i + 1); }, 5000);
});
