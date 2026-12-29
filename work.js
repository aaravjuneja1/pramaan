/* Finding work, rating contractors, and hiring. The rules are in jobs.sql (and copied in backend.js demo()). */
function Work(c) {
  const { S, t, L, btn, field, pick, page, err, send, F, num, slot } = c;
  const trade = k => esc(t(k, TRADES[k] || k));
  const stars = v => `<span class="stars" role="img" aria-label="${v} / 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= Math.round(v) ? 'on' : ''}">★</i>`).join('')}</span>`;
  const TAGS = [['paid', 'Paid on time', 'समय पर पैसा'], ['safe', 'Safe site', 'सुरक्षित साइट'], ['respect', 'Treated with respect', 'इज़्ज़त से पेश आए']];
  const score = r => r.avg ? `<div class="score">${stars(r.avg)}<b>${r.avg}</b><span>${t(`${r.n} workers`, `${r.n} मज़दूर`)}</span></div><ul class="shares">${TAGS.map(([k, en, hi]) => `<li><span>${t(en, hi)}</span><b>${t(`${r[k]} of ${r.n}`, `${r.n} में ${r[k]}`)}</b></li>`).join('')}</ul>`
    : `<p class="fine">${t(`Not enough ratings yet. Stars show after 3 workers have rated (${r.n} so far).`, `अभी पूरी रेटिंग नहीं है। 3 मज़दूरों के बाद तारे दिखेंगे (अब तक ${r.n})।`)}</p>`;
  const facts = f => `<p class="fine">${t(`On record: ${f.days} work days, ${f.paid_ok} payments confirmed, ${f.paid_no} reported missing.`, `रिकॉर्ड में: ${f.days} दिन काम, ${f.paid_ok} भुगतान पक्के, ${f.paid_no} न मिलने की शिकायत।`)}</p>`;
  const wait = () => `<span class="spin"></span>${err()}`;

  function rateBox(b) {
    const key = 'r_' + b.id, v = F[key] || b.mine || {};
    const name = esc(b.firm || b.name);
    if (b.days < 5) return `<div class="card"><b>${name}</b><p class="fine">${t(`You can rate after 5 counted days here. You have ${b.days}.`, `5 गिने हुए दिनों के बाद रेटिंग दे सकते हैं। अभी ${b.days} हैं।`)}</p></div>`;
    return `<div class="card rate"><b>${name}</b><small>${t(`You worked ${b.days} days`, `आपने ${b.days} दिन काम किया`)}</small>
      <div class="pickstars" role="group" aria-label="${t('Stars', 'तारे')}">${[1, 2, 3, 4, 5].map(i => btn(`star:${b.id}:${i}`, `★<span class="vis">${i}</span>`, i <= (v.stars || 0) ? 'on' : '')).join('')}</div>
      ${TAGS.map(([k, en, hi]) => `<div class="yesno"><span>${t(en, hi)}</span>${btn(`tag:${b.id}:${k}:y`, t('Yes', 'हाँ'), v[k] === true ? 'on' : '')}${btn(`tag:${b.id}:${k}:n`, t('No', 'नहीं'), v[k] === false ? 'on no' : '')}</div>`).join('')}
      ${btn('rate_boss:' + b.id, b.mine ? t('Change my rating', 'रेटिंग बदलें') : t('Save my rating', 'रेटिंग दर्ज करें'), 'dark')}</div>`;
  }
  function workerBody() {
    const j = S.jobs; if (!j?.bosses) return wait();
    return `${err()}<h3 class="f">${t('Work near you', 'काम के मौके')}</h3>${j.openings.map(o => `<article class="card job"><div class="jh"><b>${trade(o.trade)}</b><strong>${rs(o.wage)}<small>${t('a day', 'रोज़')}</small></strong></div>
      <p>${esc(o.site)}<br><span>${esc(o.address)}</span></p><p>${esc(o.firm || o.contractor)} · ${t(`${o.need} needed`, `${o.need} चाहिए`)}</p>${o.note ? `<p class="quote">${esc(o.note)}</p>` : ''}
      ${score(o.rating)}${facts(o.facts)}
      ${o.asked === 'yes' ? `<p class="note good">${t('The contractor said yes. Call', 'ठेकेदार ने हाँ कहा। फ़ोन करें:')} <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a>. ${t('Scan the site poster on your first day.', 'पहले दिन साइट का पोस्टर स्कैन करें।')}</p>` : o.asked === 'no' ? `<p class="note">${t('The contractor did not take this request.', 'ठेकेदार ने यह अनुरोध नहीं लिया।')}</p>` : o.asked ? `<p class="note">${t('Asked. Waiting for the contractor.', 'पूछ लिया। ठेकेदार के जवाब का इंतज़ार।')}</p>${btn('job_unask:' + o.id, t('Take back my request', 'अनुरोध वापस लें'), 'link')}` : `${btn('job_ask:' + o.id, t('Ask for this work', 'यह काम माँगें'), 'go')}<p class="fine">${t('The contractor will see your name, work, mobile number and days recorded.', 'ठेकेदार को आपका नाम, काम, मोबाइल नंबर और दर्ज दिन दिखेंगे।')}</p>`}
      ${o.lat != null ? `<a class="link" target="_blank" rel="noopener" href="${Maps.directions(o)}">${t('See on map', 'नक्शे पर देखें')}</a>` : ''}</article>`).join('') || `<p class="empty">${t('No open work right now. Look again later.', 'अभी कोई काम खुला नहीं है। बाद में देखें।')}</p>`}
      ${j.bosses.length ? `<h3>${t('Rate your contractor', 'अपने ठेकेदार को रेटिंग दें')}</h3><p class="fine">${t('Your name is not shown with your rating.', 'आपकी रेटिंग के साथ आपका नाम नहीं दिखता।')}</p>${j.bosses.map(rateBox).join('')}` : ''}`;
  }
  function bossBody() {
    const j = S.jobs; if (!j || j.bosses) return wait();
    const mySites = c.sites();
    return `${err()}<div class="card"><h3 class="f">${t('What workers see about you', 'मज़दूरों को आपके बारे में क्या दिखता है')}</h3>${score(j.rating)}${facts(j.facts)}</div>
      <h3>${t('Open work', 'खुला काम')}</h3>${j.openings.map(o => `<article class="card job"><div class="jh"><b>${trade(o.trade)}</b><strong>${rs(o.wage)}<small>${t('a day', 'रोज़')}</small></strong></div><p>${esc(o.site)} · ${t(`${o.need} needed`, `${o.need} चाहिए`)}</p>${o.note ? `<p class="quote">${esc(o.note)}</p>` : ''}
        <div class="list">${o.requests.map(r => `<div><span class="nm"><b>${esc(r.name)}</b><small>${trade(r.trade || 'Helper')} · ${t(`${r.days} days on record`, `${r.days} दिन दर्ज`)}${r.phone ? ` · <a href="tel:${esc(r.phone)}">${esc(r.phone)}</a>` : ''}</small></span>${r.status === 'asked' ? `<span class="yn s">${btn(`job_reply:${r.id}:y`, t('Yes', 'हाँ'), 'dark sm')}${btn(`job_reply:${r.id}:n`, t('No', 'नहीं'), 'line sm')}</span>` : `<span class="chip ${r.status === 'yes' ? 'approved' : ''}">${r.status === 'yes' ? t('Accepted', 'रख लिया') : t('Declined', 'मना किया')}</span>`}</div>`).join('') || `<p class="empty">${t('Nobody has asked yet.', 'अभी किसी ने नहीं पूछा।')}</p>`}</div>
        ${btn('job_close:' + o.id, t('Close this opening', 'यह मौका बंद करें'), 'link')}</article>`).join('') || `<p class="empty">${t('You have no open work posted.', 'आपने अभी कोई काम नहीं डाला है।')}</p>`}
      <details class="card" ${j.openings.length ? '' : 'open'}><summary>${t('Post new work', 'नया काम डालें')}</summary>${pick('jsite', t('Site', 'साइट'), mySites.map(s => [s.id, esc(s.name)]))}${pick('jtrade', t('Kind of work', 'कौन सा काम'), Object.entries(TRADES).map(([k, h]) => [k, t(k, h)]))}${field('jwage', t('Daily wage (₹)', 'रोज़ की मज़दूरी (₹)'), 'inputmode="numeric" maxlength="5"')}${field('jneed', t('How many workers', 'कितने मज़दूर'), 'inputmode="numeric" maxlength="3"')}${field('jnote', t('Short note (hours, water, shelter)', 'छोटी जानकारी (समय, पानी, छाँव)'), 'maxlength="120"')}${btn('job_post', t('Post this work', 'काम डालें'), 'go')}</details>`;
  }
  const mine = id => S.jobs.bosses.find(b => b.id === id);
  const draft = id => F['r_' + id] ||= { ...(mine(id).mine || {}) };
  const actions = {
    jobs() { S.view = 'jobs'; return c.load(); },
    star(id, i) { draft(id).stars = +i; },
    tag(id, k, a) { draft(id)[k] = a === 'y'; },
    async rate_boss(id) { const v = draft(id); if (await send('rate_boss', { boss: id, stars: v.stars, paid: v.paid, safe: v.safe, respect: v.respect }, { ok: t('Rating saved', 'रेटिंग दर्ज हो गई') })) { delete F['r_' + id]; c.draw(); } },
    job_ask: id => send('job_ask', { opening: id }, { ok: t('Sent to the contractor', 'ठेकेदार को भेज दिया') }),
    job_unask: id => send('job_unask', { opening: id }),
    job_reply: (id, a) => send('job_reply', { request: id, ok: a === 'y' }),
    job_close: id => send('job_close', { opening: id }),
    async job_post() { if (await send('job_post', { site: F.jsite || c.sites()[0]?.id, trade: F.jtrade || 'Helper', wage: num(F.jwage) || 0, need: num(F.jneed) || 0, note: F.jnote || '' }, { ok: t('Posted', 'काम डाल दिया') })) { delete F.jwage; delete F.jneed; delete F.jnote; c.draw(); } }
  };
  return {
    actions,
    worker: () => ({ html: `<main class="jobs">${workerBody()}</main>`, say: t('Here is open work. Press ask for this work. You can also rate a contractor you worked for.', 'यहाँ खुला काम है। काम माँगने के लिए बटन दबाएँ। जिस ठेकेदार के साथ काम किया उसे रेटिंग भी दे सकते हैं।') }),
    boss: () => ({ html: `<main class="jobs">${bossBody()}</main>`, say: t('Post work here and see who is asking.', 'यहाँ काम डालें और देखें कौन माँग रहा है।') })
  };
}
