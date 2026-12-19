// E-mails aux clients via Brevo (https://developers.brevo.com/reference/sendtransacemail).
// Variables Railway : BREVO_API_KEY (clé API Brevo), BREVO_SENDER (adresse d'envoi validée dans Brevo),
//                     BREVO_SENDER_NAME (défaut « 7 Amen avant l’Aube »), EMAIL_DAILY_LIMIT (défaut 290 : plan gratuit = 300/jour).
const BREVO_URL = process.env.BREVO_URL || 'https://api.brevo.com/v3/smtp/email';
const APP_URL = process.env.APP_URL || 'https://app-7amens.online';
// APP_URL peut être un domaine (https://x.fr) ou une page (https://reiswqi.github.io/app/temps-abondance.html)
const appLink = q => APP_URL.replace(/\/$/, '') + (/\.html?$/.test(APP_URL) ? '' : '/') + q;
const SUPPORT = process.env.SUPPORT_EMAIL || 'contact@app-7amens.online';   // « Répondre » des clients (redirigé vers le Gmail de Lucas)
const cfg = () => ({ key: process.env.BREVO_API_KEY || '', sender: process.env.BREVO_SENDER || '', senderName: process.env.BREVO_SENDER_NAME || '7 Amen avant l’Aube',
  limit: Math.max(1, +process.env.EMAIL_DAILY_LIMIT || 290) });

