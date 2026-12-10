if (/^https?:$/.test(window.location.protocol) && window.location.pathname.endsWith('/index.html')) {
  const cleanUrl = window.location.pathname.slice(0, -'index.html'.length);
  window.history.replaceState(window.history.state, '', cleanUrl + window.location.search + window.location.hash);
}
