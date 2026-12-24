/* Runs in <head>: sets the theme before the first paint and loads the stylesheet.
   js/start.js then loads the data files and the app in order. Both add a timestamp,
   so a new plan or app version is never served from a stale browser cache. */
(function(){
  var theme = 'dark';
  try { theme = localStorage.getItem('food_theme') === 'light' ? 'light' : 'dark'; } catch(e){}
  document.documentElement.dataset.theme = theme;
  var site = document.currentScript.src.replace(/js\/boot\.js.*$/, ''); // so the guide, one folder down, can use this file too
  document.write('<link rel="stylesheet" href="' + site + 'css/app.css?v=' + Date.now() + '">');
})();
