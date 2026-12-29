/* Shared pieces: words, dates, icons, place, camera, scanner. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rs = n => '₹' + Math.round(n).toLocaleString('en-IN');
const EMBED = typeof window.claude !== 'undefined';           // shown inside Claude, where printing and location are blocked
const TZ = 'Asia/Kolkata';
const clock = t => t ? new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: TZ }).format(new Date(t)) : '';
const dayName = (d, hi, long) => new Intl.DateTimeFormat(hi ? 'hi-IN' : 'en-GB', { weekday: long ? 'long' : 'short', day: 'numeric', month: long ? 'long' : 'short', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'));
const monthName = (d, hi) => new Intl.DateTimeFormat(hi ? 'hi-IN' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d.slice(0, 7) + '-01T00:00:00Z'));
const plus = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const store = { get(k) { try { return JSON.parse(localStorage.getItem('pramaan-' + k)); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem('pramaan-' + k) : localStorage.setItem('pramaan-' + k, JSON.stringify(v)); } catch {} } };

const TRADES = { Helper: 'हेल्पर', Mason: 'राजमिस्त्री', 'Bar bender': 'सरिया मिस्त्री', Carpenter: 'बढ़ई', Painter: 'पेंटर', Plumber: 'प्लंबर', Electrician: 'बिजली मिस्त्री', Tiler: 'टाइल मिस्त्री', Other: 'अन्य' };
const WHY = { half: ['Only half a day', 'सिर्फ़ आधा दिन'], absent: ['Was not on site', 'साइट पर नहीं थे'], early: ['Left early', 'जल्दी चले गए'], other: ['Another reason', 'कोई और वजह'] };
const STATE = { working: ['Working', 'काम चालू'], waiting: ['Waiting', 'जवाब बाकी'], approved: ['Approved', 'मंज़ूर'], half: ['Half day', 'आधा दिन'], silent: ['Not disputed', 'कोई आपत्ति नहीं'], signed: ['Signed', 'हस्ताक्षर हुए'], disputed: ['Disputed', 'आपत्ति'], none: ['Not counted', 'नहीं गिना'] };
const HOW = { cash: ['Cash', 'नकद'], upi: ['UPI', 'UPI'], advance: ['Advance', 'एडवांस'] };
const ERR = {
  offline: ['No internet. Try again in a moment.', 'इंटरनेट नहीं है। थोड़ी देर में फिर कोशिश करें।'], unknown: ['That did not work. Try again.', 'यह नहीं हुआ। फिर कोशिश करें।'], again: ['That was already saved.', 'यह पहले ही दर्ज है।'],
  bad_site: ['This poster is not from Pramaan.', 'यह प्रमाण का पोस्टर नहीं है।'], bad_slip: ['No slip has this code.', 'इस कोड की कोई पर्ची नहीं है।'], bad_phone: ['Write a 10-digit mobile number.', '10 अंकों का मोबाइल नंबर लिखें।'], weak_pin: ['Pick a 6-digit PIN that is hard to guess. Not 123456 or 111111.', '6 अंकों का मुश्किल पिन चुनें। 123456 या 111111 नहीं।'],
  no_name: ['Write the name.', 'नाम लिखें।'], no_consent: ['Tick the box first.', 'पहले बॉक्स पर टिक करें।'], under_18: ['Pramaan is only for people aged 18 or over.', 'प्रमाण सिर्फ़ 18 साल या उससे बड़े लोगों के लिए है।'], phone_used: ['This number has already joined. Log in instead.', 'यह नंबर पहले से जुड़ा है। लॉग इन करें।'],
  bad_invite: ['That invite code is not right.', 'यह कोड सही नहीं है।'], bad_claim: ['That connect code is not right.', 'यह कोड सही नहीं है।'], scan_first: ['Scan the poster at your site first.', 'पहले साइट का पोस्टर स्कैन करें।'], bad_login: ['The number or PIN is not right.', 'नंबर या पिन सही नहीं है।'], locked: ['Too many wrong tries. Wait 15 minutes.', 'कई बार गलत पिन डाला। 15 मिनट रुकें।'], login: ['Please log in again.', 'फिर से लॉग इन करें।'],
  site_no_place: ['Your contractor has not set this site’s location yet.', 'ठेकेदार ने अभी साइट की जगह नहीं डाली है।'], no_place: ['Turn on location on your phone, then try again. Or ask your contractor to check you in.', 'फ़ोन में लोकेशन चालू करें और फिर दबाएँ। या ठेकेदार से हाज़िरी लगवाएँ।'], weak_place: ['Your phone is not sure where it is. Go outside, near the gate, and try again.', 'फ़ोन को जगह ठीक से नहीं मिली। बाहर गेट के पास जाकर फिर कोशिश करें।'], too_far: ['You are too far from the site. Go near the gate and try again.', 'आप साइट से दूर हैं। गेट के पास जाकर फिर कोशिश करें।'], too_old: ['This was saved more than 2 days ago. Ask your contractor to add the day.', 'यह 2 दिन से पुराना है। ठेकेदार से दिन जुड़वाएँ।'],
  bad_photo: ['The photo did not save. Take it again.', 'फ़ोटो दर्ज नहीं हुई। फिर से लें।'], same_photo: ['This photo was used before. Take a new one.', 'यह फ़ोटो पहले लग चुकी है। नई लें।'], start_first: ['Start the day first.', 'पहले काम शुरू करें।'], changed: ['This changed a moment ago. Look again.', 'यह अभी बदल गया है। फिर से देखें।'], not_yours: ['You cannot open this.', 'आप इसे नहीं खोल सकते।'],
  has_sites: ['An account with a site cannot be deleted here.', 'साइट वाला खाता यहाँ नहीं हटता।'], signed_already: ['This day is on a signed slip, so it cannot change.', 'इस दिन पर हस्ताक्षर हो चुके हैं। यह नहीं बदलेगा।'], bad_amount: ['Check the amount.', 'रकम ठीक से लिखें।'], bad_day: ['Pick a day in the last month.', 'पिछले एक महीने का दिन चुनें।'], day_exists: ['That day is already there.', 'यह दिन पहले से है।'], no_sig: ['Sign in the box first.', 'पहले बॉक्स में हस्ताक्षर करें।'], nothing: ['No days are ready to sign.', 'हस्ताक्षर के लिए कोई दिन नहीं है।'], too_big: ['That is too large.', 'यह बहुत बड़ा है।'],
  job_closed: ['That work is no longer open.', 'वह काम अब खुला नहीं है।'], too_many: ['You have too many open at once.', 'एक साथ बहुत ज़्यादा हैं।'], few_days: ['You can rate after 5 counted days.', '5 गिने हुए दिनों के बाद रेटिंग दे सकते हैं।'], rate_all: ['Pick the stars and answer all three.', 'तारे चुनें और तीनों का जवाब दें।']
};

const ICON = {
  wall: '<path d="M3 5h18v14H3zM3 9.7h18M3 14.3h18M9 5v4.7M15 9.7v4.6M9 14.3V19"/>', home: '<path d="M4 17a8 8 0 0 1 16 0M2 17.5h20M10 9V6h4v3"/>', rupee: '<path d="M7 5h10M7 9h10M7 5h4a4 4 0 0 1 0 8H7l7 7"/>', paper: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>',
  tick: '<path d="M4 13l5 5L20 6"/>', say: '<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>', back: '<path d="M15 5l-7 7 7 7"/>', cam: '<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>', qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM16 16h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>', gate: '<path d="M4 21V6l8-3 8 3v15M4 21h16M9 21v-7h6v7"/>', people: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5M17 14a6 6 0 0 1 4 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/>', print: '<path d="M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z"/>'
};
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

/* A wall of 90 bricks: solid is signed, pale is worked. */
function wall(signed, worked, cols = 15, max = 90) {
  let h = ''; for (let r = Math.ceil(max / cols) - 1; r >= 0; r--) { h += '<div>'; for (let c = 1; c <= cols; c++) { const n = r * cols + c; h += `<i class="${n <= signed ? 's' : n <= worked ? 'w' : ''}${n === worked ? ' last' : ''}"></i>`; } h += '</div>'; }
  return `<div class="wall" style="--c:${cols}" role="img" aria-label="${worked} / ${signed} / 90">${h}</div>`;
}
/* The QR for any text, drawn as one shape. */
function qrSvg(text, label = 'QR code') {
  const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let p = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) p += `M${x} ${y}h1v1h-1z`;
  return `<svg class="qr" viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="crispEdges" role="img" aria-label="${label}"><path d="M-3-3h${n + 6}v${n + 6}h-${n + 6}z" fill="#fff"/><path d="${p}" fill="#1f1714"/></svg>`;
}
const PUBLIC = EMBED ? 'https://claude.ai/artifact/GRQbQE5yhhy9DgNXf88ueM' : location.href.split('#')[0].split('?')[0].replace(/index\.html$/, '');
const linkFor = (kind, code) => `${PUBLIC}#${kind}-${code}`;
const readCode = text => { const m = String(text).trim().match(/#s-([A-Za-z0-9]{10})$/) || String(text).trim().match(/^([A-Za-z0-9]{10})$/); return m ? m[1].toUpperCase() : null; };

function whereAmI() {
  return new Promise((ok, no) => {
    if (!navigator.geolocation) return no(new Error('no_place'));
    let best = null; const done = () => { navigator.geolocation.clearWatch(id); clearTimeout(timer); best ? ok(best) : no(new Error('no_place')); };
    const id = navigator.geolocation.watchPosition(g => { const c = g.coords; if (!best || c.accuracy < best.acc) best = { lat: c.latitude, lng: c.longitude, acc: Math.round(c.accuracy) }; if (best.acc <= 40) done(); }, e => { if (e.code === 1 || !best) { best = null; done(); } }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    const timer = setTimeout(done, 15000);
  });
}

/* ---------- live camera ---------- */
let stream = null;
const stopCam = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; };
async function openCam(video) {
  stopCam(); if (!navigator.mediaDevices?.getUserMedia) throw new Error('nocam');
  const st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } }, audio: false });
  if (!video.isConnected) { st.getTracks().forEach(t => t.stop()); throw new Error('closed'); }
  stream = st; video.srcObject = st; await video.play().catch(() => {});
}
function shrink(src, w, h, stampText) {
  const k = Math.min(1, 800 / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
  const g = c.getContext('2d'); g.drawImage(src, 0, 0, c.width, c.height);
  const f = Math.max(13, Math.round(c.width / 34)); g.fillStyle = 'rgba(31,23,20,.72)'; g.fillRect(0, c.height - f * 1.9, c.width, f * 1.9); g.fillStyle = '#fff'; g.font = `600 ${f}px Anek, sans-serif`; g.fillText(stampText, f * .6, c.height - f * .6, c.width - f * 1.2);
  let q = .72, u = c.toDataURL('image/jpeg', q); while (u.length > 18e4 && q > .25) u = c.toDataURL('image/jpeg', q -= .1); return u;
}
/* A made-up work photo, for the demo only. */
function samplePhoto(done, seed = Math.random()) {
  const c = document.createElement('canvas'); c.width = 640; c.height = 480; const g = c.getContext('2d'), R = n => { const v = Math.sin((seed + n) * 9999) * 1e4; return v - Math.floor(v); };
  const sky = g.createLinearGradient(0, 0, 0, 340); sky.addColorStop(0, '#b9d3e2'); sky.addColorStop(1, '#eee6da'); g.fillStyle = sky; g.fillRect(0, 0, 640, 480);
  g.fillStyle = '#a59b90'; g.fillRect(40, 40, 26, 330); g.fillRect(574, 40, 26, 330); g.fillStyle = '#8f867c'; g.fillRect(20, 30, 600, 22); g.fillStyle = '#b8a182'; g.fillRect(0, 360, 640, 120);
  const rows = done ? 11 : 2; for (let r = 0; r < rows; r++) for (let i = -1; i < 11; i++) { const x = 66 + i * 50 + (r % 2) * 25, y = 338 - r * 24, a = Math.max(66, x), b = Math.min(574, x + 47); if (b <= a || (r === rows - 1 && i > 3 + R(r) * 5)) continue; const s = R(r * 13 + i) * 26 | 0; g.fillStyle = `rgb(${168 + s},${66 + s / 2},${42 + s / 3})`; g.fillRect(a, y, b - a, 21); }
  if (!done) for (let i = 0; i < 16; i++) { g.fillStyle = `rgb(${160 + R(i) * 30 | 0},62,40)`; g.fillRect(400 + (i % 5) * 30, 400 - (i / 5 | 0) * 16, 28, 14); }
  g.fillStyle = '#5b4a3a'; g.fillRect(110, 392, 90, 34); g.fillStyle = '#7d7469'; g.beginPath(); g.ellipse(155, 392, 45, 10, 0, 0, 7); g.fill(); return c;
}

/* ---------- reading aloud ---------- */
function speak(text, hi, warn) {
  const s = window.speechSynthesis; if (!s) return warn?.();
  s.cancel(); const go = () => { const v = s.getVoices(), v1 = v.find(x => x.lang.replace('_', '-').toLowerCase().startsWith(hi ? 'hi' : 'en-in')) || (!hi && v.find(x => x.lang.startsWith('en'))); if (hi && v.length && !v1) return warn?.(); const u = new SpeechSynthesisUtterance(text); u.lang = hi ? 'hi-IN' : 'en-IN'; if (v1) u.voice = v1; u.rate = .92; s.speak(u); };
  if (s.getVoices().length) go(); else { let ran = false; const once = () => { if (!ran) { ran = true; go(); } }; s.addEventListener('voiceschanged', once, { once: true }); setTimeout(once, 600); }
}
async function saveFile(name, text, type = 'text/csv') {
  if (EMBED) { const d = await window.claude.use('downloads'); if (!d) return false; try { await d.save({ filename: name, data: text }); return true; } catch { return false; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3); return true;
}

/* Heavy files are fetched only when a screen needs them, so the first screen opens fast. */
const loaded = {};
const need = src => loaded[src] ||= new Promise((ok, no) => { const e = document.createElement(src.endsWith('.css') ? 'link' : 'script'); if (e.tagName === 'LINK') { e.rel = 'stylesheet'; e.href = src; } else e.src = src; e.onload = ok; e.onerror = () => { delete loaded[src]; e.remove(); no(new Error('offline')); }; document.head.append(e); });

/* The four steps, drawn like the cards in the Pramaan write-up. */
function stepArt(i, hi) {
  const t = (en, h) => hi ? h : en;
  return [
    `<div class="art qrc"><b>${t('SCAN', 'स्कैन करें')}</b>${qrSvg('https://aaravjuneja1.github.io/pramaan/', t('Example QR code', 'नमूना QR कोड'))}<small>${t('Pramaan', 'प्रमाण')}</small></div>`,
    `<div class="art two-ph" aria-hidden="true"><i class="before"><b>${t('Before', 'पहले')}</b></i><i class="after"><b>${t('After', 'बाद में')}</b></i></div>`,
    `<div class="art phone-ok" aria-hidden="true"><b>${t('Laborer', 'मज़दूर')}</b><span>8:21 – 5:52</span><i>${t('Approve', 'मंज़ूर')}</i><i class="no">${t('Dispute', 'आपत्ति')}</i></div>`,
    `<div class="art month" aria-hidden="true"><b>${t('Example month', 'नमूना महीना')}</b><p><span>${t('Days', 'दिन')}</span><em>19</em></p><p><span>${t('Paid', 'मिले')}</span><em>₹14,250</em></p><p><span>${t('Contractor', 'ठेकेदार')}</span><em class="ok">✓</em></p><p><span>${t('Worker', 'मज़दूर')}</span><em class="ok">✓</em></p></div>`
  ][i];
}
const STEPS = [
  [['Scan the poster', 'पोस्टर स्कैन करें'], ['At the gate, every morning.', 'हर सुबह, साइट के गेट पर।']],
  [['Take two photos', 'दो फ़ोटो लें'], ['One before work, one after.', 'एक काम से पहले, एक काम के बाद।']],
  [['Contractor approves', 'ठेकेदार मंज़ूर करे'], ['He sees your day and says yes.', 'वह आपका दिन देखकर हाँ कहता है।']],
  [['Sign every month', 'हर महीने दस्तख़त'], ['Days and money, on one paper.', 'दिन और पैसे, एक कागज़ पर।']]
];
