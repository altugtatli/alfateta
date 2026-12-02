// AlfaTeta iletişim formu: Turnstile kontrolü + Cloudflare Email Sending (REST API)
// Gerekli ortam değişkenleri (Cloudflare Pages > Settings > Variables and secrets):
//   TURNSTILE_SECRET (secret), EMAIL_TOKEN (secret), ACCOUNT_ID (text), FORM_TO (text)
const FROM = 'bildirim@form.alfateta.net';

function json(body, status) {
  return new Response(JSON.stringify(body), { status: status || 200, headers: { 'content-type': 'application/json; charset=utf-8' } });
}
function clean(v, max) { return String(v || '').replace(/\r/g, '').trim().slice(0, max); }
function oneLine(v) { return v.replace(/\n/g, ' '); }
function esc(s) { return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

export async function onRequestPost({ request, env }) {
  let f;
  try { f = await request.formData(); } catch (e) { return json({ ok: false, error: 'form' }, 400); }

  // Bal tuzağı: gerçek ziyaretçi bu alanı görmez; doluysa robottur, sessizce "tamam" de
  if (clean(f.get('website'), 200)) return json({ ok: true });

  const ad = oneLine(clean(f.get('ad'), 120));
  const sirket = oneLine(clean(f.get('sirket'), 160));
  const eposta = oneLine(clean(f.get('eposta'), 200));
  const telefon = oneLine(clean(f.get('telefon'), 40));
  const konu = oneLine(clean(f.get('konu'), 120));
  const mesaj = clean(f.get('mesaj'), 5000);
  const onay = f.get('onay') === 'evet';
  const dil = f.get('dil') === 'en' ? 'en' : 'tr';

  const epostaGecerli = !eposta || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta);
  if (!ad || !mesaj || !onay || (!eposta && !telefon) || !epostaGecerli) return json({ ok: false, error: 'eksik' }, 400);

  // Turnstile doğrulaması
  const token = clean(f.get('cf-turnstile-response'), 4096);
  if (!token) return json({ ok: false, error: 'robot' }, 400);
  const v = new FormData();
  v.append('secret', env.TURNSTILE_SECRET);
  v.append('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) v.append('remoteip', ip);
  const tr = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: v }).then(r => r.json()).catch(() => ({}));
  if (!tr.success) return json({ ok: false, error: 'robot' }, 400);

  const satirlar = [
    ['Ad', ad], ['Şirket', sirket], ['E-posta', eposta], ['Telefon', telefon], ['Konu', konu], ['Dil', dil.toUpperCase()]
  ].filter(x => x[1]);
  const text = satirlar.map(x => x[0] + ': ' + x[1]).join('\n') + '\n\nMesaj:\n' + mesaj + '\n\n(alfateta.net iletişim formundan)';
  const html = '<table cellpadding="4">' + satirlar.map(x => '<tr><td><b>' + esc(x[0]) + '</b></td><td>' + esc(x[1]) + '</td></tr>').join('') +
    '</table><p><b>Mesaj:</b></p><p>' + esc(mesaj).replace(/\n/g, '<br>') + '</p><p style="color:#888">alfateta.net iletişim formundan</p>';

  const body = {
    to: [env.FORM_TO],
    from: FROM,
    subject: 'Site formu: ' + (konu || 'Yeni mesaj') + ' - ' + ad,
    text, html
  };
  if (eposta) body.reply_to = eposta;

  const r = await fetch('https://api.cloudflare.com/client/v4/accounts/' + env.ACCOUNT_ID + '/email/sending/send', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + env.EMAIL_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  }).catch(() => null);
  let res = {};
  try { res = r ? await r.json() : {}; } catch (e) {}
  if (!r || !r.ok || !res.success) {
    console.log('email error', r && r.status, JSON.stringify(res.errors || []));
    const kod = (res.errors || []).map(e => e.code).join(',') || (r ? 'http' + r.status : 'ag');
    return json({ ok: false, error: 'gonderim', kod: kod }, 502);
  }
  return json({ ok: true });
}

export function onRequest() {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
}
