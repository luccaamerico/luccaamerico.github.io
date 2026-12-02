// Aponta o runtime para os arquivos locais em vez dos CDNs e resolve
// onde fica cada tela importada com <dc-import name="...">.
(function () {
  var vendor = {
    'https://unpkg.com/react@18.3.1/umd/react.production.min.js': 'lib/react.production.min.js',
    'https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js': 'lib/react-dom.production.min.js'
  };

  // Prefixo do componente -> pasta em screens/
  var folders = [
    ['Crt', 'crtgm'],
    ['Ruma', 'ruma'],
    ['YouAtende', 'youcar'],
    ['Youhub', 'youcar'],
    ['Entrelina', 'entrelina']
  ];

  function screenPath(url) {
    var name = url.slice(2, -'.dc.html'.length);
    for (var i = 0; i < folders.length; i++) {
      if (name.indexOf(folders[i][0]) === 0) {
        return 'screens/' + folders[i][1] + '/' + name + '.dc.html';
      }
    }
  }

  window.__resources = new Proxy(vendor, {
    get: function (map, key) {
      if (typeof key !== 'string') return undefined;
      if (key in map) return map[key];
      if (/^\.\/\w+\.dc\.html$/.test(key)) return screenPath(key);
    }
  });
})();
