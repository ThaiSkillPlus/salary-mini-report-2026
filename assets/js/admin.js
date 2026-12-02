/* ระบบจัดการ (แอดมิน) — Mini Report Salary Thailand 2026/27 · v2.0.0
   โหลดเฉพาะเมื่อผู้ใช้ระดับแอดมินเปิดหน้า #/admin · ทุกคำสั่งตรวจสิทธิ์ซ้ำที่หลังบ้าน */
(function () {
  'use strict';
  let C, ROOT, TAB = 'stats', SUB = 'log', Q = {}, LAST = {};
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const TABS = [['stats', 'ภาพรวม'], ['users', 'ผู้ใช้'], ['members', 'สมาชิก'], ['requests', 'คำขอใช้สิทธิ์'], ['contacts', 'ติดต่อกลับ'], ['logs', 'บันทึก'], ['settings', 'ตั้งค่า']];
  const TIER = { registered: 'ทั่วไป', member: 'สมาชิก', admin: 'แอดมิน', 'public': 'ทุกคน' };
  const e = s => C.esc(s);

  function mount(root, ctx) {
    C = ctx; ROOT = root;
    root.innerHTML = `<div class="adm">
      <div class="adm-h"><div><div class="crumb" style="color:var(--o1)">Mini Report · Admin</div><h1>ระบบจัดการสมาชิกและข้อมูล</h1>
        <p class="small muted" style="margin:4px 0 0">เข้าสู่ระบบในชื่อ <b>${e(C.AUTH.email)}</b> · ทุกการดำเนินการถูกบันทึกไว้ · ข้อมูลในหน้านี้เป็นข้อมูลส่วนบุคคล ห้ามเผยแพร่</p></div>
        <button class="btn btn-w btn-sm" id="admReload">&#8635; โหลดใหม่</button></div>
      <div class="tabs adm-tabs" id="admTabs">${TABS.map(([k, l]) => `<button data-t="${k}">${l}<span class="cnt" data-cnt="${k}"></span></button>`).join('')}</div>
      <div id="admBody"></div></div>`;
    $('#admTabs').onclick = ev => { const b = ev.target.closest('[data-t]'); if (b) { TAB = b.dataset.t; draw(); } };
    $('#admReload').onclick = () => draw();
    draw();
  }

  function draw() {
    $$('#admTabs [data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === TAB));
    const body = $('#admBody');
    body.innerHTML = `<div class="lk-card" style="box-shadow:none"><div class="spin"></div></div>`;
    const fn = { stats: drawStats, users: drawUsers, members: drawMembers, requests: drawRequests, contacts: drawContacts, logs: drawLogs, settings: drawSettings }[TAB];
    fn(body).catch(err => { body.innerHTML = `<div class="note">${e(C.errMsg(err))}</div>`; });
  }

  const fmtD = s => s ? String(s).replace(/:\d\d$/, '') : '';
  const badge = (txt, kind) => `<span class="ab ab-${kind || 'n'}">${e(txt)}</span>`;
  const search = (id, ph) => `<div class="adm-tools"><input class="inp" id="${id}" type="search" placeholder="${e(ph)}" value="${e(Q[TAB + id] || '')}"><button class="btn btn-w btn-sm" data-csv>&#8681; ส่งออก CSV</button></div>`;
  function bindSearch(id, redraw) {
    const i = $('#' + id); let tm;
    i.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { Q[TAB + id] = i.value; redraw(); }, 350); };
    const b = $('[data-csv]'); if (b) b.onclick = () => csv(LAST[TAB]);
  }
  function csv(d) {
    if (!d) return;
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const lines = [d.head.map(q).join(',')].concat(d.rows.map(r => r.v.map(q).join(',')));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = `minireport_${TAB}_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    C.toast('ส่งออกแล้ว · ไฟล์มีข้อมูลส่วนบุคคล โปรดเก็บอย่างปลอดภัย');
  }
  async function list(sheet, q, limit) { const r = await C.api('aList', { sheet, q: q || '', limit: limit || 500 }); LAST[TAB] = r; return r; }

  /* ---------- ภาพรวม ---------- */
  async function drawStats(body) {
    const s = (await C.api('aStats')).stats;
    const cnt = (k, v) => { const el = $(`[data-cnt="${k}"]`); if (el) el.textContent = v ? ' ' + v : ''; };
    cnt('requests', s.pendingRequests); cnt('contacts', s.newContacts);
    const kpi = (v, l, cls) => `<div class="stat ${cls || ''}"><div class="v num">${C.nf(v)}</div><div class="l">${l}</div></div>`;
    const dist = (title, m) => { const arr = Object.entries(m || {}).sort((a, b) => b[1] - a[1]).slice(0, 12); const mx = Math.max(1, ...arr.map(x => x[1]));
      return `<div class="card flat"><h3 style="font-size:16px">${title}</h3><div class="bars" style="margin-top:10px">${arr.map(([k, v]) => `<div class="bar" style="cursor:default"><span class="n">${e(k)}</span><span class="t"><span class="f" style="width:${v / mx * 100}%"></span></span><span class="v">${v}</span></div>`).join('') || '<p class="muted small">ยังไม่มีข้อมูล</p>'}</div></div>`; };
    body.innerHTML = `
      ${s.pendingRequests ? `<div class="note" style="margin-bottom:14px">มีคำขอใช้สิทธิ์เจ้าของข้อมูลรอดำเนินการ <b>${s.pendingRequests}</b> รายการ ต้องดำเนินการและแจ้งผลภายใน 30 วัน <button class="btn btn-o btn-sm" data-go="requests" style="margin-left:8px">ดูคำขอ</button></div>` : ''}
      <div class="adm-kpi">${kpi(s.users, 'ผู้ใช้ทั้งหมด')}${kpi(s.registered, 'ผู้ลงทะเบียนทั่วไป')}${kpi(s.members, 'ผู้ใช้ระดับสมาชิก')}${kpi(s.memberEntries, 'รายการในทะเบียนสมาชิก')}
        ${kpi(s.new7, 'ลงทะเบียนใหม่ 7 วัน')}${kpi(s.new30, 'ลงทะเบียนใหม่ 30 วัน')}${kpi(s.active7, 'เข้าใช้ใน 7 วัน')}${kpi(s.loginsToday, 'เข้าสู่ระบบวันนี้')}
        ${kpi(s.research, 'ยินยอมใช้ข้อมูลวิเคราะห์')}${kpi(s.marketing, 'ยินยอมรับข่าวสาร')}${kpi(s.newContacts, 'ข้อความติดต่อกลับใหม่')}${kpi(s.mailQuota, 'โควตาอีเมลคงเหลือวันนี้', s.mailQuota < 20 ? 'warn' : '')}</div>
      <div class="grid g2" style="margin-top:18px;align-items:start">${dist('ประเภทธุรกิจ', s.byBiz)}${dist('ช่วงเงินเดือน', s.bySal)}${dist('ระดับตำแหน่ง', s.byLevel)}${dist('ขนาดองค์กร', s.bySize)}</div>
      <div class="card flat" style="margin-top:18px"><h3 style="font-size:16px">ข้อมูลระบบ</h3><dl class="kv">
        <dt>เวอร์ชันหลังบ้าน</dt><dd>${e(s.version)}</dd><dt>รุ่นข้อมูล</dt><dd>${e(s.dataVersion)}</dd><dt>เซสชันที่ใช้งานอยู่</dt><dd>${C.nf(s.activeSessions)}</dd>
        <dt>ฐานข้อมูล (Google Sheet)</dt><dd><a href="${e(s.sheetUrl)}" target="_blank" rel="noopener">เปิดชีต &#8599;</a> <span class="tiny muted">(เฉพาะบัญชีที่ได้รับสิทธิ์)</span></dd></dl></div>`;
    $$('[data-go]', body).forEach(b => b.onclick = () => { TAB = b.dataset.go; draw(); });
  }

  /* ---------- ผู้ใช้ ---------- */
  async function drawUsers(body) {
    body.innerHTML = search('uq', 'ค้นหาอีเมล ชื่อ องค์กร…') + `<div id="uTbl"></div>`;
    bindSearch('uq', () => drawUsers(body));
    const d = await list('users', Q.usersuq);
    const H = d.head;
    $('#uTbl').innerHTML = `<p class="small muted">${C.nf(d.total)} รายการ${d.total > d.rows.length ? ` (แสดงล่าสุด ${d.rows.length})` : ''}</p>
      <div class="tbl-wrap"><table class="t adm-t"><thead><tr><th>อีเมล</th><th>องค์กร / ชื่อ</th><th>ระดับ</th><th>สถานะ</th><th>ลงทะเบียน</th><th>เข้าใช้ล่าสุด</th><th>ครั้ง</th><th>ธุรกิจ · เงินเดือน</th><th>ยินยอม</th><th></th></tr></thead><tbody>
      ${d.rows.map(x => { const v = x.v; return `<tr data-r="${x.r}">
        <td><b>${e(v[0])}</b></td><td>${e(v[7])}<div class="tiny muted">${e(v[6])}${v[8] ? ' · ' + e(v[8]) : ''}</div></td>
        <td>${badge(TIER[x.tier] || x.tier, x.tier === 'member' ? 'o' : x.tier === 'admin' ? 'd' : 'n')}</td>
        <td>${badge(v[5] || 'ใช้งาน', v[5] === 'ระงับ' ? 'r' : 'g')}</td><td class="tiny">${e(fmtD(v[1]))}</td><td class="tiny">${e(fmtD(v[2]))}</td><td>${e(v[3])}</td>
        <td class="tiny">${e(v[11])}<br>${e(v[16])}</td><td class="tiny">${v[17] === 'ยินยอม' ? 'วิเคราะห์ ✓' : ''}${v[19] === 'ยินยอม' ? '<br>ข่าวสาร ✓' : ''}</td>
        <td class="acts">${x.tier === 'registered' ? `<button class="btn btn-w btn-sm" data-a="promote" data-email="${e(v[0])}" data-org="${e(v[7])}">เป็นสมาชิก</button>` : ''}
          <button class="btn btn-w btn-sm" data-a="${v[5] === 'ระงับ' ? 'activate' : 'suspend'}" data-email="${e(v[0])}">${v[5] === 'ระงับ' ? 'เปิดใช้' : 'ระงับ'}</button>
          <button class="btn btn-sm adm-del" data-a="erase" data-email="${e(v[0])}">ลบข้อมูล</button></td></tr>`; }).join('') || `<tr><td colspan="10" class="muted">ไม่พบข้อมูล</td></tr>`}</tbody></table></div>`;
    $('#uTbl').onclick = ev => {
      const b = ev.target.closest('[data-a]'); if (!b) return;
      const em = b.dataset.email;
      if (b.dataset.a === 'promote') C.confirmBox(`เพิ่ม ${em} เป็นสมาชิก (อายุตามค่าตั้งต้น)?`, () => run('aPromote', { email: em, org: b.dataset.org }, 'เพิ่มเป็นสมาชิกแล้ว'));
      if (b.dataset.a === 'suspend') C.confirmBox(`ระงับบัญชี ${em}? ผู้ใช้จะถูกออกจากระบบทุกอุปกรณ์`, () => run('aUserSave', { email: em, status: 'ระงับ' }, 'ระงับแล้ว'));
      if (b.dataset.a === 'activate') run('aUserSave', { email: em, status: 'ใช้งาน' }, 'เปิดใช้งานแล้ว');
      if (b.dataset.a === 'erase') erase(em);
    };
  }
  function erase(email, requestId) {
    const v = prompt(`ลบข้อมูลส่วนบุคคลของ ${email} ถาวร (ข้อมูลโปรไฟล์ เซสชัน และทำให้บันทึกไม่ระบุตัวตน)\n\nพิมพ์อีเมลนี้อีกครั้งเพื่อยืนยัน`);
    if (v == null) return;
    if (v.trim().toLowerCase() !== email) { C.toast('อีเมลไม่ตรง ยกเลิกการลบ'); return; }
    run('aUserErase', { email, confirm: email, requestId: requestId || '' }, 'ลบข้อมูลแล้ว');
  }
  async function run(action, payload, okMsg) {
    try { const r = await C.api(action, payload); C.toast(okMsg); draw(); return r; } catch (err) { C.toast(C.errMsg(err) + (err.code ? ` (${err.code}${err.msg ? ': ' + err.msg : ''})` : '')); }
  }

  /* ---------- สมาชิก ---------- */
  async function drawMembers(body) {
    body.innerHTML = `<div class="grid g2" style="align-items:start">
      <form class="card flat form" id="mF"><h3 style="font-size:16px">เพิ่ม / แก้ไขสมาชิก</h3><input type="hidden" name="r"><input type="hidden" name="oldValue">
        <div class="grid g2" style="gap:10px"><label>ประเภท<select class="sel" name="type"><option value="email">อีเมลรายบุคคล</option><option value="domain">ทั้งโดเมนองค์กร (เช่น company.co.th)</option></select></label>
        <label>อีเมล หรือ โดเมน<input class="inp" name="value" required placeholder="hr@company.co.th"></label></div>
        <div class="grid g2" style="gap:10px"><label>องค์กร<input class="inp" name="org" maxlength="160"></label><label>ชื่อผู้ติดต่อ<input class="inp" name="name" maxlength="120"></label></div>
        <div class="grid g2" style="gap:10px"><label>หมดอายุ (ว่าง = ใช้ค่าตั้งต้น)<input class="inp" name="expires" type="date"></label><label>สถานะ<select class="sel" name="status"><option>ใช้งาน</option><option>ระงับ</option></select></label></div>
        <label>หมายเหตุ<input class="inp" name="note" maxlength="300" placeholder="เช่น ร่วมสำรวจปี 2026/27, ซื้อเล่มเต็ม"></label>
        <p class="tiny muted" style="margin:0">อนุญาตทั้งโดเมนได้เฉพาะโดเมนบริษัท ระบบไม่รับโดเมนอีเมลสาธารณะ เช่น gmail.com</p>
        <div class="err"></div><div style="display:flex;gap:8px"><button class="btn btn-o btn-sm" type="submit">บันทึก</button><button class="btn btn-w btn-sm" type="reset">ล้างฟอร์ม</button></div></form>
      <form class="card flat form" id="mI"><h3 style="font-size:16px">นำเข้าหลายรายการ</h3>
        <p class="small muted" style="margin:0">วางจาก Excel ได้เลย 1 บรรทัดต่อ 1 รายการ: <code>อีเมลหรือโดเมน, องค์กร, ชื่อ, วันหมดอายุ(ปปปป-ดด-วว)</code> · คอลัมน์หลังไม่บังคับ</p>
        <textarea class="inp" name="text" rows="7" placeholder="hr@abc.co.th, บริษัท เอบีซี จำกัด, คุณสมชาย&#10;xyz.com, บริษัท เอ็กซ์วายแซด จำกัด"></textarea>
        <div class="err"></div><button class="btn btn-n btn-sm" type="submit">นำเข้า</button></form></div>
      <div style="margin-top:18px">${search('mq', 'ค้นหาในทะเบียนสมาชิก…')}</div><div id="mTbl"></div>`;
    bindSearch('mq', () => drawMembers(body));
    const f = $('#mF'), imp = $('#mI');
    f.onsubmit = async ev => {
      ev.preventDefault(); const d = Object.fromEntries(new FormData(f));
      if (!d.value.trim()) { f.querySelector('.err').textContent = 'กรุณากรอกอีเมลหรือโดเมน'; return; }
      try { await C.api('aMemberSave', { member: d, oldValue: d.oldValue }); C.toast('บันทึกแล้ว'); drawMembers(body); } catch (err) { f.querySelector('.err').textContent = memErr(err); }
    };
    f.onreset = () => { f.r.value = ''; f.oldValue.value = ''; };
    imp.onsubmit = async ev => {
      ev.preventDefault(); const er = imp.querySelector('.err');
      try { const r = await C.api('aMembersImport', { text: imp.text.value }); er.innerHTML = `<span class="ok">นำเข้า ${r.added} รายการ</span>${r.skippedCount ? ` · ข้าม ${r.skippedCount}: ${r.skipped.map(e).join(' · ')}` : ''}`; imp.text.value = ''; const t = $('#mTbl'); t && drawMemTbl(); }
      catch (err) { er.textContent = C.errMsg(err); }
    };
    await drawMemTbl();
    async function drawMemTbl() {
      const d = await list('members', Q.membersmq);
      $('#mTbl').innerHTML = `<p class="small muted">${C.nf(d.total)} รายการ</p><div class="tbl-wrap"><table class="t adm-t"><thead><tr><th>ประเภท</th><th>อีเมล / โดเมน</th><th>องค์กร</th><th>ชื่อ</th><th>สถานะ</th><th>หมดอายุ</th><th>หมายเหตุ</th><th>เพิ่มโดย</th><th></th></tr></thead><tbody>
        ${d.rows.map(x => { const v = x.v, expired = v[6] && new Date(v[6]) < new Date(); return `<tr>
          <td>${v[0] === 'domain' ? badge('โดเมน', 'd') : badge('อีเมล', 'n')}</td><td><b>${e(v[1])}</b></td><td>${e(v[2])}</td><td>${e(v[3])}</td>
          <td>${badge(v[5] || 'ใช้งาน', v[5] === 'ระงับ' ? 'r' : 'g')}</td><td class="tiny">${expired ? badge('หมดอายุ ' + String(v[6]).slice(0, 10), 'r') : e(String(v[6] || 'ไม่หมดอายุ').slice(0, 10))}</td>
          <td class="tiny">${e(v[4])}</td><td class="tiny">${e(v[7])}</td>
          <td class="acts"><button class="btn btn-w btn-sm" data-edit="${x.r}">แก้ไข</button><button class="btn btn-sm adm-del" data-del="${x.r}" data-v="${e(v[1])}">ลบ</button></td></tr>`; }).join('') || `<tr><td colspan="9" class="muted">ยังไม่มีสมาชิก</td></tr>`}</tbody></table></div>`;
      $('#mTbl').onclick = ev => {
        const ed = ev.target.closest('[data-edit]'), del = ev.target.closest('[data-del]');
        if (ed) {
          const x = d.rows.find(y => String(y.r) === ed.dataset.edit), v = x.v;
          f.r.value = x.r; f.oldValue.value = v[1]; f.type.value = v[0] === 'domain' ? 'domain' : 'email'; f.value.value = v[1]; f.org.value = v[2]; f.name.value = v[3]; f.note.value = v[4];
          f.status.value = v[5] === 'ระงับ' ? 'ระงับ' : 'ใช้งาน'; f.expires.value = v[6] ? String(v[6]).slice(0, 10) : '';
          f.scrollIntoView({ behavior: 'smooth', block: 'center' }); f.value.focus();
        }
        if (del) C.confirmBox(`ลบ ${del.dataset.v} ออกจากทะเบียนสมาชิก?`, () => run('aMemberDelete', { r: +del.dataset.del, value: del.dataset.v }, 'ลบแล้ว'));
      };
    }
  }
  const memErr = err => ({ bad_domain: 'รูปแบบโดเมนไม่ถูกต้อง', public_domain: 'ไม่อนุญาตโดเมนอีเมลสาธารณะ (gmail.com ฯลฯ) ให้เพิ่มเป็นอีเมลรายบุคคลแทน', duplicate: 'มีรายการนี้อยู่แล้ว', bad_date: 'วันที่ไม่ถูกต้อง', stale: 'ข้อมูลถูกแก้ไขจากที่อื่น กรุณาโหลดใหม่' }[err.code] || C.errMsg(err));

  /* ---------- คำขอใช้สิทธิ์ ---------- */
  const REQ_ST = ['รอดำเนินการ', 'กำลังดำเนินการ', 'ดำเนินการแล้ว', 'ปฏิเสธ (แจ้งเหตุผลแล้ว)'];
  async function drawRequests(body) {
    body.innerHTML = `<div class="note" style="margin-bottom:12px">ตาม พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคลฯ ต้องดำเนินการและแจ้งผลแก่เจ้าของข้อมูลภายใน 30 วัน · ตอบกลับผู้ขอทางอีเมลจากบัญชีบริษัท แล้วบันทึกผลที่นี่</div>` + search('rq', 'ค้นหาคำขอ…') + `<div id="rTbl"></div>`;
    bindSearch('rq', () => drawRequests(body));
    const d = await list('requests', Q.requestsrq);
    $('#rTbl').innerHTML = `<div class="tbl-wrap"><table class="t adm-t"><thead><tr><th>เลขที่ / เวลา</th><th>อีเมล</th><th>ประเภท</th><th>รายละเอียด</th><th>สถานะ</th><th>บันทึกผล</th><th></th></tr></thead><tbody>
      ${d.rows.map(x => { const v = x.v, days = Math.floor((Date.now() - new Date(String(v[1]).replace(' ', 'T'))) / 864e5), late = v[5] === 'รอดำเนินการ' && days >= 20;
        return `<tr data-id="${e(v[0])}"><td><b>${e(v[0])}</b><div class="tiny muted">${e(fmtD(v[1]))}</div>${late ? badge(`ผ่านมา ${days} วัน`, 'r') : ''}</td><td>${e(v[2])}</td><td>${e(v[3])}</td><td class="tiny" style="max-width:260px">${e(v[4])}</td>
          <td><select class="sel sm" data-st>${REQ_ST.map(s => `<option ${s === v[5] ? 'selected' : ''}>${s}</option>`).join('')}</select><div class="tiny muted">${e(v[6])} ${e(fmtD(v[7]))}</div></td>
          <td><input class="inp sm" data-note maxlength="500" value="${e(v[8])}" placeholder="เช่น ตอบกลับอีเมลแล้ว"></td>
          <td class="acts"><button class="btn btn-w btn-sm" data-save>บันทึก</button>${/ลบ/.test(v[3]) && v[5] !== 'ดำเนินการแล้ว' && !/^ลบแล้ว/.test(v[2]) ? `<button class="btn btn-sm adm-del" data-erase="${e(v[2])}">ลบข้อมูลผู้ใช้นี้</button>` : ''}</td></tr>`; }).join('') || `<tr><td colspan="7" class="muted">ยังไม่มีคำขอ</td></tr>`}</tbody></table></div>`;
    $('#rTbl').onclick = ev => {
      const tr = ev.target.closest('tr[data-id]'); if (!tr) return;
      if (ev.target.closest('[data-save]')) run('aRowStatus', { sheet: 'requests', id: tr.dataset.id, status: $('[data-st]', tr).value, note: $('[data-note]', tr).value }, 'บันทึกแล้ว');
      const er = ev.target.closest('[data-erase]'); if (er) erase(er.dataset.erase, tr.dataset.id);
    };
  }

  /* ---------- ติดต่อกลับ ---------- */
  const CON_ST = ['ใหม่', 'กำลังดำเนินการ', 'ดำเนินการแล้ว'];
  async function drawContacts(body) {
    body.innerHTML = search('cq', 'ค้นหาชื่อ องค์กร เบอร์ อีเมล…') + `<div id="cTbl"></div>`;
    bindSearch('cq', () => drawContacts(body));
    const d = await list('contacts', Q.contactscq);
    $('#cTbl').innerHTML = `<div class="tbl-wrap"><table class="t adm-t"><thead><tr><th>เลขที่ / เวลา</th><th>ชื่อ / องค์กร</th><th>ติดต่อ</th><th>เรื่อง / ข้อความ</th><th>สถานะ</th><th>บันทึก</th><th></th></tr></thead><tbody>
      ${d.rows.map(x => { const v = x.v; return `<tr data-id="${e(v[0])}"><td><b>${e(v[0])}</b><div class="tiny muted">${e(fmtD(v[1]))}</div></td><td>${e(v[2])}<div class="tiny muted">${e(v[3])}</div></td>
        <td class="tiny">${v[4] ? `<a href="tel:${e(String(v[4]).replace(/[^\d+]/g, ''))}">${e(v[4])}</a><br>` : ''}${v[5] && !/^ลบแล้ว/.test(v[5]) ? `<a href="mailto:${e(v[5])}">${e(v[5])}</a>` : e(v[5])}</td>
        <td class="tiny" style="max-width:300px"><b>${e(v[6])}</b><br>${e(v[7])}</td>
        <td><select class="sel sm" data-st>${CON_ST.map(s => `<option ${s === v[8] ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
        <td><input class="inp sm" data-note maxlength="500" value="${e(v[9])}"></td><td><button class="btn btn-w btn-sm" data-save>บันทึก</button></td></tr>`; }).join('') || `<tr><td colspan="7" class="muted">ยังไม่มีข้อความ</td></tr>`}</tbody></table></div>`;
    $('#cTbl').onclick = ev => {
      const tr = ev.target.closest('tr[data-id]'); if (!tr || !ev.target.closest('[data-save]')) return;
      run('aRowStatus', { sheet: 'contacts', id: tr.dataset.id, status: $('[data-st]', tr).value, note: $('[data-note]', tr).value }, 'บันทึกแล้ว');
    };
  }

  /* ---------- บันทึก ---------- */
  async function drawLogs(body) {
    const SUBS = [['log', 'บันทึกการใช้งาน'], ['consent', 'บันทึกความยินยอม'], ['sessions', 'เซสชัน']];
    body.innerHTML = `<div class="tabs">${SUBS.map(([k, l]) => `<button data-s="${k}" class="${SUB === k ? 'on' : ''}">${l}</button>`).join('')}</div>` + search('lq', 'ค้นหา…') + `<div id="lTbl"></div>`;
    $$('[data-s]', body).forEach(b => b.onclick = () => { SUB = b.dataset.s; drawLogs(body); });
    bindSearch('lq', () => drawLogs(body));
    const d = await list(SUB, Q.logslq, 800);
    $('#lTbl').innerHTML = `<p class="small muted">${C.nf(d.total)} รายการ</p><div class="tbl-wrap"><table class="t adm-t"><thead><tr>${d.head.map(h => `<th>${e(h)}</th>`).join('')}</tr></thead><tbody>
      ${d.rows.map(x => `<tr style="cursor:default">${x.v.map(v => `<td class="tiny">${e(v)}</td>`).join('')}</tr>`).join('') || `<tr><td class="muted">ไม่มีข้อมูล</td></tr>`}</tbody></table></div>`;
  }

  /* ---------- ตั้งค่า ---------- */
  const TIER_KEYS = { tier_B: 'Part B ค่าจ้างเริ่มต้น', tier_C: 'Part C ค่าจ้างตามประสบการณ์', tier_D: 'Part D สวัสดิการ', tier_E: 'Part E HR Benchmark', tier_F: 'Part F ขึ้นเงินเดือน & โบนัส', tier_G: 'Part G ผลวิจัย' };
  const ONOFF = ['notify_contact', 'daily_summary', 'maintenance'];
  async function drawSettings(body) {
    const r = await C.api('aSettingsGet');
    const row = ([k, v, d]) => {
      let inp;
      if (TIER_KEYS[k]) inp = `<select class="sel" name="${k}">${['public', 'registered', 'member'].map(x => `<option value="${x}" ${x === v ? 'selected' : ''}>${{ public: 'ทุกคน (ไม่ต้องลงทะเบียน)', registered: 'ผู้ลงทะเบียนทั่วไปขึ้นไป', member: 'เฉพาะสมาชิก' }[x]}</option>`).join('')}</select>`;
      else if (ONOFF.indexOf(k) >= 0) inp = `<select class="sel" name="${k}"><option value="on" ${v === 'on' ? 'selected' : ''}>เปิด</option><option value="off" ${v !== 'on' ? 'selected' : ''}>ปิด</option></select>`;
      else inp = `<input class="inp" name="${k}" value="${e(v)}">`;
      return `<label class="set-row"><span><b>${e(TIER_KEYS[k] || k)}</b><small class="muted">${e(d)}</small></span>${inp}</label>`;
    };
    const tiers = r.settings.filter(s => TIER_KEYS[s[0]]), rest = r.settings.filter(s => !TIER_KEYS[s[0]]);
    body.innerHTML = `<form class="form" id="sF"><div class="grid g2" style="align-items:start">
      <div class="card flat"><h3 style="font-size:16px">สิทธิ์การเข้าถึงแต่ละส่วน</h3>${tiers.map(row).join('')}</div>
      <div class="card flat"><h3 style="font-size:16px">ค่าระบบ</h3>${rest.map(row).join('')}</div></div>
      <div class="err"></div><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn btn-o" type="submit">บันทึกการตั้งค่า</button>
      <a class="btn btn-w btn-sm" href="${e(r.sheetUrl)}" target="_blank" rel="noopener">เปิดชีตฐานข้อมูล &#8599;</a>${r.folderUrl ? `<a class="btn btn-w btn-sm" href="${e(r.folderUrl)}" target="_blank" rel="noopener">เปิดโฟลเดอร์ภาพส่วนล็อก &#8599;</a>` : ''}</div>
      <p class="tiny muted">การเปลี่ยนสิทธิ์มีผลกับผู้ใช้ภายในประมาณ 5 นาที · เมื่อแก้นโยบายความเป็นส่วนตัว ให้เปลี่ยน privacy_version ให้ตรงกับไฟล์ legal.js บนเว็บ</p></form>`;
    const f = $('#sF'), orig = Object.fromEntries(r.settings.map(s => [s[0], String(s[1])]));
    f.onsubmit = async ev => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(f)), ch = {};
      Object.keys(d).forEach(k => { if (String(d[k]).trim() !== orig[k]) ch[k] = String(d[k]).trim(); });
      if (!Object.keys(ch).length) { C.toast('ไม่มีการเปลี่ยนแปลง'); return; }
      try { await C.api('aSettingsSave', { settings: ch }); C.toast('บันทึกแล้ว ' + Object.keys(ch).length + ' รายการ'); drawSettings(body); }
      catch (err) { f.querySelector('.err').textContent = ({ self_admin: 'รายชื่อแอดมินต้องมีอีเมลของคุณอยู่ด้วย', bad_value: 'ค่าไม่ถูกต้อง: ' + (err.msg || '') }[err.code]) || C.errMsg(err); }
    };
  }

  window.STR_ADMIN = { mount };
})();
