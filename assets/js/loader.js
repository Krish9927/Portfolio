'use strict';

/**
 * loader.js
 * Fetches each section partial and injects it into its placeholder div.
 * After all partials are loaded, fires DOMContentLoaded-equivalent
 * so script.js can safely query the full DOM.
 */

const partials = [
  { id: 'page-about',    file: './assets/partials/about.html'    },
  { id: 'page-resume',   file: './assets/partials/resume.html'   },
  { id: 'page-projects', file: './assets/partials/projects.html' },
  { id: 'page-blog',     file: './assets/partials/blog.html'     },
  { id: 'page-contact',  file: './assets/partials/contact.html'  },
];

Promise.all(
  partials.map(function (p) {
    return fetch(p.file)
      .then(function (res) { return res.text(); })
      .then(function (html) {
        var el = document.getElementById(p.id);
        if (el) el.innerHTML = html;
      });
  })
).then(function () {
  // Re-run Lucide on injected content
  if (window.lucide) lucide.createIcons();

  // Dispatch custom event so script.js knows DOM is ready
  document.dispatchEvent(new Event('partials-loaded'));
});
