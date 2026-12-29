/* Two ways to run Pramaan, with the same calls.
   live(): your Supabase project. demo(): made-up people, kept in this browser only.
   Any rule changed in supabase.sql must be changed in demo() too; test/contract.js checks that they agree. */
const Backend = (() => {
  function live({ url, key }) {
    return {
      live: true, now: () => Date.now(),
      /* puts the shared test accounts back to a made-up month, at most once an hour */
      async test() { await fetch(url.replace(/\/+$/, '') + '/rest/v1/rpc/pramaan_test', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: key }, body: '{}' }); },
      async call(action, token = null, p = {}) {
        const fn = /^(jobs|job_|rate_boss)/.test(action) ? 'pramaan_jobs' : 'pramaan_api';
        let r; const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 25000);
        try {
          r = await fetch(url.replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: key, ...(key.startsWith('ey') && { Authorization: 'Bearer ' + key }) }, body: JSON.stringify({ action, token, p }), signal: stop.signal });
        } catch { throw new Error('offline'); } finally { clearTimeout(timer); }
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(/^[a-z_0-9]+$/.test(j.message) ? j.message : r.status >= 500 ? 'offline' : 'unknown');
        if (j?.error) throw new Error(j.error);
        return j;
      }
    };
  }

  /* ---------- SHA-256, for the seals ---------- */
  const K = [], H0 = []; { let n = 2; const f = x => ((x - Math.floor(x)) * 2 ** 32) | 0; while (K.length < 64) { let p = true; for (let i = 2; i * i <= n; i++) if (n % i === 0) { p = false; break; } if (p) { if (H0.length < 8) H0.push(f(n ** .5)); K.push(f(n ** (1 / 3))); } n++; } }
  function sha(s) {
    const b = [...new TextEncoder().encode(s)], len = b.length * 8; b.push(128); while (b.length % 64 !== 56) b.push(0);
    for (let i = 7; i >= 0; i--) b.push(Math.floor(len / 2 ** (8 * i)) & 255);
    const h = H0.slice(), rot = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < b.length; o += 64) {
      const w = []; for (let i = 0; i < 64; i++) { if (i < 16) w[i] = b[o + i * 4] << 24 | b[o + i * 4 + 1] << 16 | b[o + i * 4 + 2] << 8 | b[o + i * 4 + 3]; else { const x = w[i - 15], y = w[i - 2]; w[i] = (w[i - 16] + (rot(x, 7) ^ rot(x, 18) ^ x >>> 3) + w[i - 7] + (rot(y, 17) ^ rot(y, 19) ^ y >>> 10)) | 0; } }
      let [a, c, d, e, f, g, i2, j] = h;
      for (let i = 0; i < 64; i++) { const t1 = (j + (rot(f, 6) ^ rot(f, 11) ^ rot(f, 25)) + (f & g ^ ~f & i2) + K[i] + w[i]) | 0, t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + (a & c ^ a & d ^ c & d)) | 0; j = i2; i2 = g; g = f; f = (e + t1) | 0; e = d; d = c; c = a; a = (t1 + t2) | 0; }
      [a, c, d, e, f, g, i2, j].forEach((x, i) => { h[i] = (h[i] + x) | 0; });
    }
    return h.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }

  const HOUR = 36e5, IST = 5.5 * HOUR, iso = t => new Date(t + IST).toISOString().slice(0, 10), stamp = t => t == null ? null : new Date(t).toISOString();
  const fail = c => { throw new Error(c); };
  const pinOk = p => /^\d{6}$/.test(p) && !/^(.)\1{5}$/.test(p) && !'01234567890 09876543210'.includes(p) && !/^(..)\1\1$/.test(p) && !/^(...)\1$/.test(p);
  const metres = (a, b, c, d) => { const r = Math.PI / 180, s = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742000 * Math.asin(Math.min(1, Math.sqrt(s))); };

  function demo(saved, store = () => {}) {
    let D = saved || { off: 0, users: [], sessions: {}, sites: [], members: [], days: [], photos: [], pays: [], slips: [], events: [], id: 0, invite: 'DEMO2026' };
    const now = () => Date.now() + D.off, id = () => 'd' + (++D.id), today = () => iso(now());
    const code = n => { let r = ''; while (r.length < n) r += 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.random() * 31 | 0]; return r; };
    const by = (l, k, v) => D[l].find(x => x[k] === v), of = (l, k, v) => D[l].filter(x => x[k] === v);
    const seal = (e) => sha([e.prev, e.n, e.at, e.by, e.type, JSON.stringify(e.data)].join('|'));
    const log = (site, who, type, data, at = now()) => { const l = of('events', 'site', site), z = l.at(-1), e = { site, n: (z?.n || 0) + 1, at, by: who, type, data, prev: z?.seal || 'start' }; e.seal = seal(e); D.events.push(e); };
    const broken = site => { let prev = 'start', n = 0; for (const e of of('events', 'site', site)) { if (e.prev !== prev || e.n !== ++n || e.seal !== seal(e)) return e.n; prev = e.seal; } return null; };
    const state = x => x.slip ? 'signed' : ['approved', 'half', 'disputed', 'none'].includes(x.answer) ? x.answer
      : x.end == null && x.d === today() && !x.added_late ? 'working' : (x.end ?? (x.start != null ? x.start + 12 * HOUR : x.made)) + 48 * HOUR <= now() ? 'silent' : 'waiting';
    const dayJ = x => ({ id: x.id, d: x.d, start: stamp(x.start), end: stamp(x.end), start_m: x.start_m ?? null, end_m: x.end_m ?? null, start_by: x.start_by, end_by: x.end_by ?? null, sent_late: !!x.sent_late, added_late: !!x.added_late, answer: x.answer ?? null, why: x.why ?? null, reply: x.reply ?? null, rate: x.rate ?? null, slip: x.slip ?? null, units: x.answer === 'half' ? .5 : x.answer === 'none' ? 0 : 1, state: state(x), same_phone: D.days.some(o => o !== x && o.d === x.d && o.member !== x.member && by('members', 'id', o.member).site === by('members', 'id', x.member).site && [o.dev, o.dev_end].some(v => v && (v === x.dev || v === x.dev_end))), photo: D.photos.findLast(p => p.member === x.member && p.d === x.d && p.kind === 'after')?.id ?? null, before: D.photos.findLast(p => p.member === x.member && p.d === x.d && p.kind === 'before')?.id ?? null });
    const digest = s => sha(of('days', 'slip', s).sort((a, b) => a.d < b.d ? -1 : 1).map(x => [x.d, x.start, x.end, x.answer || 'silent', x.rate].join('|')).join(';'));
    const memJ = m => { const u = by('users', 'id', m.user); return { id: m.id, code: m.code, rate: m.rate ?? null, rate_ok: m.rate_ok ?? null, cert_asked: stamp(m.cert), left: !!m.left, joined: stamp(m.joined), name: u.name, trade: u.trade ?? null, age: u.age ?? null, no_phone: !u.phone, claim: u.phone ? null : u.claim ?? null,
      days: of('days', 'member', m.id).sort((a, b) => a.d < b.d ? -1 : 1).map(dayJ), pays: of('pays', 'member', m.id).map(p => ({ id: p.id, amt: p.amt, how: p.how, at: stamp(p.at), ok: p.ok ?? null })), slips: of('slips', 'member', m.id).map(s => ({ id: s.id, code: s.code, signer: s.signer, role: s.role, at: stamp(s.at) })) }; };
    const siteJ = s => { const o = by('users', 'id', s.owner); return { id: s.id, code: s.code, short: s.short, name: s.name, address: s.address, state: s.state, radius: s.radius, has_place: s.lat != null, lat: s.lat ?? null, lng: s.lng ?? null, contractor: o.name, firm: o.firm ?? null }; };
    const session = u => { const t = code(32); D.sessions[t] = u.id; return { token: t }; };
    const place = (s, p) => { const acc = p.acc ?? 9999; if (s.lat == null) fail('site_no_place'); if (p.lat == null || p.lng == null) fail('no_place'); if (acc > 300) fail('weak_place'); const m = metres(s.lat, s.lng, p.lat, p.lng); if (m > s.radius + Math.min(acc, 100)) fail('too_far'); return Math.round(m); };
    const entry = p => { const a = p.at ? Date.parse(p.at) : null, n = now(); if (a == null || a > n - 3e5) return [n, false]; if (a < n - 48 * HOUR) fail('too_old'); return [a, true]; };
    const cut = (v, n) => String(v ?? '').trim().slice(0, n);
    const addMember = (s, u, who, type) => { const m = { id: id(), site: s.id, user: u.id, code: s.short + '-W' + String(of('members', 'site', s.id).length + 1).padStart(2, '0'), joined: now() }; D.members.push(m); log(s.id, who, type, { w: m.code }); return m; };

    const OPEN = {
      site_info(p) { const s = by('sites', 'code', String(p.code).toUpperCase()) || fail('bad_site'); return { name: s.name, address: s.address }; },
      verify(p) {
        const sl = by('slips', 'code', String(p.code).toUpperCase()) || fail('bad_slip'), m = by('members', 'id', sl.member), s = by('sites', 'id', m.site), u = by('users', 'id', m.user);
        return { name: u.name, trade: u.trade ?? null, site: s.name, address: s.address, state: s.state, signer: sl.signer, role: sl.role, sig: sl.sig, at: stamp(sl.at), days: of('days', 'slip', sl.id).sort((a, b) => a.d < b.d ? -1 : 1).map(x => ({ d: x.d, start: stamp(x.start), end: stamp(x.end), answer: x.answer || 'silent', start_by: x.start_by, added_late: !!x.added_late, sent_late: !!x.sent_late })),
          intact: digest(sl.id) === sl.digest && broken(s.id) === null && D.events.some(e => e.site === s.id && e.type === 'sign' && e.data.slip === sl.id && e.data.digest === sl.digest) };
      },
      signup(p) {
        let ph = String(p.phone || '').replace(/\D/g, ''); if (ph.length === 12 && ph.startsWith('91')) ph = ph.slice(2);
        if (!/^[6-9]\d{9}$/.test(ph)) fail('bad_phone'); if (!pinOk(String(p.pin || ''))) fail('weak_pin'); if (cut(p.name).length < 2) { if (String(p.name || '').trim().length < 2) fail('no_name'); }
        if (p.consent !== true) fail('no_consent'); if (!(+p.age >= 18)) fail('under_18'); if (by('users', 'phone', ph)) fail('phone_used');
        let u; const pin = sha('demo' + p.pin);
        if (p.role === 'contractor') { if (String(p.invite || '').trim().toUpperCase() !== D.invite) fail('bad_invite'); u = { id: id(), role: 'contractor', phone: ph, pin, name: cut(p.name, 60), age: +p.age, firm: cut(p.firm, 80) }; D.users.push(u); }
        else if (p.claim) { u = D.users.find(x => x.claim === String(p.claim).trim().toUpperCase() && !x.phone && !x.gone) || fail('bad_claim'); Object.assign(u, { phone: ph, pin, age: +p.age, claim: null }); }
        else { u = { id: id(), role: 'worker', phone: ph, pin, name: cut(p.name, 60), age: +p.age, trade: cut(p.trade || 'Helper', 30) }; D.users.push(u); }
        return session(u);
      },
      login(p) {
        const u = D.users.find(x => x.phone && x.phone === String(p.phone || '').replace(/\D/g, '').slice(-10)) || fail('bad_login');
        if (u.locked > now()) fail('locked');
        if (u.pin !== sha('demo' + p.pin)) { u.fails = (u.fails || 0) + 1; if (u.fails >= 5) { u.fails = 0; u.locked = now() + 15 * 6e4; fail('locked'); } fail('bad_login'); }
        u.fails = 0; return session(u);
      }
    };
    const ANY = {
      me(u) {
        const sites = u.role === 'contractor' ? of('sites', 'owner', u.id).map(s => ({ ...siteJ(s), members: of('members', 'site', s.id).sort((a, b) => a.code < b.code ? -1 : 1).map(memJ) }))
          : of('members', 'user', u.id).map(m => [m, of('days', 'member', m.id).reduce((a, x) => x.d > a ? x.d : a, '') || iso(m.joined)]).sort((a, b) => a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : a[0].joined - b[0].joined).map(([m]) => ({ ...siteJ(by('sites', 'id', m.site)), members: [memJ(m)] }));
        return { now: stamp(now()), today: today(), me: { admin: !!u.admin, name: u.name, role: u.role, phone: u.phone, trade: u.trade ?? null, age: u.age ?? null, firm: u.firm ?? null }, sites };
      },
      logout(u, p, t) { delete D.sessions[t]; return {}; },
      change_pin(u, p, t) { if (u.pin !== sha('demo' + p.old)) fail('bad_login'); if (!pinOk(String(p.pin || ''))) fail('weak_pin'); u.pin = sha('demo' + p.pin); for (const k in D.sessions) if (D.sessions[k] === u.id && k !== t) delete D.sessions[k]; return {}; },
      delete_me(u, p) {
        if (u.pin !== sha('demo' + p.pin)) fail('bad_login'); if (u.role === 'contractor' && by('sites', 'owner', u.id)) fail('has_sites');
        const ms = of('members', 'user', u.id).map(m => m.id); D.photos = D.photos.filter(x => !ms.includes(x.member)); for (const k in D.sessions) if (D.sessions[k] === u.id) delete D.sessions[k];
        Object.assign(u, { name: 'Deleted', phone: null, pin: null, age: null, trade: null, claim: null, gone: true }); D.ratings = D.ratings.filter(g => g.worker !== u.id); D.requests = D.requests.filter(z => z.user !== u.id); return {};
      },
      photo(u, p) {
        const x = by('photos', 'id', p.id), s = x && by('sites', 'id', x.site), mine = x && by('members', 'id', x.member).user === u.id;
        if (!x || !(s.owner === u.id || mine)) fail('not_yours'); return { img: x.img };
      }
    };
    const WORKER = {
      start(m, s, p) { const [a, late] = entry(p), i = place(s, p), d = iso(a); m.left = false; if (D.days.some(x => x.member === m.id && x.d === d)) return {}; D.days.push({ id: id(), member: m.id, d, start: a, start_m: i, start_by: 'worker', sent_late: late, rate: m.rate_ok ? m.rate : null, made: now(), dev: p.dev }); log(s.id, 'worker', 'start', { w: m.code, d, at: a, m: i, sent_late: late }); return {}; },
      add_photo(m, s, p) {
        if (!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.img || '') || p.img.length > 26e4) fail('bad_photo'); const [a, late] = entry(p), i = place(s, p);
        const x = of('days', 'member', m.id).filter(x => x.start != null && x.start <= a && x.start > a - 18 * HOUR && !x.slip).sort((a, b) => a.d < b.d ? 1 : -1)[0] || fail('start_first');
        if (D.photos.some(q => q.img === p.img || (p.fp && q.fp === p.fp))) fail('same_photo'); if (!['before', 'after'].includes(p.kind)) fail('unknown'); if (p.kind === 'before' && x.end) fail('changed');
        D.photos.push({ id: id(), site: s.id, member: m.id, d: x.d, kind: p.kind, img: p.img, fp: p.fp, at: a }); if (p.kind === 'after') Object.assign(x, { dev_end: p.dev, end: a, end_m: i, end_by: 'worker', sent_late: x.sent_late || late });
        log(s.id, 'worker', p.kind, { w: m.code, d: x.d, at: a, m: i, photo: sha(p.img), sent_late: late }); return {};
      },
      rate_ok(m, s, p) { if (m.rate == null || m.rate !== +p.rate) fail('changed'); m.rate_ok = p.ok; if (p.ok) of('days', 'member', m.id).forEach(x => { x.rate ??= m.rate; }); log(s.id, 'worker', 'rate_answer', { w: m.code, rate: m.rate, ok: p.ok }); return {}; },
      reply(m, s, p, x) { if (!['disputed', 'half'].includes(x.answer) || x.slip) fail('changed'); if (p.there) x.reply = 'there'; else { x.reply = 'agree'; x.answer = x.answer === 'disputed' && x.why === 'absent' ? 'none' : 'half'; } log(s.id, 'worker', 'reply', { w: m.code, d: x.d, there: p.there }); return {}; },
      pay_ok(m, s, p, x, y) { if (y.ok != null) fail('changed'); y.ok = p.ok; log(s.id, 'worker', 'pay_answer', { w: m.code, pay: y.id, ok: p.ok }); return {}; },
      ask_cert(m, s) { m.cert = now(); log(s.id, 'worker', 'ask_certificate', { w: m.code }); return {}; }
    };
    const BOSS = {
      remove(m, s) { m.left = true; m.cert = null; log(s.id, 'contractor', 'remove', { w: m.code }); return {}; },
      place(m, s, p) { if (p.by !== 'map' && !(p.acc <= 100)) fail('weak_place'); if (p.lat == null || p.lng == null || Math.abs(p.lat) > 90 || Math.abs(p.lng) > 180) fail('no_place'); Object.assign(s, { lat: p.lat, lng: p.lng, radius: Math.max(50, Math.min(500, p.radius ?? s.radius)) }); log(s.id, 'contractor', 'place', { radius: p.radius ?? null, by: p.by || 'gps' }); return {}; },
      add_worker(m, s, p) { if (cut(p.name, 60).length < 2) fail('no_name'); if (p.consent !== true) fail('no_consent'); const u = { id: id(), role: 'worker', name: cut(p.name, 60), trade: cut(p.trade || 'Helper', 30), claim: code(8) }; D.users.push(u); addMember(s, u, 'contractor', 'add_worker'); return { claim: u.claim }; },
      rate(m, s, p) { if (!(p.rate >= 100 && p.rate <= 1e4)) fail('bad_amount'); m.rate = Math.round(p.rate); m.rate_ok = null; log(s.id, 'contractor', 'rate', { w: m.code, rate: m.rate }); return {}; },
      help_start(m, s) { const d = today(); if (D.days.some(x => x.member === m.id && x.d === d)) return {}; D.days.push({ id: id(), member: m.id, d, start: now(), start_by: 'contractor', rate: m.rate_ok ? m.rate : null, made: now() }); log(s.id, 'contractor', 'start', { w: m.code, d, at: now() }); return {}; },
      help_end(m, s) { const x = D.days.find(x => x.member === m.id && x.d === today() && x.end == null) || fail('start_first'); Object.assign(x, { end: now(), end_by: 'contractor' }); log(s.id, 'contractor', 'end', { w: m.code, d: x.d, at: now() }); return {}; },
      add_day(m, s, p) { if (p.d > today() || p.d < iso(now() - 31 * 24 * HOUR)) fail('bad_day'); if (D.days.some(x => x.member === m.id && x.d === p.d)) fail('day_exists'); D.days.push({ id: id(), member: m.id, d: p.d, start: null, start_by: 'contractor', end_by: 'contractor', added_late: true, answer: 'approved', rate: m.rate_ok ? m.rate : null, made: now() }); log(s.id, 'contractor', 'add_day', { w: m.code, d: p.d }); return {}; },
      pay(m, s, p) { if (!(p.amt >= 1 && p.amt <= 5e5)) fail('bad_amount'); if (!['cash', 'upi', 'advance'].includes(p.how)) fail('unknown'); const y = { id: id(), member: m.id, amt: Math.round(p.amt), how: p.how, at: now() }; D.pays.push(y); log(s.id, 'contractor', 'pay', { w: m.code, pay: y.id, amt: y.amt, how: y.how }); return {}; },
      sign(m, s, p) {
        if (cut(p.name, 60).length < 2) fail('no_name'); if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(p.sig || '') || p.sig.length > 9e4) fail('no_sig');
        const l = of('days', 'member', m.id).filter(x => ['approved', 'half', 'silent'].includes(state(x))); if (!l.length) fail('nothing');
        const sl = { id: id(), code: code(12), member: m.id, signer: cut(p.name, 60), role: cut(p.role || 'Contractor', 30), sig: p.sig, at: now() }; l.forEach(x => { x.slip = sl.id; }); sl.digest = digest(sl.id); D.slips.push(sl); m.cert = null;
        log(s.id, 'contractor', 'sign', { w: m.code, slip: sl.id, days: l.length, digest: sl.digest }); return { code: sl.code };
      },
      history(m, s) { return { broken: broken(s.id), lines: of('events', 'site', s.id).slice(-200).reverse().map(e => ({ n: e.n, at: stamp(e.at), by: e.by, type: e.type, data: e.data, seal: e.seal.slice(0, 8) })) }; }
    };
    /* The job board and ratings, as in jobs.sql. */
    D.openings ||= []; D.requests ||= []; D.ratings ||= [];
    const counted = x => ['approved', 'half', 'silent', 'signed'].includes(state(x));
    const workOf = boss => D.members.filter(m => by('sites', 'id', m.site).owner === boss);
    const daysWith = (w, boss) => D.days.filter(x => counted(x) && workOf(boss).some(m => m.id === x.member && m.user === w)).length;
    const daysCounted = w => new Set(D.days.filter(x => counted(x) && x.d > iso(now() - 365 * 24 * HOUR) && by('members', 'id', x.member).user === w).map(x => x.d)).size;
    const ratingOf = boss => { const l = of('ratings', 'boss', boss), n = l.length; return n < 3 ? { n } : { n, avg: Math.round(l.reduce((a, r) => a + r.stars, 0) / n * 10) / 10, paid: l.filter(r => r.paid).length, safe: l.filter(r => r.safe).length, respect: l.filter(r => r.respect).length }; };
    const factsOf = boss => { const ms = workOf(boss).map(m => m.id), ps = D.pays.filter(y => ms.includes(y.member)); return { days: D.days.filter(x => ms.includes(x.member) && counted(x)).length, paid_ok: ps.filter(y => y.ok === true).length, paid_no: ps.filter(y => y.ok === false).length }; };
    const JOBS = {
      jobs(u) {
        const open = D.openings.filter(q => q.open).reverse();
        if (u.role === 'worker') return {
          openings: open.map(q => { const k = by('sites', 'id', q.site), b = by('users', 'id', k.owner), z = D.requests.find(z => z.opening === q.id && z.user === u.id); return { id: q.id, trade: q.trade, wage: q.wage, pay_every: q.pay_every || 'week', need: q.need, note: q.note, site_id: k.id, site: k.name, address: k.address, lat: k.lat, lng: k.lng, contractor: b.name, firm: b.firm ?? null, rating: ratingOf(b.id), facts: factsOf(b.id), asked: z?.status ?? null, phone: z?.status === 'yes' ? b.phone : null }; }).sort((a, b) => !a.asked - !b.asked),
          bosses: [...new Set(of('members', 'user', u.id).map(m => by('sites', 'id', m.site).owner))].map(id => { const b = by('users', 'id', id), g = D.ratings.find(g => g.boss === id && g.worker === u.id); return { id, name: b.name, firm: b.firm ?? null, days: daysWith(u.id, id), rating: ratingOf(id), mine: g ? { stars: g.stars, paid: g.paid, safe: g.safe, respect: g.respect } : null }; }).sort((a, b) => a.name < b.name ? -1 : 1)
        };
        return { rating: ratingOf(u.id), facts: factsOf(u.id), openings: open.filter(q => by('sites', 'id', q.site).owner === u.id).map(q => ({ id: q.id, trade: q.trade, wage: q.wage, pay_every: q.pay_every || 'week', need: q.need, note: q.note, site_id: q.site, site: by('sites', 'id', q.site).name,
          requests: of('requests', 'opening', q.id).map(z => { const w = by('users', 'id', z.user); return { id: z.id, name: w.name, trade: w.trade ?? null, phone: w.phone ?? null, days: daysCounted(w.id), status: z.status }; }).sort((a, b) => (a.status !== 'asked') - (b.status !== 'asked')) })) };
      },
      job_ask(u, p) { if (u.role !== 'worker') fail('unknown'); D.openings.find(q => q.id === p.opening && q.open) || fail('job_closed'); if (D.requests.filter(z => z.user === u.id && z.status === 'asked').length >= 10) fail('too_many'); if (!D.requests.some(z => z.opening === p.opening && z.user === u.id)) D.requests.push({ id: id(), opening: p.opening, user: u.id, status: 'asked' }); return {}; },
      job_unask(u, p) { if (u.role !== 'worker') fail('unknown'); D.requests = D.requests.filter(z => !(z.opening === p.opening && z.user === u.id)); return {}; },
      job_leave(u, p) {
        if (u.role !== 'worker') fail('unknown'); const m = D.members.find(m => m.site === p.site && m.user === u.id && !m.left); if (!m) fail('not_yours');
        m.left = true; m.cert = null; D.requests = D.requests.filter(z => !(z.user === u.id && D.openings.find(q => q.id === z.opening)?.site === m.site)); log(m.site, 'worker', 'leave', { w: m.code }); return {};
      },
      rate_boss(u, p) {
        if (u.role !== 'worker') fail('unknown'); if (daysWith(u.id, p.boss) < 5) fail('few_days');
        if (!(p.stars >= 1 && p.stars <= 5) || [p.paid, p.safe, p.respect].some(v => typeof v !== 'boolean')) fail('rate_all');
        D.ratings = D.ratings.filter(g => !(g.boss === p.boss && g.worker === u.id)); D.ratings.push({ boss: p.boss, worker: u.id, stars: Math.round(p.stars), paid: p.paid, safe: p.safe, respect: p.respect }); return {};
      },
      job_post(u, p) {
        if (u.role !== 'contractor') fail('unknown'); const s = by('sites', 'id', p.site); if (!s || s.owner !== u.id) fail('not_yours');
        if (!(p.wage >= 100 && p.wage <= 1e4 && p.need >= 1 && p.need <= 200)) fail('bad_amount'); if (D.openings.filter(q => q.open && by('sites', 'id', q.site).owner === u.id).length >= 10) fail('too_many');
        D.openings.push({ id: id(), site: s.id, trade: cut(p.trade || 'Helper', 30), wage: Math.round(p.wage), need: Math.round(p.need), note: cut(p.note, 120), pay_every: ['day', 'week', 'month'].includes(p.pay_every) ? p.pay_every : 'week', open: true }); return {};
      },
      job_close(u, p) { const q = D.openings.find(q => q.id === p.opening); if (u.role !== 'contractor' || !q || by('sites', 'id', q.site).owner !== u.id) fail('not_yours'); q.open = false; return {}; },
      job_reply(u, p) { const z = by('requests', 'id', p.request), q = z && D.openings.find(q => q.id === z.opening); if (u.role !== 'contractor' || !q || by('sites', 'id', q.site).owner !== u.id) fail('not_yours'); if (z.status !== 'asked') fail('changed'); z.status = p.ok ? 'yes' : 'no';
        if (p.ok) {
          const s = by('sites', 'id', q.site), m = D.members.find(m => m.site === s.id && m.user === z.user) || addMember(s, { id: z.user }, 'contractor', 'join');
          m.left = false; m.rate_ok = m.rate === q.wage ? m.rate_ok : null; m.rate = q.wage; log(s.id, 'contractor', 'hired', { w: m.code, rate: q.wage, every: q.pay_every || 'week' });
        }
        return {}; }
    };
    function run(action, token, p) {
      if (OPEN[action]) return OPEN[action](p);
      const u = by('users', 'id', D.sessions[token]); if (!u) fail('login');
      if (ANY[action]) return ANY[action](u, p, token);
      if (JOBS[action]) return JOBS[action](u, p);
      if (u.role === 'worker') {
        if (action === 'join') { const s = by('sites', 'code', String(p.code).toUpperCase()) || fail('bad_site'); return { member: (D.members.find(m => m.site === s.id && m.user === u.id) || addMember(s, u, 'worker', 'join')).id }; }
        const x = p.day && by('days', 'id', p.day), y = p.pay && by('pays', 'id', p.pay), m = by('members', 'id', x?.member || y?.member || p.member);
        if (!m || m.user !== u.id) fail('not_yours'); if (!WORKER[action]) fail('unknown'); return WORKER[action](m, by('sites', 'id', m.site), p, x, y);
      }
      if (action.startsWith('admin_')) {
        if (!u.admin) fail('not_yours');
        if (action === 'admin_overview') return { sites: D.sites.map(s => { const o = by('users', 'id', s.owner), ms = of('members', 'site', s.id), ds = D.days.filter(x => ms.some(m => m.id === x.member)); return { short: s.short, name: s.name, owner: o.name, phone: o.phone, workers: ms.filter(m => !m.left).length, days: ds.length, last: ds.map(x => x.d).sort().at(-1) ?? null }; }), people: D.users.filter(q => !q.gone).map(q => ({ id: q.id, name: q.name, phone: q.phone ?? null, role: q.role, admin: !!q.admin, codes: of('members', 'user', q.id).map(m => m.code).join(', ') || null })) };
        if (action === 'admin_days') return { sites: D.sites.map(s => ({ members: of('members', 'site', s.id).map(memJ) })) };
        const v = by('users', 'id', p.user); if (!v || v.gone || v.admin) fail('not_yours');
        if (action === 'admin_reset_pin') { if (!v.phone) fail('bad_phone'); if (!pinOk(String(p.pin || ''))) fail('weak_pin'); Object.assign(v, { pin: sha('demo' + p.pin), fails: 0, locked: 0 }); }
        else if (action === 'admin_delete') { if (by('sites', 'owner', v.id)) fail('has_sites'); const ms = of('members', 'user', v.id); ms.forEach(m => log(m.site, 'team', 'deleted', { w: m.code })); D.photos = D.photos.filter(x => !ms.some(m => m.id === x.member)); Object.assign(v, { name: 'Deleted', phone: null, pin: null, age: null, trade: null, claim: null, gone: true }); }
        else fail('unknown');
        for (const k in D.sessions) if (D.sessions[k] === v.id) delete D.sessions[k]; return {};
      }
      if (action === 'new_site') { if (cut(p.name, 60).length < 2) fail('no_name'); const s = { id: id(), code: code(10), short: 'S' + (D.sites.length + 1), owner: u.id, name: cut(p.name, 60), address: cut(p.address, 160), state: p.state || 'Delhi', lat: p.lat ?? null, lng: p.lng ?? null, radius: 150 }; D.sites.push(s); log(s.id, 'contractor', 'site', { site: s.short }); return { site: s.id }; }
      if (action === 'answer') {
        if (!['approved', 'half', 'disputed'].includes(p.answer)) fail('unknown');
        const l = (p.days || []).map(d => by('days', 'id', d)), own = x => x && by('sites', 'id', by('members', 'id', x.member).site).owner === u.id; if (!l.length || !l.every(own)) fail('not_yours'); if (l.some(x => x.slip)) fail('signed_already');
        l.forEach(x => { const m = by('members', 'id', x.member); Object.assign(x, { answer: p.answer, why: p.answer === 'disputed' ? p.why ?? null : null, reply: null }); log(m.site, 'contractor', 'answer', { w: m.code, d: x.d, answer: p.answer, why: p.why ?? null }); }); return {};
      }
      const m = p.member && by('members', 'id', p.member), s = by('sites', 'id', p.site || m?.site); if (!s || s.owner !== u.id) fail('not_yours');
      if (!BOSS[action] || (!m && !['place', 'add_worker', 'history'].includes(action))) fail('unknown'); return BOSS[action](m, s, p);
    }
    return {
      live: false, now, iso, data: () => D,
      async call(action, token = null, p = {}) { const r = JSON.parse(JSON.stringify(run(action, token, p))); if (!['jobs', 'admin_overview', 'admin_days', 'me', 'photo', 'verify', 'site_info', 'history'].includes(action)) store(D); return r; },
      skip(ms) { D.off += ms; store(D); }, session: u => session(u).token, make: { log, id, code, sha }
    };
  }
  return { live, demo, iso, HOUR, sha };
})();
if (typeof module !== 'undefined') module.exports = Backend;
