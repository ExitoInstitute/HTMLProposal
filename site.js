// Apple Creek Farms — "no limits" version. Shared header/footer, menu, FAQ accordions, lightbox,
// forms with inline errors and a review step, and the barn price estimator.
// Forms are demo-only here: on the real host they post to the form service the owner picks.
const LOGO = 'https://static.wixstatic.com/media/13a5f0_6c6e56be1efa4aaea342e80883a8a1e2~mv2.png/v1/fill/w_354,h_154,al_c,q_85,enc_auto/logo.png';
const page = document.body.dataset.page || '';
const cur = p => p === page ? ' aria-current="page"' : '';
const FB = '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>';
const IG = '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="currentColor"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3"/></svg>';
const SMS = 'sms:+15103898008', WA = 'https://wa.me/15108826183';

document.body.insertAdjacentHTML('afterbegin', `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="logo" href="index.html"><img src="${LOGO}" alt="Apple Creek Farms home" width="129" height="56"></a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="menu">Menu</button>
    <ul class="menu" id="menu">
      <li><a href="index.html"${cur('home')}>Home</a></li>
      <li><a href="barn.html"${cur('barn')}>Your Birthday at the Ranch</a></li>
      <li><a href="summer-camp.html"${cur('camp')}>Ranch Experience Summer Camp</a></li>
      <li class="has-sub"><button class="more" aria-expanded="false" aria-controls="sub-more">More</button>
        <ul class="sub" id="sub-more">
          <li><a href="ranch-stay.html"${cur('stay')}>Stay at the Ranch AirBNB</a></li>
          <li><a href="idea.html"${cur('idea')}>IDEA</a></li>
        </ul></li>
      <li class="cta"><a class="btn btn-primary btn-sm" href="quote.html">Request your quote</a></li>
    </ul>
  </div>
</header>`);

document.body.insertAdjacentHTML('beforeend', `
<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div>
        <a class="logo" href="index.html"><img src="${LOGO}" alt="Apple Creek Farms home" width="147" height="64"></a>
        <p style="margin-top:16px">7324 Crow Canyon Rd,<br>Castro Valley, CA 94552</p>
        <p>Office hours: Monday–Friday, 9:00 am – 6:00 pm</p>
        <a class="link" href="https://www.google.com/maps/dir//7324+Crow+Canyon+Rd,+Castro+Valley,+CA+94552" target="_blank" rel="noopener">Get directions</a>
      </div>
      <div>
        <h3>Talk to us</h3>
        <ul>
          <li><a href="${SMS}">Text (510) 389-8008</a></li>
          <li><a href="${WA}" target="_blank" rel="noopener">WhatsApp (510) 882-6183</a></li>
          <li><a href="mailto:info@applecreekcv.com">info@applecreekcv.com</a></li>
          <li><a href="https://www.facebook.com/applecreekfarmscv/" target="_blank" rel="noopener">${FB} Facebook</a></li>
          <li><a href="https://www.instagram.com/apple_creek_farms/" target="_blank" rel="noopener">${IG} Instagram</a></li>
        </ul>
      </div>
      <div>
        <h3>Explore</h3>
        <ul>
          <li><a href="barn.html">Your Birthday at the Ranch</a></li>
          <li><a href="summer-camp.html">Ranch Experience Summer Camp</a></li>
          <li><a href="ranch-stay.html">Stay at the Ranch AirBNB</a></li>
          <li><a href="idea.html">IDEA</a></li>
          <li><a href="ranch-rules.html">Ranch Rules</a></li>
        </ul>
      </div>
      <div>
        <h3>Join our mailing list</h3>
        <form class="sub-form" data-draft data-thanks="sub-thanks" novalidate>
          <div class="field"><label for="news-email">Email <span class="req">*</span></label><input id="news-email" type="email" required autocomplete="email"></div>
          <div class="field"><label class="check"><input type="checkbox"> I want to subscribe to your mailing list and receive your promotions.</label></div>
          <button class="btn btn-primary btn-sm" type="submit">Subscribe</button>
        </form>
        <div class="thanks" id="sub-thanks" tabindex="-1"><p>Thanks for subscribing!</p></div>
      </div>
    </div>
    <div class="legal">
      <span>Apple Creek Farms, ${new Date().getFullYear()}. All Rights Reserved</span>
      <span><a href="https://www.applecreekcv.com/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a> &nbsp;|&nbsp; <a href="ranch-rules.html">Ranch Rules</a></span>
    </div>
  </div>
</footer>
<nav class="action-bar" aria-label="Quick actions">
  <a class="btn btn-secondary" href="${SMS}">Text us</a>
  <a class="btn btn-primary" href="quote.html">Request your quote</a>
</nav>`);

