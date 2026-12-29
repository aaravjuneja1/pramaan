/* Which page to show: the front page, the app, the demo, or the page an officer opens from a slip. */
{
  const C = window.PRAMAAN || {}, LIVE = !!(C.url && C.key), live = LIVE ? Backend.live(C) : null;
  let hi = store.get('hi') ?? LIVE, app = null, pair = null;
  const t = (en, h) => hi ? h : en;
  const src = (href, label) => `<a class="src" href="${href}" target="_blank" rel="noopener">${label}</a>`;
  const TEST = C.test;
  function home() {
    document.documentElement.lang = hi ? 'hi' : 'en'; const go = LIVE ? '#app' : '#demo', open = LIVE ? t('Open Pramaan', 'प्रमाण खोलें') : t('Open the demo', 'डेमो खोलें');
    const stat = (n, text, href, from) => `<li><strong>${n}</strong><p>${text}</p>${src(href, from)}</li>`;
    const IF = 'https://www.theindiaforum.in/sites/default/files/article_pdf/2026/02/20/1952-1771565661.pdf', CAG = 'https://cag.gov.in/uploads/PressRelease/PR-Press-brief-Report-2-of-2025-English-068918b81434e28-30498826.pdf';
    const forms = [
      ['27', t('Registration with the Delhi welfare board, with the 90-day employment certificate', 'दिल्ली कल्याण बोर्ड में पंजीकरण, 90 दिन के रोज़गार प्रमाण-पत्र के साथ'), t('Worker', 'मज़दूर')],
      ['XL – XLIV, XXXIV, XXXV', t('Delhi board benefits: tools, medical, education, marriage, maternity, pension', 'बोर्ड के फ़ायदे: औज़ार, इलाज, पढ़ाई, शादी, प्रसूति, पेंशन'), t('Worker', 'मज़दूर')],
      ['IV · V · IX', t('Wage register, wage slip and muster roll under the Code on Wages rules (Delhi and central)', 'मज़दूरी रजिस्टर, वेतन पर्ची और हाज़िरी रजिस्टर, वेतन संहिता नियमों के अनुसार (दिल्ली और केंद्र)'), t('Contractor', 'ठेकेदार')]
    ];
    const tryIt = LIVE && TEST ? `<section class="trynow torn"><h2>${t('Try it now', 'अभी आज़माएँ')}</h2><p>${t('One tap opens a test account with made-up people. Everyone shares it, so never type anything real.', 'एक बटन से टेस्ट खाता खुलता है, जिसमें सब लोग बनाए हुए हैं। यह सबके लिए खुला है, असली जानकारी न डालें।')}</p><div class="pair"><button type="button" data-try="worker">${ico('user')}<b>${t('Open as a worker', 'मज़दूर बनकर खोलें')}</b></button><button type="button" data-try="boss">${ico('people')}<b>${t('Open as a contractor', 'ठेकेदार बनकर खोलें')}</b></button></div></section>` : '';
    $('#home').innerHTML = `
    <section class="hero">
      <div class="topbar"><b>${t('Pramaan', 'प्रमाण')}</b><nav class="jump">${[['.how', t('How it works', 'कैसे चलता है')], ['table.forms:not(.risks)', t('Forms', 'फ़ॉर्म')], ['table.risks', t('For contractors', 'ठेकेदारों के लिए')], ['.plans', t('Pricing', 'कीमत')]].map(([to, label]) => `<button type="button" data-go="${to}">${label}</button>`).join('')}</nav><button type="button" id="hl">${hi ? 'English' : 'हिंदी'}</button><a href="${go}">${LIVE ? t('Log in', 'लॉग इन') : t('Open the demo', 'डेमो खोलें')}</a></div>
      <div class="mark"><h1 class="wm">Pramaan</h1><div><span class="wm">प्रमाण</span><p>${t('For the laborers who build India', 'भारत बनाने वाले मज़दूरों के लिए')}</p></div></div>
      <div class="problem torn"><h2>${t('You worked. Now you can prove it.', 'काम किया? अब सबूत आपके पास।')}</h2><p>${t('Workers record each day at the site and contractors approve it. That record fills government forms, shows what has been paid, and helps workers find their next site.', 'मज़दूर हर दिन साइट पर दर्ज करते हैं और ठेकेदार मंज़ूर करते हैं। इसी रिकॉर्ड से सरकारी फ़ॉर्म भरते हैं, भुगतान दिखता है, और मज़दूर को अगला काम ढूँढने में मदद करता है।')}</p><a class="cta" href="${go}">${open}</a><small>${t('Free for workers. Hindi and English.', 'मज़दूरों के लिए मुफ़्त। हिंदी और अंग्रेज़ी।')}</small></div>
      <div class="gone"><p class="wm">${t('26 days worked<br>22 days paid', '26 दिन काम<br>22 दिन का पैसा')}</p><p class="box"><b class="wm">${t('4 days gone', '4 दिन गायब')}</b><span>${t('An example', 'एक उदाहरण')}</span></p></div>
    </section>
    <section class="how"><h2 class="wm">${t('How it works', 'कैसे चलता है')}</h2><ol>${STEPS.map(([h, p], i) => `<li><em>${i + 1}</em>${stepArt(i, hi)}<h3>${t(...h)}</h3><p>${t(...p)}</p></li>`).join('')}</ol></section>
    <div class="wrap red"><section class="torn prose"><h2>${t('Who misses out', 'कौन छूट जाता है')}</h2><p>${t('Welfare money is collected for construction workers, but a worker has to prove the work to reach it.', 'निर्माण मज़दूरों के कल्याण का पैसा जमा होता है, पर उस तक पहुँचने के लिए काम का सबूत चाहिए।')}</p><figure class="photo"><img src="img/p-women.webp" width="1200" height="900" loading="lazy" alt="${t('Two women construction workers smiling beside stacked bricks', 'ईंटों के पास मुस्कुराती दो महिला निर्माण मज़दूर')}"></figure><ul class="stats">
      ${stat(t('1.45 crore', '1.45 करोड़'), t('construction workers are not on a welfare board’s register: 5.65 crore registered out of about 7.1 crore.', 'निर्माण मज़दूर किसी कल्याण बोर्ड में दर्ज नहीं हैं: करीब 7.1 करोड़ में से 5.65 करोड़ दर्ज।'), IF, 'The India Forum, 2026')}
      ${stat(t('₹48,000 cr', '₹48,000 करोड़'), t('of welfare cess is unspent, out of more than ₹1.17 lakh crore collected.', 'कल्याण उपकर खर्च नहीं हुआ, जबकि ₹1.17 लाख करोड़ से ज़्यादा जमा हुआ।'), IF, 'The India Forum, 2026')}
      ${stat(t('1.98 of 6.96 lakh', '6.96 में 1.98 लाख'), t('registered workers in Delhi had complete records with the board.', 'दर्ज मज़दूरों का ही पूरा रिकॉर्ड दिल्ली बोर्ड के पास था।'), CAG, t('CAG report, 2025', 'CAG रिपोर्ट, 2025'))}
      ${stat('12%', t('of about 1,378 construction workers surveyed in Patna had wages go unpaid at least once in a month.', 'पटना के करीब 1,378 निर्माण मज़दूरों को महीने में कम से कम एक बार मज़दूरी नहीं मिली।'), 'https://conference.iza.org/GLMLIC_BREAD_Conference_2025/varun_k36231.pdf', t('Study, 2024', 'अध्ययन, 2024'))}
    </ul></section>
    ${tryIt}</div>
    <div class="wrap black"><section class="torn prose"><div class="two"><div><h2>${t('Government forms, filled from the record', 'सरकारी फ़ॉर्म, रिकॉर्ड से भरे हुए')}</h2><table class="forms">${forms.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table><p class="fine">${src('https://bocw.delhi.gov.in/bocw/forms', t('The Delhi board’s blank forms', 'दिल्ली बोर्ड के खाली फ़ॉर्म'))}</p></div>
      <figure><div class="shot"></div><figcaption>${t('The board’s own Form 27, filled from a sample record', 'बोर्ड का अपना प्रपत्र 27, एक नमूना रिकॉर्ड से भरा हुआ')}</figcaption></figure></div></section>
    <section class="torn prose"><div class="two"><div><h2>${t('Find your next site', 'अगला काम ढूँढें')}</h2><p>${t('Contractors post open work with the daily wage. Workers see it and ask to join; a yes puts them on the site at that wage. They can leave and keep their record.', 'ठेकेदार रोज़ की मज़दूरी के साथ काम डालते हैं। मज़दूर देखकर काम माँगते हैं। हाँ होते ही मज़दूर उसी मज़दूरी पर साइट से जुड़ जाता है। छोड़ने पर भी रिकॉर्ड उसके पास रहता है।')}</p></div>
      <div class="job sample"><small>${t('Sample', 'नमूना')}</small><div class="jh"><b>${t('Mason', 'राजमिस्त्री')}</b><strong>₹850<small>${t('a day', 'रोज़')}</small></strong></div><p>${t('Sector 10, Dwarka', 'सेक्टर 10, द्वारका')}</p><ul class="shares"><li><span>${t('Workers needed', 'मज़दूर चाहिए')}</span><b>3</b></li><li><span>${t('Starts', 'शुरू')}</span><b>${t('Monday', 'सोमवार')}</b></li></ul></div></div></section></div>
    <div class="wrap red"><section class="torn prose"><h2>${t('For contractors', 'ठेकेदारों के लिए')}</h2><dl class="trio"><div><dt>${t('Proof you paid', 'पैसे देने का सबूत')}</dt><dd>${t('If a wage is disputed, the law asks the employer to prove payment. Each payment here is confirmed by the worker.', 'मज़दूरी पर विवाद हो तो कानून सबूत मालिक से माँगता है। यहाँ हर भुगतान पर मज़दूर की हाँ होती है।')} ${src('https://www.indiacode.nic.in/bitstream/123456789/15793/1/aA2019-29.pdf', t('Section 59', 'धारा 59'))}</dd></div><div><dt>${t('Registers kept for you', 'रजिस्टर अपने आप')}</dt><dd>${t('Attendance, wage register and wage slips come from the same daily taps.', 'हाज़िरी, मज़दूरी रजिस्टर और वेतन पर्ची, सब रोज़ के रिकॉर्ड से।')}</dd></div><div><dt>${t('Hire on your record', 'अपने रिकॉर्ड पर भर्ती')}</dt><dd>${t('Post open work and accept the workers you want, at the wage you posted.', 'काम डालें और अपनी तय मज़दूरी पर जिसे चाहें रखें।')}</dd></div></dl></section>
    <section class="torn prose"><h2>${t('What missing records can cost', 'रिकॉर्ड न होने का नुकसान')}</h2><p>${t('Under the Code on Wages, 2019, in force since 21 November 2025, the employer has to prove that disputed wages were paid.', 'वेतन संहिता, 2019 (21 नवंबर 2025 से लागू) के तहत बकाया मज़दूरी के विवाद में भुगतान साबित करना मालिक की ज़िम्मेदारी है।')}</p>
      <table class="forms risks"><thead><tr><th>${t('If', 'अगर')}</th><th>${t('Up to', 'अधिकतम')}</th><th>${t('Section', 'धारा')}</th></tr></thead><tbody><tr><th scope="row">${t('A worker is paid less than is due', 'मज़दूर को बनती रकम से कम दी गई')}</th><td>${t('₹50,000 fine', '₹50,000 जुर्माना')}</td><td>${t('Sec.', 'धारा')} 54(1)</td></tr><tr><th scope="row">${t('The same happens again within five years', 'पाँच साल में फिर ऐसा हुआ')}</th><td>${t('3 months jail, ₹1 lakh fine, or both', '3 महीने जेल, ₹1 लाख जुर्माना, या दोनों')}</td><td>${t('Sec.', 'धारा')} 54(1)</td></tr><tr><th scope="row">${t('A worker proves a wage claim', 'मज़दूर का दावा साबित हुआ')}</th><td>${t('10 times the claim as compensation', 'दावे का 10 गुना मुआवज़ा')}</td><td>${t('Sec.', 'धारा')} 45(2)</td></tr><tr><th scope="row">${t('Registers are missing or wrong', 'रजिस्टर नहीं है या गलत है')}</th><td>${t('₹10,000 fine', '₹10,000 जुर्माना')}</td><td>${t('Sec.', 'धारा')} 54(2)</td></tr><tr><th scope="row">${t('A worker files a claim later', 'मज़दूर बाद में दावा करे')}</th><td>${t('3 years to file it', '3 साल तक कर सकता है')}</td><td>${t('Sec.', 'धारा')} 45(6)</td></tr></tbody></table>
      <p class="fine">${t('For record and rule violations, an inspector must first give a chance to fix them, unless repeated within five years. Using Pramaan does not by itself make you compliant. This is not legal advice.', 'रजिस्टर और नियम की गलती पर निरीक्षक पहले सुधार का मौका देता है, पाँच साल में दोबारा होने पर नहीं। सिर्फ़ प्रमाण लगाने से कानून पूरा नहीं होता। यह कानूनी सलाह नहीं है।')} ${src('https://www.indiacode.nic.in/bitstream/123456789/15793/1/aA2019-29.pdf', t('Read the law on India Code', 'इंडिया कोड पर कानून पढ़ें'))}</p></section>
    <section class="torn prose"><div class="two"><div><h2>${t('Pricing', 'कीमत')}</h2><div class="plans">
      <div class="plan"><h3>${t('Worker', 'मज़दूर')}</h3><p class="amt">₹0<small>${t('always', 'हमेशा')}</small></p><ul><li>${t('Daily record and photos', 'रोज़ का रिकॉर्ड और फ़ोटो')}</li><li>${t('Money owed and received', 'बाकी और मिले पैसे')}</li><li>${t('Forms and finding work', 'फ़ॉर्म और काम की खोज')}</li></ul></div>
      <div class="plan main"><h3>${t('Contractor', 'ठेकेदार')}</h3><p class="amt">₹200<small>${t('per site, per month', 'हर साइट, हर महीना')}</small></p><ul><li>${t('Approve days and record wages', 'दिन मंज़ूरी और मज़दूरी का हिसाब')}</li><li>${t('Registers and wage slips', 'रजिस्टर और वेतन पर्ची')}</li><li>${t('Signed work certificates', 'दस्तख़त वाले कार्य प्रमाण-पत्र')}</li><li>${t('Post work and hire', 'काम डालें और भर्ती करें')}</li></ul></div></div>
      <p class="fine">${t('Early stage: the site does not collect money yet, and a contractor needs an invite code to sign up.', 'अभी शुरुआत है: साइट पर कोई पैसा नहीं लिया जाता, और ठेकेदार को खाता बनाने के लिए न्योता कोड चाहिए।')}</p></div>
      <figure class="photo"><img src="img/p-woman.webp" width="900" height="1200" loading="lazy" alt="${t('A woman construction worker carrying a load on her head', 'सिर पर बोझ उठाए एक महिला निर्माण मज़दूर')}"></figure></div></section></div>
    <footer><p class="wm">${t('These laborers build our homes. They should be able to prove it.', 'ये मज़दूर हमारे घर बनाते हैं। इनके पास अपने काम का सबूत होना चाहिए।')}</p><a href="${go}">${open}</a><small>${t('Pramaan is an independent service, not a government one. Each board decides its own applications.', 'प्रमाण एक स्वतंत्र सेवा है, सरकारी नहीं। हर आवेदन पर फ़ैसला बोर्ड का होता है।')}</small>${LIVE ? '' : `<small>${t('This is a demo. Every person, site and rupee in it is made up.', 'यह डेमो है। इसमें हर नाम, साइट और रकम बनाई हुई है।')} <a href="#check">${t('Check a sample record', 'नमूना रिकॉर्ड जाँचें')}</a></small>`}<small>${t('Photos from Wikimedia Commons, cropped or resized. The people shown are not Pramaan users.', 'तस्वीरें विकिमीडिया कॉमन्स से, काटी या छोटी की हुई। दिखाए गए लोग प्रमाण के इस्तेमाल करने वाले नहीं हैं।')} ${src('https://commons.wikimedia.org/wiki/File:Women_Construction_Workers_-_Outside_Golden_Temple_-_Amritsar_-_Punjab_-_India_(12675218333).jpg', 'Adam Jones, CC BY-SA 2.0')} ${src('https://commons.wikimedia.org/wiki/File:Woman_Construction_Worker_-_Allahabad_-_Uttar_Pradesh_-_India_(12566007015).jpg', 'Adam Jones, CC BY-SA 2.0')}</small></footer>`;
    const shot = $('#home .shot');
    const day = d => ({ d, state: 'signed' });
    shot.innerHTML = Docs.form27({ days: [day('2026-08-03'), day('2026-12-19')] }, { name: 'Sample Site', address: 'Sector 10, Dwarka', contractor: 'Suresh Verma', firm: 'Sample Builders' }, { name: 'Ramesh Kumar (sample)', father: 'Mohan Lal', addr: 'Dwarka, New Delhi', home: 'Gaya, Bihar', dob: '12/04/1991', married: 'विवाहित', trade: 'Mason', today: '2026-12-29' }).match(/<section[\s\S]*?<\/section>/)[0];
    const fit = () => { const a = $('.a4', shot); if (a && shot.clientWidth) a.style.zoom = shot.clientWidth / 794; }; fit(); addEventListener('resize', fit);
    $$('#home [data-go]').forEach(b => { b.onclick = () => { const el = $('#home ' + b.dataset.go); (el.closest('section') || el).scrollIntoView({ behavior: 'smooth' }); }; });
    $('#hl').onclick = () => { hi = !hi; store.set('hi', hi); home(); };
    $$('[data-try]').forEach(b => { b.onclick = async () => { b.classList.add('wait'); history.pushState(null, '', '#app'); await route(); app.press('test:' + b.dataset.try); }; });
  }

  /* ---------- demo: a worker's phone and the contractor's phone, side by side ---------- */
  let side = 'worker';
  function openDemo() {
    const st = $('#stage'); st.hidden = false; st.className = 'demo'; document.title = 'Pramaan demo';
    if (!pair) {
      Demo.boot();
      st.innerHTML = `<div class="dbar"><a href="#home">${ico('back')}<b>प्रमाण</b></a><span id="dnow"></span><div class="who"><button type="button" data-s="worker"></button><button type="button" data-s="boss"></button></div><details><summary></summary><div class="menu"></div></details></div><div class="phones"><section data-p="worker"><h2></h2><div class="phone"><div class="app" id="a1"></div></div></section><section data-p="boss"><h2></h2><div class="phone"><div class="app" id="a2"></div></div></section></div>`;
      const mk = (el, slot) => createApp(el, { be: proxy, slot: 'demo-' + slot, hi, demo: { token: null, place: Demo.place, code: Demo.code, changed(me) { Object.values(pair).forEach(a => a !== me && a.load()); label(); } } });
      const proxy = { now: () => Demo.be.now(), call: (...a) => Demo.be.call(...a) };
      pair = { worker: mk($('#a1'), 'worker'), boss: mk($('#a2'), 'boss') };
      st.onclick = async e => {
        const s = e.target.closest('[data-s]'); if (s) { side = s.dataset.s; label(); return; }
        const d = e.target.closest('[data-d]'); if (!d) { if (!e.target.closest('details')) $('.dbar details').open = false; return; } const k = d.dataset.d; $('.dbar details').open = false;
        if (k === 'eve') Demo.to(18, 2); if (k === 'morn') Demo.to(8, 4, true); if (k === 'two') Demo.be.skip(48 * 36e5); if (k === 'far') Demo.away(!Demo.away());
        if (k === 'reset') { Demo.fresh(); Demo.away(false); } if (k === 'reset' || k === 'ramesh') { await pair.worker.use(Demo.token('ramesh')); if (k === 'reset') await pair.boss.use(Demo.token('boss')); side = 'worker'; }
        if (k === 'new') { await pair.worker.use(null); await pair.worker.arrive(Demo.code()); side = 'worker'; }
        await Promise.all(Object.values(pair).map(a => a.load())); label();
      };
    }
    pair.worker.S.hi = pair.boss.S.hi = hi; label();
    return Promise.all([['worker', 'ramesh'], ['boss', 'boss']].map(([p, w]) => pair[p].S.token ? pair[p].load() : pair[p].use(Demo.token(w))));
  }
  function label() {
    const st = $('#stage'), n = Demo.be.now(); st.dataset.side = side;
    $('#dnow').textContent = `${dayName(Backend.iso(n), hi)}, ${clock(n)}`; $$('[data-s]', st).forEach(b => { b.textContent = b.dataset.s === 'worker' ? t('Worker', 'मज़दूर') : t('Contractor', 'ठेकेदार'); b.setAttribute('aria-pressed', b.dataset.s === side); });
    $('[data-p=worker] h2', st).textContent = t('The worker’s phone', 'मज़दूर का फ़ोन'); $('[data-p=boss] h2', st).textContent = t('The contractor’s phone', 'ठेकेदार का फ़ोन');
    $('summary', st).textContent = t('Demo controls', 'डेमो के बटन');
    $('.menu', st).innerHTML = `<p>${t('These are only for testing. Everyone here is made up.', 'ये सिर्फ़ आज़माने के लिए हैं। यहाँ सब लोग बनाए हुए हैं।')}</p>${[['eve', t('Go to 6 PM', 'शाम 6 बजे')], ['morn', t('Next working morning', 'अगली सुबह')], ['two', t('48 hours later', '48 घंटे बाद')], ['far', Demo.away() ? t('Bring the worker back to the site', 'मज़दूर को साइट पर लाएँ') : t('Move the worker 2 km away', 'मज़दूर को 2 किमी दूर करें')], ['new', t('Join as a new worker', 'नए मज़दूर बनकर जुड़ें')], ['ramesh', t('Be Ramesh again', 'फिर से रमेश बनें')], ['reset', t('Start the demo again', 'डेमो फिर से शुरू करें')]].map(([k, l]) => `<button type="button" data-d="${k}">${l}</button>`).join('')}<a href="#check">${t('Be a labour officer checking a slip', 'श्रम अधिकारी बनकर पर्ची जाँचें')}</a>`;
  }

  /* ---------- the real thing ---------- */
  function openApp() {
    const st = $('#stage'); st.hidden = false; st.className = 'real';
    if (!app) { st.innerHTML = '<div class="app" id="a0"></div>'; app = createApp($('#a0'), { be: live, hi }); app.draw(); addEventListener('online', app.load); document.addEventListener('visibilitychange', () => { if (!document.hidden && !document.activeElement?.matches('input')) app.load(); }); setInterval(() => { if (!document.hidden && !app.S.busy && !document.activeElement?.matches('input') && !$('.sheet,.pad')) app.load(); }, 45e3); }
    return app.load();
  }

  /* ---------- the page an officer opens ---------- */
  async function openCheck(code) {
    const el = $('#check'), be = LIVE ? live : Demo.be || Demo.boot(), sample = !LIVE && !code; el.hidden = false; code ||= sample ? Demo.lastSlip() : ''; document.title = 'Pramaan slip check';
    const show = async () => {
      let v; try { v = await be.call('verify', null, { code }); } catch (e) { el.innerHTML = `<main><h1>${t('Check a slip', 'पर्ची जाँचें')}</h1><p class="verdict bad"><b>${ERR[e.message]?.[+hi] || ERR.unknown[+hi]}</b></p><form class="inl"><input id="vc" maxlength="12" autocapitalize="characters" aria-label="${t('Slip code', 'पर्ची का कोड')}" placeholder="${t('Slip code', 'पर्ची का कोड')}"><button class="dark">${t('Check', 'जाँचें')}</button></form></main>`; $('form', el).onsubmit = x => { x.preventDefault(); location.hash = 'v-' + $('#vc').value.trim().toUpperCase(); }; return; }
      el.innerHTML = `<main><h1>${t('Slip check', 'पर्ची की जाँच')}</h1><div class="verdict ${v.intact ? '' : 'bad'}">${ico(v.intact ? 'tick' : 'x')}<div><b>${v.intact ? t('This slip matches the record', 'यह पर्ची रिकॉर्ड से मिलती है') : t('The record was changed after signing', 'हस्ताक्षर के बाद रिकॉर्ड बदला गया है')}</b><span>${v.intact ? t('Nothing has been changed since it was signed.', 'हस्ताक्षर के बाद कुछ नहीं बदला।') : t('Don’t rely on it until someone explains why.', 'जब तक वजह न पता चले, इस पर भरोसा न करें।')}</span></div></div>${sample ? `<div class="tryit"><p>${t('Try to cheat: secretly change one signed day, then look again.', 'धोखा देकर देखें: चुपके से एक दिन बदलें, फिर जाँचें।')}</p><button type="button" class="dark" id="cheat">${el.dataset.bad ? t('Put it back', 'वापस ठीक करें') : t('Secretly change a day', 'चुपके से एक दिन बदलें')}</button> <a href="#demo">${t('Back to the demo', 'डेमो पर वापस')}</a></div>` : ''}<p class="fine">${t('This shows what was saved at the site. It isn’t a government certificate, and no board has agreed to accept it yet.', 'यह साइट पर दर्ज जानकारी है। यह सरकारी प्रमाण-पत्र नहीं है, और अभी किसी बोर्ड ने इसे मानना तय नहीं किया है।')}</p></main><div class="hold">${Docs.slip(v, code)}</div>`;
      const w = $('.hold', el), a = $('.a4', w); a.style.zoom = Math.min(1, (w.clientWidth) / 794);
      const b = $('#cheat'); if (b) b.onclick = () => { const x = be.data().days.find(x => x.slip && be.data().slips.find(s => s.id === x.slip)?.code === code); if (el.dataset.bad) { x.start = +el.dataset.bad; delete el.dataset.bad; } else { el.dataset.bad = x.start; x.start -= 36e5; } show(); };
    };
    await show();
  }

  async function route() {
    $('#boot')?.remove();
    const h = location.hash.slice(1), s = h.match(/^s-([A-Za-z0-9]{10})$/), v = h.match(/^v-([A-Za-z0-9]{1,14})$/);
    ['#home', '#stage', '#check'].forEach(x => { $(x).hidden = true; }); if (!$('#paper').hidden) $('[data-close]')?.click(); document.title = 'Pramaan'; scrollTo(0, 0);
    if (v) return openCheck(v[1].toUpperCase()); if (h === 'check' && !LIVE) return openCheck();
    if (LIVE && (h === 'app' || s)) { await openApp(); if (s) { history.replaceState(null, '', '#app'); await app.arrive(s[1].toUpperCase()).catch(e => { app.S.err = ERR[e.message]?.[+hi] || ERR.unknown[+hi]; app.draw(); }); } return; }
    if (!LIVE && (h === 'demo' || h === 'app' || s)) { await openDemo(); if (s) await pair.worker.arrive(s[1].toUpperCase()).catch(() => {}); return; }
    $('#home').hidden = false; home();
  }
  addEventListener('hashchange', route); addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.installPrompt = e; });
  if ('serviceWorker' in navigator && !EMBED && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
  route();
}
