/* Made-up people for the demo. Nothing here runs once config.js holds a Supabase project. */
const Demo = (() => {
  const SITE = { lat: 28.5921, lng: 77.046 }, CODE = 'GREENFLRS2', H = Backend.HOUR; let be, away = false; const P = {};
  const sig = () => { const c = document.createElement('canvas'); c.width = 300; c.height = 110; const g = c.getContext('2d'); g.strokeStyle = '#1b2a55'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(24, 70); g.bezierCurveTo(50, 5, 70, 10, 58, 62); g.bezierCurveTo(50, 98, 24, 88, 44, 62); g.bezierCurveTo(74, 28, 88, 92, 106, 58); g.bezierCurveTo(116, 38, 128, 88, 142, 60); g.bezierCurveTo(158, 28, 166, 96, 188, 56); g.bezierCurveTo(206, 26, 232, 82, 276, 44); g.stroke(); g.beginPath(); g.moveTo(40, 96); g.lineTo(250, 86); g.stroke(); return c.toDataURL('image/png'); };
  function fresh() {
    const real = Date.now(), td = Backend.iso(real), at = (d, h, m) => Date.parse(d + 'T00:00:00Z') - 5.5 * H + h * H + m * 6e4;
    be = Backend.demo(null, d => store.set('demo', d)); const D = be.data(), k = be.make; D.off = at(td, 8, 4) - real;
    const user = (o) => { const u = { id: k.id(), pin: k.sha('demo482915'), age: 34, ...o }; D.users.push(u); return u; };
    const boss = user({ role: 'contractor', name: 'Suresh Yadav', phone: '0000000009', firm: 'Yadav Construction' }), ago = n => plus(td, -n);
    const s = { id: k.id(), code: CODE, short: 'S1', owner: boss.id, name: 'Green View Floors', address: 'Sector 12, Dwarka', state: 'Delhi', ...SITE, radius: 150 }; D.sites.push(s); const before = (x, m, seed) => D.photos.push({ id: k.id(), site: s.id, member: m.id, d: x.d, kind: 'before', img: shrink(samplePhoto(false, seed), 640, 480, `${s.name}   ${dayName(x.d)}   ${clock(x.start + 6e4)}`), at: x.start + 6e4 }); const E = [], log = (t, w, ty, d) => E.push([t, w, ty, d]); log(at(ago(82), 7, 0), 'contractor', 'site', { site: 'S1' });
    const crew = [['Ramesh Kumar', 'Mason', 850, 76, '0000000001'], ['Sunita Devi', 'Helper', 720, 9, '0000000002'], ['Imran Ali', 'Bar bender', 900, 9, '0000000003'], ['Deepak Singh', 'Helper', 720, 9, '0000000004'], ['Mohan Lal', 'Helper', 720, 9, null]];
    crew.forEach(([name, trade, rate, back, phone], i) => {
      const u = user({ role: 'worker', name, trade, phone, ...(phone ? {} : { claim: 'MHN4K7TP' }) }), m = { id: k.id(), site: s.id, user: u.id, code: `S1-W0${i + 1}`, rate, rate_ok: true, joined: at(ago(back), 7, 30 + i) }; D.members.push(m); P[i ? 'w' + i : 'worker'] = u.id;
      log(m.joined, phone ? 'worker' : 'contractor', phone ? 'join' : 'add_worker', { w: m.code });
      const l = []; for (let n = back; n >= 1; n--) { const d = ago(n); if (new Date(d + 'T00:00:00Z').getUTCDay() === 0 || (!i && [70, 61, 47, 33].includes(n))) continue; l.push([d, n]); }
      l.forEach(([d, n], j) => {
        const by = phone ? 'worker' : 'contractor', x = { id: k.id(), member: m.id, d, start: at(d, 8, (j * 7 + i * 3) % 14), start_by: by, end: at(d, 17, 48 + (j * 5 + i) % 12), end_by: by, rate, made: at(d, 8, 0), ...(phone && { start_m: 9 + (j * 5 + i * 7) % 40, end_m: 12 + (j * 3) % 35 }) }; D.days.push(x);
        log(x.start, by, 'start', { w: m.code, d }); log(x.end, by, phone ? 'after' : 'end', { w: m.code, d });
        if (j < l.length - 1) { if (!i && l[j][1] >= 8 && l[j + 1][1] < 8) { x.answer = 'disputed'; x.why = 'half'; } else x.answer = 'approved'; if (x.answer) log(x.end + 2 * H, 'contractor', 'answer', { w: m.code, d, answer: x.answer }); }
        if (j >= l.length - 2 && phone) before(x, m, i * 3 + n + .37); if (j >= l.length - 2 && phone) D.photos.push({ id: k.id(), site: s.id, member: m.id, d, kind: 'after', img: shrink(samplePhoto(true, i * 3 + n + .37), 640, 480, `${s.name}   ${dayName(d)}   ${clock(x.end)}`), at: x.end });
      });
      const mine = D.days.filter(x => x.member === m.id), worth = q => q.length * rate, pay = (n, amt, how, ok) => { const p = { id: k.id(), member: m.id, amt, how, at: at(ago(n), 19, 0), ok }; D.pays.push(p); log(p.at, 'contractor', 'pay', { w: m.code, pay: p.id, amt, how }); if (ok) log(p.at + H, 'worker', 'pay_answer', { w: m.code, pay: p.id, ok }); };
      if (!i) {
        [[46, 77], [16, 46]].forEach(([a, b]) => { const q = mine.filter(x => x.d <= ago(a) && x.d > ago(b) && !x.slip), sl = { id: k.id(), code: k.code(12), member: m.id, signer: boss.name, role: 'Contractor', sig: sig(), at: at(ago(a - 1), 19, 30) }; q.forEach(x => { x.slip = sl.id; }); D.slips.push(sl); E.push([sl.at, 'contractor', 'sign', { w: m.code, slip: sl.id, days: q.length }, sl]); pay(a - 1, worth(q), 'upi', true); });
        pay(9, 2 * rate, 'cash', true); pay(1, 3 * rate, 'cash', undefined);
      } else pay(2, 3 * rate, i % 2 ? 'upi' : 'cash', true);
    });
    [1, 2, 3].forEach(i => { const m = D.members[i], x = { id: k.id(), member: m.id, d: td, start: at(td, 7, 50 + i * 4), start_by: 'worker', start_m: 11 * i, rate: m.rate, made: at(td, 8, 0) }; D.days.push(x); log(x.start, 'worker', 'start', { w: m.code, d: td }); before(x, m, i * 2 + .61); });
    const digest = sl => k.sha(D.days.filter(x => x.slip === sl.id).sort((a, b) => a.d < b.d ? -1 : 1).map(x => [x.d, x.start, x.end, x.answer || 'silent', x.rate].join('|')).join(';'));
    E.sort((a, b) => a[0] - b[0]).forEach(([t, w, ty, d, sl]) => { if (sl) d.digest = sl.digest = digest(sl); k.log(s.id, w, ty, d, t); });
    D.demo = { boss: boss.id, ramesh: P.worker }; store.set('demo', D);
  }
  function boot() { const old = store.get('demo'); if (old?.demo && Date.now() + old.off > Date.now() - 864e5 * 2) { be = Backend.demo(old, d => store.set('demo', d)); } else fresh(); return be; }
  return {
    boot, fresh, get be() { return be; }, away(v) { if (v != null) away = v; return away; }, code: () => CODE,
    place: async () => { await new Promise(r => setTimeout(r, 500)); return { lat: SITE.lat + (away ? .02 : .0001 * Math.random()), lng: SITE.lng, acc: 14 }; },
    token: who => be.session({ id: be.data().demo[who] }), lastSlip: () => be.data().slips.filter(s => s.member === be.data().members[0].id).at(-1)?.code,
    to(h, m, next) { const n = be.now(), d = Backend.iso(n); let t = Date.parse(d + 'T00:00:00Z') - 5.5 * H + h * H + m * 6e4; const move = next || t <= n; if (move) t += 24 * H; if (move && new Date(Backend.iso(t) + 'T00:00:00Z').getUTCDay() === 0) t += 24 * H; be.skip(t - n); }
  };
})();
