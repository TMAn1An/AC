/* NEW Partner app: one app for vendors and technicians. Sign in with a phone number; the account decides the role.
   A vendor owner who also works as a technician switches role from Profile. */
(function () {
  const $app = document.getElementById('app'); AC.theme.on(() => render());
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ui = { role: 'vendor', v: 'V1', t: 'T1' };
  const vendors = () => AC.partners, techs = () => AC.techs.filter(t => !t.owner);
  const clock = () => { const d = new Date(); return (d.getHours() % 12 || 12) + ':' + String(d.getMinutes()).padStart(2, '0'); };
  function render() {
    const isV = ui.role === 'vendor', acc = isV ? AC.partners.find(x => x.id === ui.v) : AC.techById[ui.t];
    $app.innerHTML = `<div class="statusbar"><span>${clock()}</span></div><div class="login" style="gap:18px;justify-content:flex-start;overflow-y:auto"><div>${AC.logo.full(104)}</div>
      <div><h1 style="font-size:30px">NEW Partner</h1><p class="muted" style="margin-top:6px">One app for vendors and technicians. Sign in with the phone number NEW or your vendor registered.</p></div>
      <div class="seg" role="tablist">${[['vendor', 'Vendor'], ['tech', 'Technician']].map(x => `<button class="${ui.role === x[0] ? 'on' : ''}" data-a="role" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
      <div class="field"><label>Demo account</label><div class="col" style="gap:8px">${(isV ? vendors() : techs()).map(x => { const on = x.id === (isV ? ui.v : ui.t); return `<button class="opt ${on ? 'on' : ''}" data-a="pick" data-v="${x.id}"><span class="rd"></span><span class="grow"><b>${esc(x.name)}</b><small>${isV ? esc(x.owner) + (x.seller ? ' . Seller only' : AC.techs.some(t => t.vendor === x.id && t.owner) ? ' . Also works as technician' : '') : (x.vendor ? esc(AC.vendById[x.vendor].name) : 'NEW direct') + ' . ' + AC.areas[x.area].n}</small></span></button>`; }).join('')}</div></div>
      <div class="field"><label for="f-p">Phone number</label><input class="input" id="f-p" value="${esc(acc.phone)}" readonly></div>
      <div class="field"><label>One-time code</label><div class="otp"><span>4</span><span>8</span><span>1</span><span>9</span></div><span class="faint" style="font-size:12px">Demo code is filled in for you.</span></div>
      <button class="btn btn-p btn-lg btn-block" data-a="go">Verify and continue</button></div>`;
  }
  $app.addEventListener('click', e => {
    const el = e.target.closest('[data-a]'); if (!el) return; const a = el.dataset.a;
    if (a === 'role') { ui.role = el.dataset.v; render(); }
    else if (a === 'pick') { if (ui.role === 'vendor') ui.v = el.dataset.v; else ui.t = el.dataset.v; render(); }
    else if (a === 'go') {
      try { if (ui.role === 'vendor') sessionStorage.setItem('vendor.v', ui.v); else { sessionStorage.setItem('tech.me', ui.t); sessionStorage.removeItem('tech.out'); } } catch (err) { }
      location.href = ui.role === 'vendor' ? '../vendor/index.html' : '../technician/index.html';
    }
  });
  render();
})();
