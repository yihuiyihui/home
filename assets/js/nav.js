// Shared nav + "currently feeling" block for all pages.
// Edit this ONE file to change the nav/footer on every page at once.
document.write(
  '<div class="nav-bg-fill" id="navBgFill"></div>' +
  '<nav class="nav">' +
    '<div class="nav-title">Yi Hui&rsquo;s internet home</div>' +
    '<div class="nav-links">' +
      '<a href="https://yihuiyihui.github.io/home/" id="navHome">Home</a>, ' +
      '<a href="https://yihuiyihui.github.io/home/about.html" id="navAbout">About</a>, ' + '<a href="https://yihuiyihui.github.io/home/collections.html" id="navCollections">Collections</a>, ' +
      '<a href="https://yihuiyihui.github.io/home/writing.html">Writing</a>, <a href="https://chanyihui.notion.site/Chan-Yi-Hui-3e5afc151b57808595e4df3a71dd505e">Work</a>' +  
    '</div>' +
    '<div class="nav-feeling" id="feelingTrigger">' +
      '<p>Currently feeling...</p>' +
      '<p>Missing the ocean breeze in Okinawa</p>' +
    '</div>' +
  '</nav>' +
  '<div class="feeling-photo" id="feelingPhoto">' +
    '<img src="assets/images/IMG_9708.png" alt="Beach, Okinawa">' +
  '</div>'
);

// Mark the current page's nav link so it gets the "current" styling.
(function () {
  var path = window.location.pathname.split('/').pop() || 'index.html';
  var pages = {
    'about.html': 'navAbout',
    'collections.html': 'navCollections',
    'writing.html': 'navWriting'
  };
  var currentId = pages[path] || 'navHome';
  var link = document.getElementById(currentId);
  if (link) { link.classList.add('current'); }
})();

// Open only external links in a new tab.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href]').forEach(function (a) {
    if (a.hostname && a.hostname !== window.location.hostname) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer');
    }
  });
});
