const replayButton = document.querySelector('.attractor-replay');
const lightMode = document.getElementById('light-mode');
replayButton.hidden = false;
replayButton.addEventListener('click', () => {
  const picture = document.querySelector(lightMode.checked ? '.attractor-light' : '.attractor-dark');
  const animation = picture.querySelector('source[type="image/png"]');
  let replay = picture.querySelector('[data-attractor-replay]');
  if (!replay) {
    replay = document.createElement('source');
    replay.dataset.attractorReplay = '';
    replay.type = 'image/png';
    picture.prepend(replay);
  }

  const url = new URL(animation.srcset, document.baseURI);
  url.searchParams.set('replay', String(Date.now()));
  replay.srcset = url.href;
});
