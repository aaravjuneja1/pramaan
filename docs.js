/* Papers. Each is an A4 page made in the browser, so Hindi prints properly. None of them claims to come from the government. */
const Docs = (() => {
  const dm = d => d ? `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}` : '', day = t => Backend.iso(Date.parse(t));
  const made = `<p class="made">Made with Pramaan from the scans, photos and answers saved at the site. This is not a government certificate. यह सरकारी प्रमाण-पत्र नहीं है।</p>`;
  const head = (en, hi, right = '') => `<div class="dh"><div><b>प्रमाण Pramaan</b><h1>${hi}<span>${en}</span></h1></div>${right}</div>`;
  const facts = l => `<table class="facts">${l.filter(x => x[2] != null && x[2] !== '').map(([en, hi, v]) => `<tr><th>${hi}<span>${en}</span></th><td>${esc(v)}</td></tr>`).join('')}</table>`;
  const ANS = { approved: 'मंज़ूर Approved', half: 'आधा दिन Half day', silent: 'कोई आपत्ति नहीं Not disputed', signed: 'हस्ताक्षर Signed', waiting: 'जवाब बाकी Waiting', disputed: 'आपत्ति Disputed', none: 'नहीं गिना Not counted', working: 'काम चालू Working' };
  const units = l => l.reduce((s, x) => s + (x.answer === 'half' ? .5 : x.answer === 'none' ? 0 : 1), 0);
  const tr = x => TRADES[x] ? `${TRADES[x]} ${x}` : x || '';
  const pageOf = (h, c = '') => `<section class="a4 ${c}">${h}</section>`;

  function slip(v, code) {
    const l = v.days, rows = l.map((x, i) => `<tr><td>${i + 1}</td><td>${dm(x.d)}</td><td>${clock(x.start) || '–'}${x.added_late ? ' †' : x.start_by === 'contractor' ? ' *' : ''}${x.sent_late ? ' ‡' : ''}</td><td>${clock(x.end) || '–'}</td><td>${ANS[x.answer]}</td></tr>`), half = Math.ceil(rows.length / 2), th = '<tr><th></th><th>तारीख Date</th><th>शुरू Start</th><th>खत्म End</th><th>जवाब Answer</th></tr>';
    const cols = rows.length > 20 ? [rows.slice(0, half), rows.slice(half)] : [rows];
    return pageOf(`${head('Work record annexure', 'काम का ब्योरा', `<figure>${qrSvg(linkFor('v', code), 'Check this slip')}<figcaption>जाँचें Check</figcaption></figure>`)}
      ${facts([['Worker', 'मज़दूर', v.name], ['Work', 'काम', tr(v.trade)], ['Site', 'साइट', [v.site, v.address, v.state].filter(Boolean).join(', ')], ['From and to', 'कब से कब तक', `${dm(l[0].d)} – ${dm(l.at(-1).d)}`], ['Days worked', 'काम के दिन', units(l)]])}
      <div class="cols ${cols.length > 1 ? 'c2' : ''}">${cols.map(c => `<table class="grid">${th}${c.join('')}</table>`).join('')}</div>${l.some(x => x.start_by === 'contractor' && !x.added_late) ? '<p class="made">* हाज़िरी ठेकेदार ने लगाई। Checked in by the contractor.</p>' : ''}${l.some(x => x.added_late) ? '<p class="made">† ठेकेदार ने बाद में जोड़ा। Added later by the contractor, with no scan.</p>' : ''}${l.some(x => x.sent_late) ? '<p class="made">‡ बाद में भेजा गया। Saved on the phone and sent later.</p>' : ''}
      <div class="signs"><div><img src="${esc(v.sig)}" alt="Signature"><p>${esc(v.signer)}<span>${esc(v.role)}, ${dm(day(v.at))}</span></p></div><div class="box"><p>मुहर या अधिकारी के हस्ताक्षर<span>Stamp or officer’s signature, if the board asks</span></p></div></div><p class="made">Slip code ${esc(code)}</p>${made}`);
  }
  function record(m, s, c) {
    const l = m.days, half = Math.ceil(l.length / 2), tb = q => `<table class="grid"><tr><th>तारीख Date</th><th>समय Time</th><th>स्थिति Status</th></tr>${q.map(x => `<tr><td>${dm(x.d)}</td><td>${x.start ? clock(x.start) + ' – ' + (clock(x.end) || '?') : '–'}</td><td>${ANS[x.state]}</td></tr>`).join('')}</table>`;
    const pages = []; for (let i = 0; i < Math.max(1, l.length); i += 68) pages.push(l.slice(i, i + 68));
    return pages.map((q, i) => pageOf(`${i ? '' : head('My work record', 'मेरे काम का रिकॉर्ड') + facts([['Worker', 'मज़दूर', m.name], ['Site', 'साइट', `${s.name}, ${s.address}`], ['Contractor', 'ठेकेदार', s.firm || s.contractor], ['Earned', 'कुल मज़दूरी', rs(c.earned)], ['Received', 'मिले', rs(c.paid)], ['Still owed', 'बाकी', rs(Math.max(0, c.owed))]])}<div class="cols c2">${tb(q.slice(0, Math.ceil(q.length / 2)))}${tb(q.slice(Math.ceil(q.length / 2)))}</div>${made}`)).join('');
  }
  /* The Delhi board's own blank Form 27, with the worker's details typed on top. Positions are % of the page. */
  function form27(m, s, f) {
    const l = m.days.filter(x => ['approved', 'half', 'silent', 'signed'].includes(x.state)), from = dm(l[0]?.d), to = dm(l.at(-1)?.d), at = (x, y, v, w = 45) => v ? `<b style="left:${x}%;top:${y}%;max-width:${w}%">${esc(v)}</b>` : '', where = `${s.name}, ${s.address}`, boss = [s.contractor, s.firm].filter(Boolean).join(', '), tH = TRADES[f.trade] || f.trade;
    const pg = (n, inner = '') => `<section class="a4 form"><img src="img/form27-${n}.jpg" alt="Official Form 27, page ${n}">${inner}</section>`;
    return pg(1, at(44.5, 24.7, f.name) + at(44.5, 27.3, f.addr) + at(44.5, 31.7, f.home) + at(44.5, 39.5, f.father) + at(44.5, 41.8, f.married) + at(44.5, 44.8, f.dob) + at(44.5, 55.2, where, 46) + at(44.5, 59.2, boss, 46) + at(38, 64.9, tH) + at(50.5, 68.6, boss, 38) + at(20, 83.8, f.name, 22) + at(15.5, 87.6, 'दिल्ली') + at(16, 89.7, dm(f.today)))
      + pg(2, at(49, 16.4, f.name) + at(56, 18.2, f.father, 34) + at(39.5, 20.2, f.addr || f.home, 51) + at(57, 22.1, tH) + at(48, 24, from) + at(20, 25.8, to) + at(78, 31.4, s.contractor, 21) + at(69.5, 33.3, s.firm, 29)) + pg(3) + pg(4);
  }
  const form27Note = hi => hi ? 'यह दिल्ली बोर्ड का अपना खाली फ़ॉर्म है, जिस पर आपकी जानकारी लिखी है। इसे छापें, जाँचें, फ़ोटो लगाएँ और दस्तख़त करें। पेज 2 पर ठेकेदार असली कलम से दस्तख़त और मुहर लगाए। साथ में उम्र का प्रमाण, पते का प्रमाण और ₹25 ले जाएँ।' : 'This is the Delhi board’s own blank form with your details typed on it. Print it, check it, add your photo and sign it. On page 2 your contractor must sign and stamp by hand. Take proof of age, proof of address and ₹25.';
  function poster(s) {
    const step = (i, hi, en) => `<li>${ico(i)}<b>${hi}</b><span>${en}</span></li>`;
    return pageOf(`<p class="ph1">काम शुरू करने से पहले<br>स्कैन करें</p><p class="ph2">Scan before you start work</p><div class="pq">${qrSvg(linkFor('s', s.code), 'Site code')}</div><p class="pc">${esc(s.code)}</p><h1>${esc(s.name)}</h1><ol>${step('qr', 'स्कैन करें', 'Scan')}${step('cam', 'फ़ोटो लें', 'Take a photo')}${step('home', 'काम करें', 'Work')}${step('cam', 'फिर फ़ोटो लें', 'Take another photo')}</ol><p class="pf"><b>प्रमाण</b> मज़दूरों के लिए हमेशा मुफ़्त <span>Pramaan. Always free for workers.</span></p>`, 'poster');
  }
  function proof(m, s, c, me) {
    return pageOf(`${head('Proof of payment', 'भुगतान का सबूत')}${facts([['Worker', 'मज़दूर', `${m.name} (${m.code})`], ['Contractor', 'ठेकेदार', [me.name, me.firm].filter(Boolean).join(', ')], ['Site', 'साइट', `${s.name}, ${s.address}`], ['Earned', 'कुल मज़दूरी', rs(c.earned)], ['Confirmed by the worker', 'मज़दूर ने माना', rs(c.paid)], ['Waiting for the worker', 'जवाब बाकी', rs(c.wait)], ['Still to pay', 'देना बाकी', rs(Math.max(0, c.owed))]])}<table class="grid"><tr><th>तारीख Date</th><th>रकम Amount</th><th>कैसे How</th><th>मज़दूर का जवाब Worker’s answer</th></tr>${m.pays.map(p => `<tr><td>${dm(day(p.at))}</td><td>${rs(p.amt)}</td><td>${HOW[p.how][0] === HOW[p.how][1] ? HOW[p.how][0] : HOW[p.how].join(' ')}</td><td>${p.ok === true ? 'मिल गया Received' : p.ok === false ? 'नहीं मिला Did not arrive' : 'जवाब बाकी Waiting'}</td></tr>`).join('')}</table><p class="made">If a worker claims unpaid wages, the law asks the employer to prove they were paid (Code on Wages, section 59). This is a record, not legal advice.</p>${made}`);
  }
  function fit() { const p = $('#paper'); if (!p || p.hidden) return; $$('.a4', p).forEach(a => { const w = a.classList.contains('wide') ? 1123 : 794; a.style.zoom = Math.min(1, (p.clientWidth - 24) / w); }); }
  addEventListener('resize', fit);
  function show(html, hi, kind) {
    const p = $('#paper'), from = document.activeElement; p.hidden = false; p.className = kind === 'muster' || kind === 'wreg' ? 'land' : '';
    p.innerHTML = `<div class="pbar"><button type="button" class="ib" data-close>${ico('back')}<span>${hi ? 'पीछे' : 'Back'}</span></button>${EMBED ? `<small>${hi ? 'छपाई आपके अपने पते पर चलेगी' : 'Printing works on your own web address'}</small>` : `<button type="button" class="go" data-print>${ico('print')}${hi ? 'छापें या PDF बनाएँ' : 'Print or save as PDF'}</button>`}</div>${kind === 'cert' ? `<p class="pnote">${hi ? 'यह फ़ॉर्म 27 का पेज 2 है: साल में 90 दिन काम का प्रमाण-पत्र। ठेकेदार जाँचकर कलम से दस्तख़त करे और मुहर लगाए। रिकॉर्ड में 90 दिन होने पर ही जमा करें।' : 'This is page 2 of Form 27: the certificate of 90 days’ work in a year. The contractor checks it, signs and stamps by hand. Submit it once the record shows 90 days.'}</p>` : kind === 'benefit' ? `<p class="pnote">${hi ? 'यह दिल्ली बोर्ड का अपना खाली फ़ॉर्म है। जो जानकारी रिकॉर्ड में है वह लिखी है, बाकी हाथ से भरें। बोर्ड का सदस्य होना ज़रूरी है।' : 'This is the Delhi board’s own blank form. What the record holds is typed in; fill the rest by hand. You need to be a board member to apply.'} <a href="https://bocw.delhi.gov.in/bocw/forms" target="_blank" rel="noopener">bocw.delhi.gov.in</a></p>` : kind === 'form27' ? `<p class="pnote">${form27Note(hi)} <a href="https://bocw.delhi.gov.in/bocw/forms" target="_blank" rel="noopener">bocw.delhi.gov.in</a></p>` : ''}${html}`;
    document.documentElement.classList.add('papered'); fit(); p.scrollTop = 0; const close = () => { p.hidden = true; p.innerHTML = ''; document.documentElement.classList.remove('papered'); from?.focus?.(); };
    $('[data-close]', p).onclick = close; $('[data-close]', p).focus(); p.onkeydown = e => { if (e.key === 'Escape') close(); }; const b = $('[data-print]', p); if (b) b.onclick = () => { $$('.a4', p).forEach(a => { a.style.zoom = 1; }); print(); fit(); };
  }
  /* Page 2 on its own: the employer's certificate of 90 days, for the contractor to sign. */
  const certificate = (m, s, f) => form27(m, s, f).match(/<section class="a4 form"><img src="img\/form27-2[\s\S]*?<\/section>/)[0];
  return { slip, record, form27, certificate, poster, proof, show };
})();
