// Behaviour for the blog pages (Writing list + posts).
(function () {
  var body = document.body;
  var MOBILE_BREAKPOINT = 720; // same as the rest of the site

  // ---- Mobile mode (the nav styles in site.css rely on this class) ----
  function checkMobile() {
    body.classList.toggle('is-mobile', window.innerWidth <= MOBILE_BREAKPOINT);
  }
  window.addEventListener('resize', checkMobile);
  checkMobile();

  // ---- "Currently feeling" photo, same as the other pages ----
  var feelingTrigger = document.getElementById('feelingTrigger');
  var feelingPhoto = document.getElementById('feelingPhoto');
  if (feelingTrigger && feelingPhoto) {
    feelingTrigger.addEventListener('mouseenter', function () { feelingPhoto.classList.add('is-visible'); });
    feelingTrigger.addEventListener('mouseleave', function () { feelingPhoto.classList.remove('is-visible'); });
    feelingTrigger.addEventListener('touchstart', function (e) {
      e.preventDefault();
      feelingPhoto.classList.toggle('is-visible');
    }, { passive: false });
  }

  // ---- Writing page: hovering a post shows its picture on the right ----
  var list = document.getElementById('blogList');
  var previewImg = document.getElementById('blogPreviewImg');
  var previewCaption = document.getElementById('blogPreviewCaption');
  if (list && previewImg && previewCaption) {
    var rows = list.querySelectorAll('.blog-row');
    var shownSrc = previewImg.getAttribute('src');
    var swapTimer = null;

    // Preload preview pictures so hovering feels instant — but only after
    // the page has finished loading, so the list itself appears quickly.
    // Skipped on phones, where the preview isn't shown.
    window.addEventListener('load', function () {
      if (body.classList.contains('is-mobile')) { return; }
      setTimeout(function () {
        rows.forEach(function (row) {
          if (row.dataset.image) { new Image().src = row.dataset.image; }
        });
      }, 300);
    });

    function show(row) {
      rows.forEach(function (r) { r.classList.toggle('is-current', r === row); });
      list.classList.add('is-active');
      previewCaption.textContent = row.dataset.title;
      var src = row.dataset.image;
      if (!src || src === shownSrc) { previewImg.hidden = !src; return; }
      shownSrc = src;
      previewImg.classList.add('is-swapping');
      clearTimeout(swapTimer);
      swapTimer = setTimeout(function () {
        previewImg.src = src;
        previewImg.hidden = false;
        previewImg.classList.remove('is-swapping');
      }, 120);
    }

    rows.forEach(function (row) {
      row.addEventListener('mouseenter', function () { show(row); });
      row.addEventListener('focus', function () { show(row); });
    });
    list.addEventListener('mouseleave', function () {
      list.classList.remove('is-active');
      rows.forEach(function (r) { r.classList.remove('is-current'); });
    });
  }

  // ---- Post page: contents list built from the section headings ----
  var postBody = document.getElementById('postBody');
  var toc = document.getElementById('postToc');
  if (postBody && toc) {
    var headings = postBody.querySelectorAll('h2');
    if (!headings.length) {
      toc.parentNode.style.visibility = 'hidden';
      return;
    }
    var links = [];
    headings.forEach(function (h, i) {
      if (!h.id) {
        h.id = (h.textContent || 'section-' + i).toLowerCase()
          .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section-' + i;
      }
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      toc.appendChild(a);
      links.push(a);
    });

    // Highlight the section you're currently reading.
    function update() {
      var current = -1;
      var line = 160; // a little below the nav
      headings.forEach(function (h, i) {
        if (h.getBoundingClientRect().top <= line) { current = i; }
      });
      links.forEach(function (a, i) { a.classList.toggle('is-active', i === current); });
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();
