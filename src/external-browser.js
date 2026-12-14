(() => {
  let pending = false;
  let bridge;
  window.MovieKombatBrowser = {
    open(url, report = () => {}) {
      if (pending) return;
      const target = new URL(url);
      if (target.protocol !== 'https:' || target.hostname !== 'www.google.com') {
        report('Недопустимый адрес поиска.'); return;
      }
      pending = true;
      let done = false;
      const finish = message => {
        if (done) return;
        done = true; pending = false; clearTimeout(timer);
        try { bridge?.cancel?.(); } catch (_) {}
        bridge = null;
        report(message);
      };
      const fail = () => finish('Не удалось запустить браузер LG. MSX не предоставил доступ к запуску.');
      const timer = setTimeout(() => finish('Браузер LG не ответил на запрос запуска. Попробуйте ещё раз.'), 5000);
      const parameters = {id:'com.webos.app.browser',params:{target:target.href,fullMode:true}};
      report('Открываем штатный браузер LG…');
      try {
        if (window.webOS?.service?.request) {
          window.webOS.service.request('luna://com.webos.applicationManager', {
            method:'launch', parameters,
            onSuccess: response => response?.returnValue === false ? fail() : finish('Запрос запуска браузера выполнен.'),
            onFailure: fail
          });
        } else if (typeof window.PalmServiceBridge === 'function') {
          bridge = new window.PalmServiceBridge();
          bridge.onservicecallback = raw => {
            try { JSON.parse(raw).returnValue === true ? finish('Запрос запуска браузера выполнен.') : fail(); }
            catch (_) { fail(); }
          };
          bridge.call('luna://com.webos.applicationManager/launch', JSON.stringify(parameters));
        } else {
          finish('Штатный браузер недоступен из этого окна. Интерфейс запуска webOS отсутствует.');
        }
      } catch (_) { fail(); }
    }
  };
})();
