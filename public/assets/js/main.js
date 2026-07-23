document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  // Lightbox for galleries
  var galleryLinks = Array.prototype.slice.call(document.querySelectorAll('.gallery figure[data-full]'));
  if (galleryLinks.length) {
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML = '<span class="close-btn">&times;</span>' +
      '<span class="nav-arrow prev">&#10094;</span>' +
      '<img src="" alt="">' +
      '<span class="nav-arrow next">&#10095;</span>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector('img');
    var idx = 0;

    function show(i) {
      idx = (i + galleryLinks.length) % galleryLinks.length;
      lbImg.src = galleryLinks[idx].getAttribute('data-full');
      lb.classList.add('open');
    }
    galleryLinks.forEach(function (fig, i) {
      fig.addEventListener('click', function () { show(i); });
    });
    lb.querySelector('.close-btn').addEventListener('click', function () { lb.classList.remove('open'); });
    lb.querySelector('.prev').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('.next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.classList.remove('open'); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') lb.classList.remove('open');
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
  }
});
