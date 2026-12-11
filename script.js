// Static site: works locally and on GitHub Pages / Vercel.
const links = window.PORTFOLIO_LINKS || {};
for (const a of document.querySelectorAll('[data-link]')) {
  const value = links[a.dataset.link];
  if (typeof value === 'string' && /^https?:\/\//i.test(value)) {
    a.href = value; a.target = '_blank'; a.rel = 'noopener';
    a.textContent = a.textContent.replace(/\s*\(add(?: link)?\)/gi,'');
  }
}
const form = document.getElementById('contact-form');
form.addEventListener('submit', e => {
  e.preventDefault(); const f = new FormData(form);
  const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`;
  window.location.href = 'mailto:yahyamohammed51@gmail.com?subject='+encodeURIComponent('Portfolio inquiry')+'&body='+encodeURIComponent(body);
});
