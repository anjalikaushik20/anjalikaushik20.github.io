// Clips play only while on screen, and each one can be paused.
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var videos = document.querySelectorAll('.clip video');

  function sync(video) {
    var button = video.parentNode.querySelector('.toggle');
    button.classList.toggle('paused', video.paused);
    button.setAttribute('aria-label', (video.paused ? 'Play' : 'Pause') + ' clip: ' + video.getAttribute('aria-label'));
  }

  videos.forEach(function (video) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'toggle';
    button.addEventListener('click', function () {
      if (video.paused) { video.dataset.held = ''; video.play(); }
      else { video.dataset.held = '1'; video.pause(); }
    });
    video.parentNode.appendChild(button);
    video.addEventListener('play', function () { sync(video); });
    video.addEventListener('pause', function () { sync(video); });
    if (still) video.dataset.held = '1';
    sync(video);
  });

  if (!('IntersectionObserver' in window)) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (!entry.isIntersecting) video.pause();
      else if (!video.dataset.held) video.play().catch(function () {});
    });
  }, { threshold: 0.25 });
  videos.forEach(function (video) { observer.observe(video); });
})();
