/* Which page to show: the front page, the app, the demo, or the page an officer opens from a slip. */
{
  const C = window.PRAMAAN || {}, LIVE = !!(C.url && C.key), live = LIVE ? Backend.live(C) : null;
  let hi = store.get('hi') ?? LIVE, app = null, pair = null;
  const t = (en, h) => hi ? h : en;
  const src = (href, label) => `<a class="src" href="${href}" target="_blank" rel="noopener">${label}</a>`;
  const TEST = C.test;
  function home() {
    document.documentElement.lang = hi ? 'hi' : 'en'; const go = LIVE ? '#app' : '#demo';
    const tryIt = LIVE && TEST ? `<section class="trynow torn"><h2>${t('Try it now', 'अभी आज़माएँ')}</h2><p>${t('One tap opens a test account with made-up people. Everyone shares it, so never type anything real.', 'एक बटन से टेस्ट खाता खुलता है, जिसमें सब लोग बनाए हुए हैं। यह सबके लिए खुला है, असली जानकारी न डालें।')}</p><div class="pair"><button type="button" data-try="worker">${ico('user')}<b>${t('Open as a worker', 'मज़दूर बनकर खोलें')}</b></button><button type="button" data-try="boss">${ico('people')}<b>${t('Open as a contractor', 'ठेकेदार बनकर खोलें')}</b></button></div></section>` : '';
    $('#home').innerHTML = `
    <section class="hero">
      <div class="topbar"><b>${t('Pramaan', 'प्रमाण')}</b><button type="button" id="hl">${hi ? 'English' : 'हिंदी'}</button><a href="${go}">${LIVE ? t('Log in', 'लॉग इन') : t('Open the demo', 'डेमो खोलें')}</a></div>
      <div class="mark"><h1 class="wm">Pramaan</h1><div><span class="wm">प्रमाण</span><p>${t('For the laborers who build India', 'भारत बनाने वाले मज़दूरों के लिए')}</p></div></div>
      <div class="problem torn"><h2>${t('You worked. Now you can prove it.', 'काम किया? अब सबूत आपके पास।')}</h2><p>${t('Scan the poster at the gate and take a photo before you start. Take another when you finish. That day is yours, and nobody can quietly change it.', 'सुबह गेट का पोस्टर स्कैन करें और काम से पहले की फ़ोटो लें। काम खत्म होने पर एक और फ़ोटो लें। वह दिन आपका है, और कोई उसे चुपके से नहीं बदल सकता।')}</p><a class="cta" href="${go}">${LIVE ? t('Open Pramaan', 'प्रमाण खोलें') : t('Try it as a worker', 'मज़दूर बनकर देखें')}</a><small>${t('Free for workers. Hindi and English.', 'मज़दूरों के लिए मुफ़्त। हिंदी और अंग्रेज़ी।')}</small></div>
      <div class="gone"><p class="wm">${t('26 days worked<br>22 days paid', '26 दिन काम<br>22 दिन का पैसा')}</p><p class="box"><b class="wm">${t('4 days gone', '4 दिन गायब')}</b><span>${t('An example', 'एक उदाहरण')}</span></p></div>
    </section>
    <section class="how"><h2 class="wm">${t('How it works', 'कैसे चलता है')}</h2><ol>${STEPS.map(([h, p], i) => `<li><em>${i + 1}</em>${stepArt(i, hi)}<h3>${t(...h)}</h3><p>${t(...p)}</p></li>`).join('')}</ol></section>
    ${tryIt ? `<div class="wrap red">${tryIt}</div>` : ''}
    <div class="wrap black"><section class="torn prose"><h2>${t('The person who owes the money keeps the notebook', 'जिसे पैसे देने हैं, कॉपी उसी के पास है')}</h2><p>${t('If it says 22 days and you worked 26, it’s your word against his. In a 2024 study in Patna, 12% of about 1,378 construction workers had not been paid wages they were owed at least once in the past month.', 'अगर उसमें 22 दिन हैं और आपने 26 दिन काम किया, तो बस आपकी बात बनाम उसकी बात। 2024 में पटना के करीब 1,378 निर्माण मज़दूरों में से 12% को पिछले महीने कम से कम एक बार बकाया मज़दूरी नहीं मिली।')} ${src('https://conference.iza.org/GLMLIC_BREAD_Conference_2025/varun_k36231.pdf', t('The study', 'अध्ययन'))}</p></section>
    <section class="torn prose"><h2>${t('Why a contractor pays ₹200 a month', 'ठेकेदार महीने के ₹200 क्यों देगा')}</h2><dl><dt>${t('He can show that he paid', 'वह दिखा सकता है कि पैसे दिए')}</dt><dd>${t('If a worker says they were not paid, the law asks the employer to prove it. A payment the worker confirmed is better proof than his own notebook.', 'मज़दूर कहे कि पैसे नहीं मिले, तो कानून सबूत मालिक से माँगता है। मज़दूर की “हाँ” उसकी अपनी कॉपी से बेहतर सबूत है।')} ${src('https://www.indiacode.nic.in/bitstream/123456789/15793/1/aA2019-29.pdf', t('Section 59', 'धारा 59'))}</dd><dt>${t('The register writes itself', 'रजिस्टर अपने आप भरता है')}</dt><dd>${t('Attendance, wages, wage slips and signed work slips come from the same taps.', 'हाज़िरी, मज़दूरी, वेतन पर्ची और काम की पर्ची, सब एक ही जगह से।')}</dd><dt>${t('One tap for the whole crew', 'पूरी टीम के लिए एक बटन')}</dt><dd>${t('Take the tick off anyone who was not there, then approve everyone else.', 'जो नहीं आया उसका टिक हटाएँ, बाकी सब मंज़ूर।')}</dd></dl><p class="fine">${t('₹200 for each site, each month. We have not tested the price yet.', 'हर साइट का हर महीने ₹200। यह दाम अभी आज़माया नहीं गया है।')}</p></section></div>
    <div class="wrap red"><section class="torn prose"><h2>${t('It fills in the real government form', 'यह असली सरकारी फ़ॉर्म भरता है')}</h2><p>${t('After 90 days of work in a year, a construction worker in Delhi can apply to join the state welfare board. Pramaan types the worker’s details onto the board’s own Form 27, ready to print, sign and take in.', 'साल में 90 दिन काम के बाद दिल्ली का निर्माण मज़दूर कल्याण बोर्ड में आवेदन कर सकता है। प्रमाण बोर्ड के अपने प्रपत्र 27 पर जानकारी भर देता है। बस छापें, दस्तख़त करें और ले जाएँ।')} ${src('https://bocw.delhi.gov.in/bocw/forms', t('The board’s blank forms', 'बोर्ड के खाली फ़ॉर्म'))}</p><p>${t('It also makes a signed work slip that anyone can check by scanning its code.', 'यह हस्ताक्षर वाली पर्ची भी बनाता है, जिसे कोई भी कोड स्कैन करके जाँच सकता है।')}</p>${LIVE ? '' : `<a class="cta" href="#check">${t('Check a sample slip', 'नमूना पर्ची जाँचें')}</a>`}</section>
    <section class="torn prose"><h2>${t('What Pramaan can’t do', 'प्रमाण क्या नहीं कर सकता')}</h2><ul><li>${t('It can’t make a contractor pay. It gives the worker something to show.', 'यह ठेकेदार से पैसे नहीं दिलवा सकता। यह मज़दूर को दिखाने के लिए सबूत देता है।')}</li><li>${t('It can’t promise a benefit. The board decides, and no board has agreed to accept our record yet.', 'यह किसी फ़ायदे का वादा नहीं कर सकता। फ़ैसला बोर्ड का है, और अभी किसी बोर्ड ने हमारा रिकॉर्ड मानना तय नहीं किया है।')}</li><li>${t('It isn’t part of the government, and its slips aren’t government certificates.', 'यह सरकार का हिस्सा नहीं है, और इसकी पर्चियाँ सरकारी प्रमाण-पत्र नहीं हैं।')}</li></ul></section></div>
    <footer><p class="wm">${t('These laborers build our homes. They should be able to prove it.', 'ये मज़दूर हमारे घर बनाते हैं। इनके पास अपने काम का सबूत होना चाहिए।')}</p><a href="${go}">${LIVE ? t('Open Pramaan', 'प्रमाण खोलें') : t('Open the demo', 'डेमो खोलें')}</a><small>${LIVE ? t('Free for workers, always.', 'मज़दूरों के लिए हमेशा मुफ़्त।') : t('This is a demo. Every person, site and rupee in it is made up.', 'यह डेमो है। इसमें हर नाम, साइट और रकम बनाई हुई है।')}</small></footer>`;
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
