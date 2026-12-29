/* Government forms, filled from the work record.
   1. The Delhi welfare board's own blank forms (pictures made from its PDFs when the site is published), with details typed on top.
   2. The wage slip, muster roll and wage register (Forms V, IX and IV of the Code on Wages rules).
   Nothing here is filled in unless the record or the person said it. Bank, ID and tax numbers are always left blank. */
const Gov = (() => {
  const dm = d => d ? `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}` : '';
  const at = (x, y, v, w = 38) => v ? `<b style="left:${x}%;top:${y}%;max-width:${w}%">${esc(v)}</b>` : '';
  const img = (name, i, label) => `<img src="img/${name}-${i}.jpg" alt="${label}, page ${i}">`;
  /* f = { name, addr, home, father, dob, regno, today } ; positions are % of the page */
  const BENEFITS = [
    { id: 'xl', no: 'XL', en: 'Grant to buy work tools', hi: 'औज़ार ख़रीदने का अनुदान', pages: 3, fill: f => at(50, 21.8, f.name) + at(50, 23.9, f.father) + at(50, 26.2, f.addr) + at(50, 35, f.regno) + at(50, 54.4, f.dob) },
    { id: 'xlii', no: 'XLII', en: 'Medical help', hi: 'इलाज के लिए सहायता', pages: 1, fill: f => at(52, 20, f.name) + at(52, 21.6, f.addr) + at(52, 24.2, f.dob) + at(52, 26.9, f.regno) + at(74, 77.2, f.name, 22) + at(74, 80.2, f.addr, 24) + at(24, 84.8, dm(f.today), 16) },
    { id: 'xliii', no: 'XLIII', en: 'Children’s education scholarship', hi: 'बच्चों की पढ़ाई की छात्रवृत्ति', pages: 3, fill: f => at(57, 55.2, f.name) + at(57, 56.9, f.regno) + at(57, 67.3, f.home || f.addr) },
    { id: 'xliv', no: 'XLIV', en: 'Marriage help', hi: 'शादी के लिए सहायता', pages: 1, fill: f => at(58, 19, f.name) + at(58, 21.2, f.addr) + at(58, 23.3, f.regno) + at(58, 24.9, f.dob) + at(70, 84.3, f.name, 26) + at(23, 90.2, dm(f.today), 16) },
    { id: 'xxxiv', no: 'XXXIV', en: 'Maternity benefit', hi: 'प्रसूति लाभ', pages: 2, fill: f => at(48, 26.8, f.name, 40) + at(48, 28.5, f.addr, 40) + at(48, 30.9, f.regno) + at(48, 33.8, f.dob) + at(69, 90.4, f.name, 26) + at(21, 96.2, dm(f.today), 16) },
    { id: 'xxxv', no: 'XXXV', en: 'Pension (after 60)', hi: 'पेंशन (60 के बाद)', pages: 1, fill: f => at(52, 27.7, f.name, 40) + at(52, 29.3, f.addr, 40) + at(52, 32.5, f.regno) + at(70, 95.2, f.name, 26) + at(24, 97.9, dm(f.today), 16) }
  ];
  function benefit(id, f) {
    const b = BENEFITS.find(b => b.id === id);
    return Array.from({ length: b.pages }, (_, i) => `<section class="a4 form any">${img('bocw-' + b.id, i + 1, 'Official Form ' + b.no)}${i ? '' : b.fill(f)}</section>`).join('');
  }

  const RULES = 'Code on Wages Rules, 2026';
  const foot = `<p class="made">Columns follow ${RULES}. The central rules (8 May 2026) and the Delhi rules (in force 3 December 2026) use Forms IV, V and IX; in other states, check your state’s form. Boxes left blank are not in the Pramaan record. Fill them by hand.</p>`;
  const sheet = (h, c = '') => `<section class="a4 ${c}">${h}</section>`;
  const title = (no, en, hi) => `<div class="gh"><b>FORM ${no}</b><h1>${en}</h1><p>${hi} · ${RULES}</p></div>`;
  const kv = l => `<table class="gkv">${l.map(([a, b]) => `<tr><th>${a}</th><td>${esc(b ?? '')}</td></tr>`).join('')}</table>`;
  const counted = x => ['approved', 'half', 'silent', 'signed'].includes(x.state);
  const sum = (m, mon) => {
    const l = m.days.filter(x => x.d.startsWith(mon) && counted(x)), units = l.reduce((a, x) => a + x.units, 0), gross = l.reduce((a, x) => a + x.units * (x.rate || 0), 0);
    const ps = m.pays.filter(p => p.ok && Backend.iso(Date.parse(p.at)).startsWith(mon)), adv = ps.filter(p => p.how === 'advance').reduce((a, p) => a + p.amt, 0), paid = ps.reduce((a, p) => a + p.amt, 0);
    return { units, gross, adv, paid, last: ps.at(-1) };
  };
  const firm = me => [me.firm, me.name].filter(Boolean).join(', ');

  /* Form V: wage slip */
  function wageSlip(m, s, today, me) {
    const mon = today.slice(0, 7), c = sum(m, mon);
    return sheet(`${title('V', 'Wage slip', 'वेतन पर्ची')}${kv([['Date of issue', dm(today)], ['Name of the establishment', s.name], ['Address', s.address], ['Period', monthName(today)]])}
      <h3>Employee</h3>${kv([['Name of employee', m.name], ['Father’s / spouse’s name', ''], ['Designation', m.trade], ['UAN', ''], ['Bank account number', '']])}
      <h3>Wages</h3>${kv([['Wage period', monthName(today)], ['Rate of wages: basic (per day)', m.rate ? rs(m.rate) : ''], ['Dearness allowance', ''], ['Other allowances', ''], ['Attendance / units of work done', c.units], ['Overtime wages', '']])}
      <h3>Amount</h3>${kv([['Gross wages payable', rs(c.gross)], ['Deductions: PF', ''], ['Deductions: ESI', ''], ['Deductions: others (advance)', c.adv ? rs(c.adv) : ''], ['Net wages (gross less advance)', rs(Math.max(0, c.gross - c.adv))]])}
      <div class="signs"><div class="box"><p>Employer / pay-in-charge signature</p></div><div class="box"><p>Employee signature</p></div></div>${foot}`);
  }
  /* Form IX: attendance register-cum-muster roll */
  function muster(s, today, me) {
    const mon = today.slice(0, 7), n = new Date(Date.UTC(+mon.slice(0, 4), +mon.slice(5), 0)).getUTCDate(), ds = Array.from({ length: n }, (_, i) => `${mon}-${String(i + 1).padStart(2, '0')}`);
    const hm = v => v ? new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: TZ }).format(new Date(v)) : '';
    const cell = x => !x ? '' : !counted(x) ? (x.state === 'none' ? 'A' : x.state === 'disputed' ? '?' : '…') : x.start ? `${hm(x.start)}<br>${hm(x.end) || '–'}` : 'P';
    const l = s.members.filter(m => m.name !== 'Deleted'), pages = [];
    for (let i = 0; i < Math.max(1, l.length); i += 14) pages.push(l.slice(i, i + 14));
    return pages.map((q, k) => sheet(`${title('IX', 'Attendance register-cum-muster roll', 'हाज़िरी रजिस्टर')}${kv([['Name of the establishment', s.name], ['Name of the employer', firm(me)], ['Name of the owner', ''], ['Registration number (LIN)', ''], ['For the month of', monthName(today)]])}
      <table class="grid muster"><tr><th>Sl</th><th>Employee code</th><th>Name</th><th>Designation</th><th>Shift</th><th>Place of work</th>${ds.map(d => `<th>${+d.slice(8)}</th>`).join('')}<th>Total days</th><th>OT hours</th></tr>${q.map((m, i) => `<tr><td>${k * 14 + i + 1}</td><td>${esc(m.code)}</td><td>${esc(m.name)}</td><td>${esc(m.trade || '')}</td><td></td><td>${esc(s.name)}</td>${ds.map(d => `<td>${cell(m.days.find(x => x.d === d))}</td>`).join('')}<td><b>${sum(m, mon).units}</b></td><td></td></tr>`).join('')}</table>
      <p class="made">In and out times as scanned at the site (24-hour). P added by the contractor, A agreed absent, ? disputed.</p><div class="signs"><div></div><div class="box"><p>Signature of register keeper</p></div></div>${foot}`, 'wide')).join('');
  }
  /* Form IV: register of wages, deductions */
  function wageRegister(s, today, me) {
    const mon = today.slice(0, 7), l = s.members.filter(m => m.name !== 'Deleted'), pages = [];
    for (let i = 0; i < Math.max(1, l.length); i += 16) pages.push(l.slice(i, i + 16));
    const head = ['Sl', 'Employee code', 'Name', 'Designation', 'Department', 'Payment frequency', 'Wage period from', 'to', 'Days worked', 'OT hours', 'Rate: basic', 'Rate: DA', 'Rate: allowances', 'Earned', 'Total', 'PF', 'ESI', 'Society', 'Income tax', 'Insurance', 'Advances', 'Fines', 'Damage', 'Total deductions', 'Others', 'Net payment', 'Date of payment', 'Receipt / bank txn ID', 'Fine: act', 'Fine: amount', 'Damage or loss', 'Employer signature'];
    return pages.map((q, k) => sheet(`${title('IV', 'Register of wages, overtime, fines and deductions', 'मज़दूरी रजिस्टर')}${kv([['Name of the establishment', s.name], ['Name of the employer', firm(me)], ['Name of the owner', ''], ['PAN / TAN of employer', ''], ['Labour identification number', '']])}
      <table class="grid wreg"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${q.map((m, i) => { const c = sum(m, mon), n = new Date(Date.UTC(+mon.slice(0, 4), +mon.slice(5), 0)).getUTCDate(); const v = [k * 16 + i + 1, m.code, m.name, m.trade, '', 'Monthly', dm(mon + '-01'), dm(mon + '-' + n), c.units, '', m.rate || '', '', '', c.gross, c.gross, '', '', '', '', '', c.adv || '', '', '', c.adv || '', '', Math.max(0, c.gross - c.adv), c.last ? dm(Backend.iso(Date.parse(c.last.at))) : '', '', '', '', '', '']; return `<tr>${v.map(x => `<td>${esc(x ?? '')}</td>`).join('')}</tr>`; }).join('')}</table>${foot}`, 'wide')).join('');
  }
  return { BENEFITS, benefit, wageSlip, muster, wageRegister };
})();
