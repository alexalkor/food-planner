/* Copy buttons for the code blocks on the guide page. */
document.querySelectorAll('.block').forEach(function(block){
  var btn = block.querySelector('.copy'), pre = block.querySelector('pre');
  btn.addEventListener('click', function(){
    var text = pre.textContent;
    function done(){ btn.textContent = 'Copied'; setTimeout(function(){ btn.textContent = 'Copy'; }, 1500); }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ btn.textContent = 'Select and copy'; });
    } else {
      var r = document.createRange(); r.selectNodeContents(pre);
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
      btn.textContent = 'Select and copy';
    }
  });
});
