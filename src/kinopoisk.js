(function () {
  // Candidate LG store ID; native launch still needs verification on a TV.
  const appId = 'com.685631.3411';
  window.MovieKombatKinopoisk = {
    open(movie) {
      const query = [movie.title, movie.year].filter(Boolean).join(' ');
      const url = 'https://www.kinopoisk.ru/index.php?kp_query=' + encodeURIComponent(query);
      const fallback = () => location.assign(url);
      if (!window.webOS?.service?.request) { fallback(); return; }
      try {
        window.webOS.service.request('luna://com.webos.applicationManager', {
          method: 'launch', parameters: { id: appId },
          onSuccess() {}, onFailure: fallback
        });
      } catch (error) { fallback(); }
    }
  };
})();
