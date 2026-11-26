// Blog sincronizado con GitHub Issues
(function () {
  var CONFIG = {
    owner: 'N4t0-tech',
    repo: 'web-portafolio',
    label: 'blog',
    perPage: 10
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtDate(iso) {
    var d = new Date(iso);
    return d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function renderMarkdownLite(text) {
    var html = esc(text || '');
    html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    var parts = html.split(/\n\s*\n/);
    return parts.map(function (p) {
      p = p.trim();
      if (!p) return '';
      return '<p>' + p.replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }

  function renderPosts(container, issues) {
    if (!issues.length) {
      container.innerHTML = '<div class="blog-post"><p class="blog-post-title">&#9733; Sin publicaciones todav&#237;a &#9733;</p><div class="blog-post-body"><p>Crea un Issue con la etiqueta <b>blog</b> en GitHub para publicarlo aqu&#237;.</p></div></div>';
      return;
    }
    container.innerHTML = issues.map(function (issue) {
      var date = fmtDate(issue.created_at);
      var labels = (issue.labels || []).filter(function (l) { return l.name !== CONFIG.label; }).map(function (l) { return esc(l.name); });
      var cat = labels.length ? labels.join(', ') : 'Blog';
      var body = renderMarkdownLite(issue.body || '');
      var comments = issue.comments || 0;
      return '' +
        '<div class="blog-post">' +
          '<p class="blog-post-date">Publicado el ' + date + ' | Categor&#237;a: ' + cat + '</p>' +
          '<p class="blog-post-title">&#9733; ' + esc(issue.title) + ' &#9733;</p>' +
          '<div class="blog-post-body">' + body + '</div>' +
          '<p class="blog-post-footer">&#128172; <a href="' + esc(issue.html_url) + '" target="_blank" rel="noopener noreferrer">Comentarios (' + comments + ')</a> &nbsp;|&nbsp; <a href="' + esc(issue.html_url) + '" target="_blank" rel="noopener noreferrer">Ver en GitHub</a></p>' +
        '</div>';
    }).join('');
  }

  function loadBlog() {
    var containers = document.querySelectorAll('[data-blog-posts]');
    if (!containers.length) return;
    var url = 'https://api.github.com/repos/' + CONFIG.owner + '/' + CONFIG.repo + '/issues?state=open&labels=' + encodeURIComponent(CONFIG.label) + '&per_page=' + CONFIG.perPage + '&sort=created&direction=desc';
    containers.forEach(function (c) { c.innerHTML = '<p style="font-size:12px;">Cargando publicaciones...</p>'; });
    fetch(url, { headers: { 'Accept': 'application/vnd.github+json' } })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        var issues = (data || []).filter(function (i) { return !i.pull_request; });
        containers.forEach(function (c) { renderPosts(c, issues); });
        var archives = document.querySelectorAll('[data-blog-archive]');
        archives.forEach(function (a) {
          if (!issues.length) { a.innerHTML = '<li>Sin publicaciones</li>'; return; }
          a.innerHTML = issues.slice(0, 5).map(function (i) {
            return '<li><a href="' + esc(i.html_url) + '" target="_blank" rel="noopener noreferrer">' + esc(i.title) + '</a></li>';
          }).join('');
        });
      })
      .catch(function () {
        containers.forEach(function (c) {
          c.innerHTML = '<div class="blog-post"><p class="blog-post-title">&#9888; No se pudo cargar el blog</p><div class="blog-post-body"><p>No se pudieron obtener las publicaciones desde GitHub. <a href="https://github.com/' + CONFIG.owner + '/' + CONFIG.repo + '/issues?q=label%3A' + encodeURIComponent(CONFIG.label) + '" target="_blank" rel="noopener noreferrer">Ver en GitHub</a>.</p></div></div>';
        });
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadBlog);
  else loadBlog();
})();
