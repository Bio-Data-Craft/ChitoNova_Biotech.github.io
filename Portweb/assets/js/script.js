document.addEventListener('DOMContentLoaded', function(){
  // reveal on scroll
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); o.unobserve(e.target); } });
  }, {threshold: 0.25});
  document.querySelectorAll('.proto-item, .proc-item, .member, .card').forEach(el => obs.observe(el));

  // page link fade-out then navigation
  document.querySelectorAll('a[data-nav="true"]').forEach(a => {
    a.addEventListener('click', function(e){
      e.preventDefault();
      const href = this.getAttribute('href');
      document.documentElement.classList.add('fade-enter');
      setTimeout(()=>{ window.location = href; }, 180);
    });
  });
});
