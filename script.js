(function(){
  var root=document.documentElement, btn=document.getElementById('themeToggle');
  function apply(t){
    root.setAttribute('data-theme',t);
    btn.setAttribute('aria-pressed',String(t==='dark'));
    btn.textContent=t==='dark'?'☀️ Light':'🌙 Dark';
  }
  var saved=null; try{saved=localStorage.getItem('theme')}catch(e){}
  apply(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
  btn.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
    apply(next); try{localStorage.setItem('theme',next)}catch(e){}
  });
  // RSVP / Join toggles (state drives :has() styling via .joined)
  function wire(sel,on,off,cls){
    document.querySelectorAll(sel).forEach(function(b){
      b.addEventListener('click',function(){
        var p=b.getAttribute('aria-pressed')==='true';
        b.setAttribute('aria-pressed',String(!p)); b.textContent=p?off:on;
        b.classList.toggle(cls,!p);
      });
    });
  }
  wire('.rsvp','✓ Going','RSVP','toggle-on');
  wire('.join','✓ Joined','Join','joined toggle-on');
})();
