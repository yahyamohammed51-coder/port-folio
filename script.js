// Preserve progressive reveal without hiding content when JS is unavailable.
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible'); observer.unobserve(e.target);} }), {threshold:0.1});
  items.forEach(el=>observer.observe(el));
}
const links=window.PORTFOLIO_LINKS||{};
document.querySelectorAll('[data-link]').forEach(a=>{const v=links[a.dataset.link];if(v){a.href=v;a.textContent=a.textContent.replace(/ \(pending\)$/,'');}});
const ev=window.PORTFOLIO_EVIDENCE||{};
const valid = x => x && typeof x.url==='string' && x.url.trim() && x.ready===true;
document.querySelectorAll('[data-evidence]').forEach(a=>{const e=ev[a.dataset.evidence];if(!e)return;if(e.url)a.href=e.url;a.dataset.pending=String(!valid(e));const span=a.querySelector('span');if(span){span.textContent=valid(e)?(e.url.toLowerCase().endsWith('.pptx')?'PPTX':e.url.toLowerCase().endsWith('.png')?'PNG':'Open'):'Pending';}});
document.querySelectorAll('[data-cert-status]').forEach(x=>{const n=x.dataset.certStatus;const count=['certificate','presentation','recording'].filter(k=>valid(ev[n+'.'+k])).length;x.textContent=count===3?'Evidence ready':count+' / 3 ready';});
const count=Object.values(ev).filter(valid).length;const label=document.getElementById('evidence-count');if(label)label.textContent=count+' / 33 evidence files marked ready';if(count===33){const notice=document.getElementById('evidence-notice');notice.textContent='All 33 required evidence files are marked ready by the portfolio owner.';}else{const notice=document.getElementById('evidence-notice');if(notice&&label){notice.firstChild.textContent='Original evidence is linked below. Any remaining placeholders are marked Pending. ';}}
const form=document.getElementById('contact-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(form);const subject=encodeURIComponent('Portfolio enquiry from '+f.get('name'));const body=encodeURIComponent('Name: '+f.get('name')+'\nEmail: '+f.get('email')+'\n\n'+f.get('message'));window.location.href='mailto:yahyamohammed51@gmail.com?subject='+subject+'&body='+body;});
