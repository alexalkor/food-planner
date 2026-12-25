(function(){
  var v = Date.now();
  // The shop products are the biggest file: kept in the browser's cache until the version here (the date in data/products.js)
  // changes, and loaded after the app, unless a saved plan or a link may hold some of them.
  var products = 'data/products.js?v=2026-12-23', first = location.hash.length > 1;
  try { first = first || (localStorage.getItem('food_weeks_v2') || '').indexOf('"pl_') >= 0; } catch(e){}
  var files = ['data/foods.js', 'data/plan.js', 'js/strings.js', 'js/names.js', 'js/core.js', 'js/advisor.js', 'js/export.js', 'js/app.js'].map(function(f){ return f + '?v=' + v; });
  if (first) files.unshift(products); else files.push(products);
  // all requested at once, run in this order (async = false)
  files.forEach(function(f){
    var s = document.createElement('script');
    s.async = false;
    s.src = f;
    document.body.appendChild(s);
  });
})();
