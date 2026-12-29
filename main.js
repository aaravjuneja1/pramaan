/* Which page to show: the front page, the app, the demo, or the page an officer opens from a slip. */
{
  const C = window.PRAMAAN || {}, LIVE = !!(C.url && C.key), live = LIVE ? Backend.live(C) : null;
  let hi = store.get('hi') ?? LIVE, app = null, pair = null;
  const t = (en, h) => hi ? h : en;
  const src = (href, label) => `<a class="src" href="${href}" target="_blank" rel="noopener">${label}</a>`;
  const TEST = C.test;
  function home() {
    document.documentElement.lang = hi ? 'hi' : 'en';
    const go = LIVE ? '#app' : '#demo', open = LIVE ? t('Open Pramaan', 'प्रमाण खोलें') : t('Open the demo', 'डेमो खोलें');
    const IF = 'https://www.theindiaforum.in/sites/default/files/article_pdf/2026/02/20/1952-1771565661.pdf', CAG = 'https://cag.gov.in/uploads/PressRelease/PR-Press-brief-Report-2-of-2025-English-068918b81434e28-30498826.pdf';
    const LAW = 'https://www.indiacode.nic.in/bitstream/123456789/15793/1/aA2019-29.pdf';
    const boss = LIVE && TEST ? `<button type="button" class="btn alt" data-try="boss">${t('Try as a contractor', 'ठेकेदार बनकर आज़माएँ')}</button>` : '';
    const worker = LIVE && TEST ? `<button type="button" class="btn" data-try="worker">${t('Try as a worker', 'मज़दूर बनकर आज़माएँ')}</button>` : `<a class="btn" href="${go}">${open}</a>`;
    const li = l => l.map(x => `<li>${ico('tick')}<span>${x}</span></li>`).join('');
    const stat = (n, text, href, from) => `<li><strong>${n}</strong><p>${text}</p>${src(href, from)}</li>`;
    const risk = (n, text, sec) => `<tr><th scope="row">${n}</th><td>${text}<small>${t('Section', 'धारा')} ${sec}</small></td></tr>`;
    const gain = (i, h, p) => `<div>${ico(i)}<h3>${h}</h3><p>${p}</p></div>`;
    const forms = [
      ['27', t('Joining the Delhi welfare board, with the 90-day work certificate', 'दिल्ली कल्याण बोर्ड में पंजीकरण, 90 दिन के काम के प्रमाण-पत्र के साथ')],
      ['XL, XLII, XLIII, XLIV, XXXIV, XXXV', t('Board benefits: tools, medical, school, marriage, maternity, pension', 'बोर्ड के फ़ायदे: औज़ार, इलाज, पढ़ाई, शादी, प्रसूति, पेंशन')],
      ['IV, V, IX', t('For contractors: wage register, wage slip and attendance register', 'ठेकेदार के लिए: मज़दूरी रजिस्टर, वेतन पर्ची और हाज़िरी रजिस्टर')]
    ];
    $('#home').innerHTML = `<div class="lp">
    <header class="nav"><div class="in"><b class="brandname">${t('Pramaan', 'प्रमाण')}</b>
      <nav><button type="button" data-go="bosses">${t('For contractors', 'ठेकेदारों के लिए')}</button><button type="button" data-go="price">${t('Pricing', 'कीमत')}</button></nav>
      <div class="langs" role="group" aria-label="भाषा / Language"><button type="button" data-lang="hi" aria-pressed="${hi}" lang="hi">हिंदी</button><button type="button" data-lang="en" aria-pressed="${!hi}" lang="en">English</button></div>
      <a class="login" href="${go}">${LIVE ? t('Log in', 'लॉग इन') : t('Demo', 'डेमो')}</a></div></header>

    <section class="top"><div class="in two"><div>
      <h1>${t('You did the work. Keep the proof.', 'काम आपने किया है, सबूत भी आपके पास रहे।')}</h1>
      <p class="big-p">${t('Workers mark each day at the site. The contractor approves it. Days and payments stay written for both.', 'मज़दूर हर दिन साइट पर हाज़िरी लगाता है, ठेकेदार मंज़ूरी देता है। काम के दिन और पैसे, दोनों के पास लिखे रहते हैं।')}</p>
      <div class="btns">${worker}${boss}</div>
      <p class="note">${LIVE && TEST ? t('Opens a test account with made-up people. Do not type anything real there.', 'बनाए हुए लोगों वाला टेस्ट खाता खुलेगा। उसमें असली जानकारी न डालें।') : t('Every person in the demo is made up.', 'डेमो का हर नाम बनाया हुआ है।')}</p>
    </div><figure class="pic"><img src="img/p-women.webp" width="1200" height="900" alt="${t('Two women construction workers smiling beside stacked bricks', 'ईंटों के पास मुस्कुराती दो महिला निर्माण मज़दूर')}"></figure></div></section>

    <section class="band"><div class="in"><h2>${t('Four steps, mostly one button', 'चार आसान कदम')}</h2>
      <ol class="steps">${STEPS.map(([h, p], i) => `<li>${stepArt(i, hi)}<h3><em>${i + 1}</em>${t(...h)}</h3><p>${t(...p)}</p></li>`).join('')}</ol></div></section>

    <section><div class="in two flip"><figure class="pic tall"><img src="img/p-woman.webp" width="900" height="1200" loading="lazy" alt="${t('A woman construction worker carrying a load on her head', 'सिर पर बोझ उठाए एक महिला निर्माण मज़दूर')}"></figure><div>
      <h2>${t('For workers, free', 'मज़दूरों के लिए, बिल्कुल मुफ़्त')}</h2>
      <ul class="ticks">${li([t('Every day you work is saved with a photo', 'काम का हर दिन फ़ोटो के साथ दर्ज'), t('See how much money is still owed to you', 'देखें कि आपके कितने पैसे बाकी हैं'), t('Government forms are filled from your record', 'आपके रिकॉर्ड से सरकारी फ़ॉर्म भर जाते हैं'), t('Ask for new work. Leave a site and your record stays', 'नया काम माँगें। साइट छोड़ें तो भी रिकॉर्ड आपके पास'), t('Hindi or English, and every screen can be read aloud', 'हिंदी या अंग्रेज़ी, और हर स्क्रीन पढ़कर सुनाई जा सकती है')])}</ul></div></div></section>

    <section class="band"><div class="in"><h2>${t('Too many workers are left out', 'बहुत से मज़दूर छूट जाते हैं')}</h2><ul class="stats">
      ${stat(t('1.45 crore', '1.45 करोड़'), t('construction workers are not registered with a welfare board (5.65 of about 7.1 crore are).', 'निर्माण मज़दूर किसी कल्याण बोर्ड में दर्ज नहीं (करीब 7.1 करोड़ में से 5.65 करोड़ ही दर्ज)।'), IF, 'The India Forum, 2026')}
      ${stat(t('₹48,000 cr', '₹48,000 करोड़'), t('of money collected for their welfare is still unspent.', 'मज़दूर कल्याण के लिए जमा पैसा अब तक खर्च नहीं हुआ।'), IF, 'The India Forum, 2026')}
      ${stat('12%', t('of about 1,378 workers surveyed in Patna had wages go unpaid at least once in a month.', 'पटना के करीब 1,378 मज़दूरों में से इतनों को महीने में कम से कम एक बार मज़दूरी नहीं मिली।'), 'https://conference.iza.org/GLMLIC_BREAD_Conference_2025/varun_k36231.pdf', t('Study, 2024', 'अध्ययन, 2024'))}
    </ul></div></section>

    <section id="bosses"><div class="in"><h2>${t('What contractors get', 'ठेकेदार को क्या मिलता है')}</h2>
      <div class="gains">
        ${gain('rupee', t('Proof you paid', 'पैसे देने का सबूत'), t('You write a payment, the worker confirms it on their phone.', 'आप भुगतान लिखते हैं, मज़दूर अपने फ़ोन पर हाँ करता है।'))}
        ${gain('paper', t('Registers made for you', 'रजिस्टर अपने आप'), t('Attendance, wage register and wage slips come from the same daily record.', 'रोज़ के रिकॉर्ड से हाज़िरी, मज़दूरी रजिस्टर और वेतन पर्ची बन जाती है।'))}
        ${gain('tick', t('Fewer month-end fights', 'महीने के आखिर में कम झगड़े'), t('You approve or question each day while everyone still remembers it.', 'हर दिन की मंज़ूरी या आपत्ति तभी, जब सबको याद हो।'))}
        ${gain('people', t('Find workers', 'नए मज़दूर पाएँ'), t('Post open work with the daily wage and pay day. Workers ask to join.', 'रोज़ की मज़दूरी और पैसे का दिन लिखकर काम डालें। मज़दूर खुद पूछते हैं।'))}
      </div>
      <div class="risk"><div><h2>${t('Without records, a contractor can be in trouble', 'रिकॉर्ड नहीं, तो ठेकेदार मुश्किल में')}</h2>
        <p>${t('The Code on Wages, 2019 has been in force since 21 November 2025. In a dispute over unpaid wages, the employer has to prove the money was paid.', 'वेतन संहिता, 2019 के ये नियम 21 नवंबर 2025 से लागू हैं। बकाया मज़दूरी के विवाद में पैसे देने का सबूत मालिक को देना होता है।')}</p>
        <p class="note">${t('For record and rule violations, an inspector must first give a chance to fix them, unless it is a repeat within five years. Pramaan does not by itself make you compliant, and this is not legal advice.', 'रजिस्टर और नियम की गलती पर निरीक्षक पहले सुधार का मौका देता है, पर पाँच साल में दोबारा होने पर नहीं। सिर्फ़ प्रमाण लगाने से कानून पूरा नहीं होता। यह कानूनी सलाह नहीं है।')}</p>
        <p class="note">${src(LAW, t('Read the law on India Code', 'इंडिया कोड पर कानून पढ़ें'))}</p></div>
        <table><tbody>
          ${risk(t('₹50,000', '₹50,000'), t('Fine, up to, for paying a worker less than is due', 'तक जुर्माना, मज़दूर को बनती रकम से कम देने पर'), '54(1)')}
          ${risk(t('3 months', '3 महीने'), t('Jail, up to, or ₹1 lakh fine, or both, for doing it again within five years', 'तक जेल, या ₹1 लाख तक जुर्माना, या दोनों, पाँच साल में दोबारा करने पर'), '54(1)')}
          ${risk(t('10 times', '10 गुना'), t('Extra compensation, up to, on top of a worker’s proven claim', 'तक मुआवज़ा, मज़दूर के साबित दावे के ऊपर'), '45(2)')}
          ${risk(t('₹10,000', '₹10,000'), t('Fine, up to, for registers that are missing or wrong', 'तक जुर्माना, रजिस्टर न रखने या गलत रखने पर'), '54(2)')}
          ${risk(t('3 years', '3 साल'), t('How long a worker has to file a wage claim', 'तक मज़दूर अपनी मज़दूरी का दावा कर सकता है'), '45(6)')}
        </tbody></table></div></div></section>

    <section class="band"><div class="in two"><div><h2>${t('Government forms, filled for you', 'सरकारी फ़ॉर्म, भरे-भराए')}</h2>
      <dl class="flist">${forms.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
      <p class="note">${src('https://bocw.delhi.gov.in/bocw/forms', t('The Delhi board’s blank forms', 'दिल्ली बोर्ड के खाली फ़ॉर्म'))}</p></div>
      <figure class="paperpic"><div class="shot"></div><figcaption>${t('Form 27, filled with a made-up sample', 'फ़ॉर्म 27, एक बनाए हुए नमूने से भरा')}</figcaption></figure></div></section>

    <section id="price"><div class="in"><h2>${t('Pricing', 'कीमत')}</h2>
      <div class="plans">
        <div class="plan"><h3>${t('Worker', 'मज़दूर')}</h3><p class="amt">₹0</p><p>${t('Always free', 'हमेशा मुफ़्त')}</p><ul class="ticks">${li([t('Daily record and photos', 'रोज़ का रिकॉर्ड और फ़ोटो'), t('Money owed and received', 'बाकी और मिले पैसे'), t('Forms and finding work', 'फ़ॉर्म और काम खोजना')])}</ul>${LIVE && TEST ? `<button type="button" class="btn alt" data-try="worker">${t('Try it', 'आज़माएँ')}</button>` : ''}</div>
        <div class="plan main"><h3>${t('Contractor', 'ठेकेदार')}</h3><p class="amt">₹200</p><p>${t('per site, per month', 'हर साइट, हर महीना')}</p><ul class="ticks">${li([t('Approve days and record wages', 'दिन मंज़ूर करें और मज़दूरी लिखें'), t('Registers and wage slips', 'रजिस्टर और वेतन पर्ची'), t('Signed work certificates', 'दस्तख़त वाले काम के प्रमाण-पत्र'), t('Post work and hire', 'काम डालें और भर्ती करें')])}</ul><a class="btn" href="${go}">${t('Create an account', 'खाता बनाएँ')}</a></div>
      </div>
      <p class="note">${t('Early stage: the site does not collect money yet, and a contractor needs an invite code to sign up.', 'अभी शुरुआत है: साइट पर कोई पैसा नहीं लिया जाता, और ठेकेदार को खाता बनाने के लिए न्योता कोड चाहिए।')}</p></div></section>

    <section class="band"><div class="in two"><figure class="pic"><img src="img/p-man.webp" width="1200" height="800" loading="lazy" alt="${t('A construction worker smiling behind bamboo scaffolding', 'बाँस की मचान के पीछे मुस्कुराता एक निर्माण मज़दूर')}"></figure><div>
      <h2>${t('These workers build our homes. Their work should count.', 'ये हमारे घर बनाते हैं। इनकी मेहनत गिनी जानी चाहिए।')}</h2><div class="btns">${worker}${boss}</div></div></div></section>

    <footer><div class="in"><b class="brandname">${t('Pramaan', 'प्रमाण')}</b>
      <p>${t('Pramaan is an independent service, not a government one. It does not send money. Each welfare board decides its own applications.', 'प्रमाण एक स्वतंत्र सेवा है, सरकारी नहीं। यह पैसे नहीं भेजता। हर आवेदन पर फ़ैसला कल्याण बोर्ड का होता है।')}</p>
      <p class="credit">${t('Photos from Wikimedia Commons, cropped or resized. The people shown are not Pramaan users.', 'तस्वीरें विकिमीडिया कॉमन्स से, काटी या छोटी की हुई। दिखाए गए लोग प्रमाण के इस्तेमाल करने वाले नहीं हैं।')} ${src('https://commons.wikimedia.org/wiki/File:Women_Construction_Workers_-_Outside_Golden_Temple_-_Amritsar_-_Punjab_-_India_(12675218333).jpg', 'Adam Jones, CC BY-SA 2.0')} ${src('https://commons.wikimedia.org/wiki/File:Woman_Construction_Worker_-_Allahabad_-_Uttar_Pradesh_-_India_(12566007015).jpg', 'Adam Jones, CC BY-SA 2.0')} ${src('https://commons.wikimedia.org/wiki/File:Male_labour_working_at_Building_construction_site.jpg', 'Jim Carter, CC BY-SA 4.0')}</p>
      ${LIVE ? '' : `<p><a href="#check">${t('Check a sample record', 'नमूना रिकॉर्ड जाँचें')}</a></p>`}</div></footer></div>`;
    const shot = $('#home .shot');
    const day = d => ({ d, state: 'signed' });
    shot.innerHTML = Docs.form27({ days: [day('2026-08-03'), day('2026-12-19')] }, { name: 'Sample Site', address: 'Sector 10, Dwarka', contractor: 'Suresh Verma', firm: 'Sample Builders' }, { name: 'Ramesh Kumar (sample)', father: 'Mohan Lal', addr: 'Dwarka, New Delhi', home: 'Gaya, Bihar', dob: '12/04/1991', married: 'विवाहित', trade: 'Mason', today: '2026-12-29' }).match(/<section[\s\S]*?<\/section>/)[0];
    const fit = () => { const a = $('.a4', shot); if (a && shot.clientWidth) a.style.zoom = shot.clientWidth / 794; }; fit(); addEventListener('resize', fit);
    /* A photo that could not be fetched at publish time leaves no broken box. */
    $$('#home .pic img').forEach(i => { i.onerror = () => i.closest('figure').remove(); });
    $$('#home [data-lang]').forEach(b => { b.onclick = () => { hi = b.dataset.lang === 'hi'; store.set('hi', hi); home(); }; });
    $$('#home [data-go]').forEach(b => { b.onclick = () => $('#' + b.dataset.go).scrollIntoView(); });
    $$('#home [data-try]').forEach(b => { b.onclick = async () => { b.classList.add('wait'); history.pushState(null, '', '#app'); await route(); app.press('test:' + b.dataset.try); }; });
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