// Header shadow after scrolling
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, {passive: true}); onScroll();

// Menus (keyboard and touch friendly; Escape closes)
const toggle = (btn, el, open = !el.classList.contains('open')) => { el.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
const menuBtn = document.querySelector('.menu-toggle'), menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => toggle(menuBtn, menu));
const moreBtn = document.querySelector('.more'), moreLi = moreBtn.parentElement;
moreBtn.addEventListener('click', () => toggle(moreBtn, moreLi));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { toggle(moreBtn, moreLi, false); toggle(menuBtn, menu, false); } });
document.addEventListener('click', e => { if (!moreLi.contains(e.target)) toggle(moreBtn, moreLi, false); });

// FAQ: definition lists become accordions
document.querySelectorAll('dl.faq').forEach(dl => {
  const wrap = document.createElement('div'); wrap.className = 'faq';
  dl.querySelectorAll(':scope > div').forEach(item => {
    const d = document.createElement('details');
    d.innerHTML = `<summary>${item.querySelector('dt').innerHTML}</summary><div class="ans">${item.querySelector('dd').innerHTML}</div>`;
    wrap.append(d);
  });
  dl.replaceWith(wrap);
});

// Lightbox for photo tiles
const lb = document.createElement('dialog'); lb.className = 'lightbox';
lb.innerHTML = '<img alt=""><button class="btn btn-primary btn-sm" type="button">Close</button>';
document.body.append(lb);
lb.querySelector('button').onclick = () => lb.close();
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
document.querySelectorAll('.tile img').forEach(img => {
  img.tabIndex = 0; img.setAttribute('role', 'button'); img.setAttribute('aria-label', `Enlarge photo: ${img.alt}`);
  const open = () => { const big = lb.querySelector('img'); big.src = img.src.replace(/w_\d+,h_\d+/, 'w_1600,h_1200'); big.alt = img.alt; lb.showModal(); };
  img.addEventListener('click', open);
  img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
});

// Forms: inline error messages that say how to fix it; optional review step before sending
const msg = el => {
  const v = el.validity;
  if (el.type === 'checkbox') return 'Please check this box to continue.';
  if (v.valueMissing) return el.tagName === 'SELECT' ? 'Choose an option.' : el.type === 'date' ? 'Choose a date.' : el.type === 'time' ? 'Choose a time.' : 'Please fill in this field.';
  if (v.typeMismatch && el.type === 'email') return 'Enter an email like name@example.com.';
  if (v.patternMismatch || v.typeMismatch) return 'Check the format of this field.';
  return el.validationMessage;
};
let uid = 0;
const check = el => {
  const field = el.closest('.field') || el.closest('label') || el.parentElement;
  let err = field.querySelector(':scope > .error');
  if (!err) { err = document.createElement('span'); err.className = 'error'; err.id = `err-${++uid}`; field.append(err); }
  const ok = el.checkValidity();
  field.classList.toggle('invalid', !ok); field.classList.add('field');
  el.setAttribute('aria-invalid', !ok);
  el.setAttribute('aria-describedby', [el.getAttribute('aria-describedby'), err.id].filter((x, i, a) => x && a.indexOf(x) === i).join(' '));
  err.textContent = ok ? '' : msg(el);
  return ok;
};
const labelOf = el => (document.querySelector(`label[for="${el.id}"]`)?.textContent || el.closest('label')?.textContent || el.name || '').replace('*', '').trim();