const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function firstName(name) {
  const f = String(name || '').trim().split(/\s+/)[0] || '';
  if (!/^[\p{L}'-]{2,30}$/u.test(f)) return '';
  return f.charAt(0).toUpperCase() + f.slice(1).toLowerCase();
}
// E-mail d'annonce du nouvel accès : gros caractères, fond clair, un seul bouton (public 50 ans et +)
function accessEmail(email, name) {
  // Modèle demandé par Lucas (15/12/2026) : simple, fond gris clair, carte blanche, bouton brun. Nom et e-mail = ceux de l'achat KashPay.
  const p = firstName(name), full = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 80), link = appLink('?e=' + encodeURIComponent(email));
  const subject = p ? `${p}, votre accès est prêt 🙏` : 'Votre accès est prêt 🙏';
  const B = 'font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#2b2b2b';
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${h(subject)}</title></head>
<body style="margin:0;padding:0;background:#f2f2f2">
<div style="display:none;max-height:0;overflow:hidden">Vos prières sont débloquées : un seul bouton à toucher.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f2"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;background:#ffffff;border-radius:10px"><tr><td style="padding:30px 34px 26px;${B}">
 <h1 style="margin:0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:1.3;color:#7a4a12">Votre accès est prêt 🙏</h1>
 <p style="margin:0 0 14px">${full ? 'Bonjour ' + h(full) + ',' : 'Bonjour,'}</p>
 <p style="margin:0 0 14px">Merci pour votre achat de <b>7 Amen avant l’Aube</b>. Vos prières sont déjà débloquées et vous attendent.</p>
 <p style="margin:0 0 8px"><b>Pour entrer, c’est très simple :</b></p>
 <p style="margin:0 0 6px">1. Touchez le bouton ci-dessous.</p>
 <p style="margin:0 0 6px">2. Si l’on vous le demande, indiquez l’e-mail utilisé lors de votre achat :<br><a href="${h(link)}" style="color:#1a4fd6;font-weight:bold">${h(email)}</a></p>
 <p style="margin:0 0 22px">3. C’est tout. Aucun mot de passe à retenir.</p>
 <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto 24px"><tr><td style="background:#7a4a12;border-radius:8px">
  <a href="${h(link)}" style="display:inline-block;padding:15px 30px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none">Ouvrir mes prières</a>
 </td></tr></table>
 <p style="margin:0 0 14px">Commencez aujourd’hui par l’introduction, puis priez la Première Veille. Chaque nouvelle veille s’ouvre à 3 h 30 du matin. Si vous avez ajouté un contenu en plus, vous le trouverez aussi dans l’application.</p>
 <p style="margin:0 0 14px">Besoin d’aide ? Répondez simplement à cet e-mail ou écrivez à <a href="mailto:${h(SUPPORT)}" style="color:#7a4a12">${h(SUPPORT)}</a>.</p>
 <p style="margin:0 0 22px">Que Dieu vous accompagne à chaque aube.</p>
 <p style="margin:0;font-size:12px;line-height:1.5;color:#7a7a7a">Si le bouton ne fonctionne pas, copiez ce lien dans votre navigateur :<br><a href="${h(link)}" style="color:#1a4fd6;word-break:break-all">${h(link)}</a></p>
</td></tr></table>
</td></tr></table></body></html>`;
  const text = `Votre accès est prêt 🙏

${full ? 'Bonjour ' + full + ',' : 'Bonjour,'}

Merci pour votre achat de 7 Amen avant l’Aube. Vos prières sont déjà débloquées et vous attendent.

Pour entrer, c’est très simple :
1. Ouvrez ce lien : ${link}
2. Si l’on vous le demande, indiquez l’e-mail utilisé lors de votre achat : ${email}
3. C’est tout. Aucun mot de passe à retenir.

Commencez aujourd’hui par l’introduction, puis priez la Première Veille. Chaque nouvelle veille s’ouvre à 3 h 30 du matin.

Besoin d’aide ? Répondez simplement à cet e-mail ou écrivez à ${SUPPORT}.

Que Dieu vous accompagne à chaque aube.`;
  return { subject, html, text };
}
// Diffusion du 19/12/2026 (approuvée par Lucas) : les vidéos de l'Introduction et de la Première Veille sont arrivées. Même modèle simple que accessEmail.
function videosEmail(email, name) {
  const p = firstName(name), full = String(name || '').trim().replace(/\s+/g, ' ').slice(0, 80), link = appLink('?e=' + encodeURIComponent(email));
  const subject = p ? `${p}, vos premières prières vous attendent 🙏` : 'Vos premières prières vous attendent 🙏';
  const B = 'font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#2b2b2b';
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${h(subject)}</title></head>
<body style="margin:0;padding:0;background:#f2f2f2">
<div style="display:none;max-height:0;overflow:hidden">Les vidéos de votre parcours sont arrivées dans votre application.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f2"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px;background:#ffffff;border-radius:10px"><tr><td style="padding:30px 34px 26px;${B}">
 <h1 style="margin:0 0 18px;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:1.3;color:#7a4a12">Vos premières prières vous attendent 🙏</h1>
 <p style="margin:0 0 14px">${full ? 'Bonjour ' + h(full) + ',' : 'Bonjour,'}</p>
 <p style="margin:0 0 14px">Bonne nouvelle : les vidéos de votre parcours sont arrivées dans votre application.</p>
 <p style="margin:0 0 14px">Vous pouvez dès maintenant regarder <b>l’Introduction</b>, puis prier <b>la Première Veille</b> (le Notre Père complet), accompagné pas à pas.</p>
 <p style="margin:0 0 22px">Les veilles suivantes s’ouvriront une à une, chaque matin à 3 h 30.</p>
 <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto 24px"><tr><td style="background:#7a4a12;border-radius:8px">
  <a href="${h(link)}" style="display:inline-block;padding:15px 30px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none">Ouvrir mes prières</a>
 </td></tr></table>
 <p style="margin:0 0 14px">Besoin d’aide ? Répondez simplement à cet e-mail ou écrivez à <a href="mailto:${h(SUPPORT)}" style="color:#7a4a12">${h(SUPPORT)}</a>.</p>
 <p style="margin:0 0 22px">Que Dieu vous accompagne à chaque aube.</p>
 <p style="margin:0;font-size:12px;line-height:1.5;color:#7a7a7a">Si le bouton ne fonctionne pas, copiez ce lien dans votre navigateur :<br><a href="${h(link)}" style="color:#1a4fd6;word-break:break-all">${h(link)}</a></p>
</td></tr></table>
</td></tr></table></body></html>`;
  const text = `${full ? 'Bonjour ' + full + ',' : 'Bonjour,'}

Bonne nouvelle : les vidéos de votre parcours sont arrivées dans votre application.

Vous pouvez dès maintenant regarder l’Introduction, puis prier la Première Veille (le Notre Père complet), accompagné pas à pas.

Les veilles suivantes s’ouvriront une à une, chaque matin à 3 h 30.

Ouvrir mes prières : ${link}

Besoin d’aide ? Répondez simplement à cet e-mail ou écrivez à ${SUPPORT}.

Que Dieu vous accompagne à chaque aube.`;
  return { subject, html, text };
}
async function brevoSend(to, name, msg, tag) {
  const c = cfg();
  const r = await fetch(BREVO_URL, { method: 'POST', headers: { 'api-key': c.key, 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ sender: { name: c.senderName, email: c.sender }, to: [{ email: to, ...(name ? { name: String(name).slice(0, 100) } : {}) }],
      replyTo: { email: SUPPORT, name: c.senderName }, subject: msg.subject, htmlContent: msg.html, textContent: msg.text, tags: [tag] }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error((j.message || j.code || ('Brevo ' + r.status)).toString().slice(0, 300));
  return j.messageId || null;
}
// E-mail « mot de passe oublié » : un bouton qui ouvre l'app sur « Nouveau mot de passe » (valable 1 heure)
function resetEmail(email, name, token) {
  const p = firstName(name), link = appLink('?reset=' + encodeURIComponent(token) + '&e=' + encodeURIComponent(email));
  const subject = 'Votre nouveau mot de passe 7 Amen avant l’Aube';
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${h(subject)}</title></head>
<body style="margin:0;padding:0;background:#f4efe4;font-family:Georgia,'Times New Roman',serif;color:#1c2540">
<div style="display:none;max-height:0;overflow:hidden">Touchez le bouton pour choisir un nouveau mot de passe.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4efe4"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;border:1px solid #e3d6b8">
<tr><td style="padding:28px 26px 4px;text-align:center"><div style="font-size:15px;letter-spacing:3px;color:#8a6a1e;font-family:Arial,sans-serif;font-weight:bold">✦ 7 AMEN AVANT L’AUBE ✦</div>
 <h1 style="margin:16px 0 0;font-size:28px;line-height:1.25;font-weight:normal">${p ? 'Bonjour ' + h(p) + ',' : 'Bonjour,'}</h1></td></tr>
<tr><td style="padding:10px 28px 0;font-size:20px;line-height:1.6;text-align:center">Vous avez demandé à changer votre mot de passe.<br>Touchez le bouton ci-dessous pour en choisir un nouveau.</td></tr>
<tr><td align="center" style="padding:26px 26px 4px"><a href="${h(link)}" style="display:inline-block;background:#b98f3c;background-image:linear-gradient(90deg,#d9b866,#b98f3c);color:#ffffff;text-decoration:none;font-family:Arial,sans-serif;font-size:20px;font-weight:bold;letter-spacing:1px;padding:19px 30px;border-radius:12px">CHOISIR MON MOT DE PASSE</a></td></tr>
<tr><td style="padding:16px 28px 0;text-align:center;font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#5b5b5b">Ce lien fonctionne pendant <b>1 heure</b>, une seule fois.<br>Conseil : notez votre nouveau mot de passe sur un papier.</td></tr>
<tr><td style="padding:18px 28px 0;text-align:center;font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#7a7a7a">Vous n'avez rien demandé ? Ignorez simplement cet e-mail : votre mot de passe actuel reste valable.</td></tr>
<tr><td style="padding:22px 26px 28px;font-size:19px;text-align:center;font-style:italic;color:#5b4a22">L'équipe 7 Amen avant l’Aube</td></tr></table>
<p style="max-width:560px;font-family:Arial,sans-serif;font-size:13px;line-height:1.5;color:#7a7a7a;margin:16px auto 0;text-align:center">Si le bouton ne fonctionne pas : <a href="${h(link)}" style="color:#8a6a1e;word-break:break-all">${h(link)}</a></p>
</td></tr></table></body></html>`;
  const text = `${p ? 'Bonjour ' + p + ',' : 'Bonjour,'}\n\nVous avez demandé à changer votre mot de passe. Ouvrez ce lien pour en choisir un nouveau (valable 1 heure, une seule fois) :\n${link}\n\nVous n'avez rien demandé ? Ignorez cet e-mail.\n\nL'équipe 7 Amen avant l’Aube`;
  return { subject, html, text };
}

// E-mail avulso (réponse à un client) : texte simple mis en page comme les autres e-mails
function customEmail(subject, text) {
  const para = String(text).trim().split(/\n\s*\n/).map(b => {
    const t = h(b).replace(/\n/g, '<br>').replace(/(https?:\/\/[^\s<]+)/g, u => `<a href="${u}" style="color:#8a6a1e;font-weight:bold">${u}</a>`);
    return `<p style="margin:0 0 16px">${t}</p>`; }).join('');
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${h(subject)}</title></head>
<body style="margin:0;padding:0;background:#f4efe4;font-family:Georgia,'Times New Roman',serif;color:#1c2540">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4efe4"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;border:1px solid #e3d6b8">
<tr><td style="padding:28px 26px 8px;text-align:center"><div style="font-size:15px;letter-spacing:3px;color:#8a6a1e;font-family:Arial,sans-serif;font-weight:bold">✦ 7 AMEN AVANT L’AUBE ✦</div></td></tr>
<tr><td style="padding:14px 28px 14px;font-size:19px;line-height:1.6">${para}</td></tr></table></td></tr></table></body></html>`;
  return { subject, html, text: String(text).trim() };
}
module.exports = { customEmail, appLink, cfg, accessEmail, videosEmail, resetEmail, brevoSend, APP_URL, firstName };
