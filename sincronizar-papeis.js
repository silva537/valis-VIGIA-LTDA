#!/usr/bin/env node
/**
 * VALIS — grava o cargo de cada usuário no Firebase Auth (custom claim "role").
 * Rode no SEU computador (ou Cloud Shell). Nunca coloque a chave de serviço no app, no zip ou no GitHub.
 *
 *   npm i firebase-admin
 *   node sincronizar-papeis.js --simular   (só mostra o que faria)
 *   node sincronizar-papeis.js             (aplica)
 *
 * Chave: baixe em Console Firebase > Configurações do projeto > Contas de serviço
 * e salve como ./service-account.json (ou aponte GOOGLE_APPLICATION_CREDENTIALS).
 */
const admin = require('firebase-admin');
const fs = require('fs');

const SIMULAR = process.argv.includes('--simular');
const chave = process.env.GOOGLE_APPLICATION_CREDENTIALS || './service-account.json';
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(fs.readFileSync(chave, 'utf8'))) });

function emailValis(user) { // mesma regra do app (index.html)
  const u = String(user || 'anon').toLowerCase().replace(/[^a-z0-9._-]/g, '') || 'anon';
  return u + '@valis-vigia.app';
}
function papelDe(f) {
  f = String(f || '').toLowerCase().trim();
  if (f === 'supervisao') f = 'supervisor';
  return ['vigilante', 'equipe', 'supervisor', 'admin', 'dev'].includes(f) ? f : 'vigilante';
}

(async () => {
  const conf = JSON.parse(fs.readFileSync('./papeis-confiaveis.json', 'utf8'));
  const admins = new Set((conf.admins || []).map((x) => String(x).toLowerCase()));
  const devs = new Set((conf.devs || []).map((x) => String(x).toLowerCase()));

  const snap = await admin.firestore().collection('valis').doc('db_v42').get();
  const users = ((snap.data() || {}).data || {}).users || [];
  let ok = 0, semConta = 0, rebaixados = 0, alterados = 0;

  for (const u of users) {
    if (!u || !u.user) continue;
    const login = String(u.user).toLowerCase();
    let papel = (u.ativo === false) ? '' : papelDe(u.funcao);
    if (papel === 'admin' && !admins.has(login)) { console.warn('! ' + login + ' consta como admin no banco mas NÃO está em papeis-confiaveis.json → supervisor'); papel = 'supervisor'; rebaixados++; }
    if (papel === 'dev' && !devs.has(login)) { console.warn('! ' + login + ' consta como dev no banco mas NÃO está em papeis-confiaveis.json → supervisor'); papel = 'supervisor'; rebaixados++; }

    let conta;
    try { conta = await admin.auth().getUserByEmail(emailValis(login)); }
    catch (e) { semConta++; console.log('- ' + login + ': ainda sem conta no Auth (entra no app uma vez e rode de novo)'); continue; }

    const atual = (conta.customClaims || {}).role || '';
    if (atual === papel) { ok++; continue; }
    console.log((SIMULAR ? '[simulação] ' : '') + login + ': ' + (atual || '(nenhum)') + ' → ' + (papel || '(removido)'));
    if (!SIMULAR) await admin.auth().setCustomUserClaims(conta.uid, papel ? { role: papel } : null);
    alterados++;
  }
  console.log('\nJá corretos: ' + ok + ' · alterados: ' + alterados + ' · sem conta: ' + semConta + ' · rebaixados por segurança: ' + rebaixados);
  console.log(SIMULAR ? 'Nada foi gravado (modo simulação).' : 'Pronto. Peça para todos sairem e entrarem de novo no app.');
})().catch((e) => { console.error(e); process.exit(1); });