document.querySelectorAll('form[data-draft]').forEach(form => {
  form.noValidate = true;
  const controls = () => [...form.querySelectorAll('input,select,textarea')].filter(el => el.willValidate);
  controls().forEach(el => el.addEventListener('blur', () => { if (el.closest('.invalid') || el.value) check(el); }));
  const alert = document.createElement('p'); alert.className = 'form-alert'; alert.setAttribute('role', 'alert'); form.prepend(alert);
  const done = () => { form.hidden = true; const t = document.getElementById(form.dataset.thanks); t.classList.add('show'); t.focus(); };
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = controls().filter(el => !check(el));
    alert.classList.toggle('show', bad.length > 0);
    if (bad.length) { alert.textContent = `Please fix ${bad.length} field${bad.length > 1 ? 's' : ''} marked below.`; bad[0].focus(); return; }
    if (!('review' in form.dataset)) return done();
    const rows = [...form.querySelectorAll('input,select,textarea')].filter(el => el.type !== 'file' && el.type !== 'checkbox' && el.value)
      .map(el => `<dt>${labelOf(el)}</dt><dd>${(el.type === 'date' ? el.value.replace(/(\d+)-(\d+)-(\d+)/, '$2/$3/$1') : el.value).replace(/</g, '&lt;')}</dd>`).join('');
    const dlg = document.createElement('dialog'); dlg.className = 'review';
    dlg.innerHTML = `<div class="in"><h2>Check your request</h2><p style="margin-top:8px">Make sure everything is right before you send it.</p><dl>${rows}</dl>
      <div class="actions"><button class="btn btn-secondary" value="edit">Edit my answers</button><button class="btn btn-primary" value="send">Send my request</button></div></div>`;
    document.body.append(dlg);
    dlg.querySelectorAll('button').forEach(b => b.onclick = () => { dlg.close(); dlg.remove(); if (b.value === 'send') done(); });
    dlg.showModal();
  });
});

// Barn price estimator (prices confirmed by the owner; discount not included until confirmed)
const est = document.getElementById('estimator');
if (est) {
  const money = n => '$' + n.toLocaleString('en-US');
  const out = est.querySelector('output'), lines = est.querySelector('.lines'), err = est.querySelector('.err');
  const calc = () => {
    const pack = +est.querySelector('[name=pack]:checked').value;
    const base = {20: 1740, 40: 2820, 60: 3300}[pack];
    const adults = Math.max(0, +est.querySelector('#xa').value || 0), kids = Math.max(0, +est.querySelector('#xk').value || 0);
    const hours = Math.max(0, +est.querySelector('#xh').value || 0), animals = est.querySelector('#xz').checked;
    const extraOk = pack === 60 || adults + kids === 0;
    const over = pack === 60 && adults + kids > 15;
    err.textContent = !extraOk ? 'Extra guests apply to the 60-guest package. Choose 60 guests.' : over ? 'The barn holds up to 75 guests, so up to 15 extra guests.' : '';
    const items = [[`${pack}-guest package`, base]];
    if (extraOk && !over) { if (adults) items.push([`${adults} extra adult${adults > 1 ? 's' : ''} × $20`, adults * 20]); if (kids) items.push([`${kids} extra child${kids > 1 ? 'ren' : ''} × $25`, kids * 25]); }
    if (hours) items.push([`${hours} extra hour${hours > 1 ? 's' : ''}${animals ? ' with animals' : ''}`, hours * (animals ? 400 : 250)]);
    lines.innerHTML = items.map(([t, v]) => `<li><span>${t}</span><b>${money(v)}</b></li>`).join('');
    out.textContent = money(items.reduce((s, [, v]) => s + v, 0));
  };
  est.addEventListener('input', calc); calc();
}
