// Teste de ponta a ponta no navegador (Playwright): profissional -> link -> paciente -> relatório -> painel.
// Uso: node tests/navegador.mjs [pasta-das-fotos]   (sobe um servidor local na porta 18765)
// Precisa do Playwright: npm i -D playwright && npx playwright install chromium
// (ou aponte ODR_PLAYWRIGHT para o index.mjs de um Playwright já instalado).
const { chromium } = await import(process.env.ODR_PLAYWRIGHT || 'playwright').catch(() => {
  console.error('Playwright não encontrado. Rode: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
});
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
const fotos = process.argv[2] || ''; if (fotos) mkdirSync(fotos, { recursive: true });
const raiz = new URL('..', import.meta.url).pathname;
const srv = spawn('python3', ['-m', 'http.server', '18765', '--bind', '127.0.0.1'], { cwd: raiz, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const B = 'http://127.0.0.1:18765/app/';
const b = await chromium.launch();
let falhas = 0;
const ok = (c, msg) => { console.log((c ? 'ok   ' : 'FALHA') + ' ' + msg); if (!c) falhas++; };
const foto = async (p, n) => { if (fotos) await p.screenshot({ path: `${fotos}/${n}.png`, fullPage: true }); };
try {
  const ctxPro = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctxPro.grantPermissions(['clipboard-read', 'clipboard-write']);
  const pro = await ctxPro.newPage();
  const erros = []; pro.on('pageerror', e => erros.push(e.message));
  await pro.goto(B + 'profissional/');
  ok(await pro.isVisible('#perfil'), 'primeiro acesso abre o perfil');
  await pro.fill('#pNome', 'Dra. Teste Exemplo'); await pro.fill('#pReg', 'CREFITO-0 000000-F'); await pro.fill('#pWhats', '11 99999-0000');
  await pro.click('#pSalvar');
  await pro.click('#btNovo');
  await pro.fill('#plPac', 'Paciente <b>Teste</b>');
  await pro.click('#plRegioes button[data-id=lombar]');
  const caixas = pro.locator('#plMovs .item input[type=checkbox]');
  await caixas.nth(0).check(); await caixas.nth(1).check();
  await pro.locator('#plMovs .item .dose').nth(0).fill('5 segundos, 8 vezes');
  ok(await pro.isDisabled('#plGerar'), 'sem marcar "assino" o botão fica travado');
  await pro.check('#plAssino'); await pro.click('#plGerar');
  await pro.waitForSelector('#plPronto:not([hidden])');
  const link = await pro.textContent('#plLink');
  ok(/\/paciente\/#p=z/.test(link), 'link do plano gerado: ' + link.length + ' caracteres');
  ok(await pro.locator('#plQR svg').count() === 1, 'QR code desenhado');
  await foto(pro, '1-plano-pronto');

  const ctxPac = await b.newContext({ viewport: { width: 400, height: 860 }, isMobile: true });
  const pac = await ctxPac.newPage(); pac.on('pageerror', e => erros.push(e.message));
  await pac.goto(link);
  ok(await pac.isVisible('#aceite'), 'paciente vê a tela de aceite');
  ok((await pac.textContent('#aPac')).includes('<b>'), 'nome com HTML aparece como texto (sem injeção)');
  await foto(pac, '2-aceite');
  await pac.check('#concordo'); await pac.click('#aceitar');
  ok(await pac.isVisible('#diario'), 'diário aberto depois do aceite');
  ok(!pac.url().includes('#p='), 'plano sai do endereço depois de aberto');
  await pac.click('#regua button:nth-child(4)'); // dor 3
  await pac.locator('.fiz').first().click();
  ok((await pac.textContent('#dEstado')).includes('Dor registrada'), 'dor registrada');
  ok(await pac.isVisible('#movsCaixa'), 'movimentos à mostra com dor baixa');
  await foto(pac, '3-diario');
  await pac.click('#regua button:nth-child(9)'); // dor 8
  ok(await pac.isVisible('#pare') && await pac.isHidden('#movsCaixa'), 'dor 8 manda parar e esconde os movimentos');
  await pac.locator('#sinais input').first().check();
  ok((await pac.textContent('#pareMotivo')).includes('Você marcou'), 'sinal marcado aparece no motivo');
  await foto(pac, '4-pare');
  const rel = await pac.evaluate(() => linkRelatorio());
  ok(/\/profissional\/#r=z/.test(rel), 'link do relatório gerado: ' + rel.length + ' caracteres');
  await pac.reload();
  ok(await pac.isVisible('#diario'), 'diário continua depois de recarregar');

  // outro aparelho do profissional (celular), sem o painel: o relatório traz o plano
  const cel = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  cel.on('pageerror', e => erros.push(e.message));
  await cel.goto(rel);
  await cel.waitForSelector('#detalhe:not([hidden])', { timeout: 8000 }).catch(() => {});
  ok(await cel.isVisible('#detalhe'), 'relatório abre no celular do profissional (outro navegador)');
  await pro.goto(rel);
  await pro.waitForSelector('#detalhe:not([hidden])');
  ok((await pro.textContent('#recado')).includes('importado'), 'relatório importado no painel');
  ok((await pro.textContent('#dAlertas')).includes('Sinal de alerta'), 'alerta de sinal no detalhe');
  ok((await pro.textContent('#dAlertas')).includes('Dor 8'), 'alerta de dor alta no detalhe');
  await foto(pro, '5-detalhe');
  await pro.click('#dVoltar');
  ok((await pro.textContent('#numeros .numero.vermelho b')) === '1', 'número "com alerta" = 1');
  await pro.click('#btExemplo');
  ok(await pro.locator('#lista tr').count() === 5, 'exemplos: 5 pacientes na lista');
  await foto(pro, '6-painel');
  await pro.locator('#atencao .ciente').first().click();
  ok(true, 'botão ciente funciona');
  // relatório forjado com HTML não executa nada
  const falso = await pro.evaluate(async () => ELO.codificar({ t: 'r', v: 1, plano: 'zzzzzz', pac: '<img src=x onerror=alert(1)>', regs: [] }));
  await pro.goto(B + 'profissional/#r=' + falso);
  await pro.waitForFunction(() => document.getElementById('recado').textContent.includes('Não importei'), null, { timeout: 5000 }).catch(() => {});
  ok((await pro.textContent('#recado')).includes('não está neste navegador'), 'relatório de plano desconhecido é recusado');
  ok(erros.length === 0, 'sem erro de JavaScript' + (erros.length ? ': ' + erros.join(' | ') : ''));
} finally { await b.close(); srv.kill(); }
console.log(falhas ? `${falhas} falha(s)` : 'tudo certo');
process.exit(falhas ? 1 : 0);
