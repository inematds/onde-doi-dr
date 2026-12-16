// Testes do núcleo (app/comum/elo.js). Rodar: node --test tests/teste.js
const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../app/comum/elo.js');
const C = require('../app/comum/catalogo.js');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

const hoje = '2026-12-16';
const plano = (extra = {}) => E.criarPlano(Object.assign({
  pro: { nome: 'Dra. Exemplo', reg: 'CREFITO-0 0000', whats: '11 99999-0000' }, pac: 'Paciente A',
  movs: [{ id: 'ponte', dose: '10 vezes' }, { id: 'gato' }], inicio: '2026-12-10', dias: 28 }, extra), C);
const diario = (p, dores, extra = {}) => dores.reduce((l, dor, i) =>
  E.registrar(l, Object.assign({ d: E.somaDias(p.inicio, i), dor, f: p.movs.map(m => m.id), s: [] }, extra[i] || {}), p), []);

test('plano vai e volta pelo link sem perder nada', async () => {
  const p = plano();
  const codigo = await E.codificar(p);
  assert.match(codigo, /^z[A-Za-z0-9_-]+$/);
  assert.deepEqual(E.validarPlano(await E.decodificar(codigo), C), p);
  assert.equal(E.extrairCodigo('Olá! Seu plano: https://x/app/paciente/#p=' + codigo + ' até logo', 'p'), codigo);
});

test('plano limpa o que vem de fora', () => {
  const p = E.validarPlano({ t: 'p', v: 1, id: 'abcd12', inicio: '2026-12-01', pac: 'A'.repeat(200),
    movs: [{ id: 'ponte', vezes: 99 }, { id: 'nao-existe' }], lim: { dor: 50, subida: -3, sem: 'x' } }, C);
  assert.equal(p.pac.length, 60);
  assert.deepEqual(p.movs.map(m => m.id), ['ponte']);
  assert.equal(p.movs[0].vezes, 4);
  assert.deepEqual(p.lim, { dor: 10, subida: 1, sem: 3 });
  assert.throws(() => E.validarPlano({ t: 'p', v: 1, id: 'abcd12', inicio: '2026-12-01', movs: [{ id: 'x' }] }, C), /movimentos/);
  assert.throws(() => E.validarPlano({ t: 'p', v: 1, id: 'abcd12', inicio: '2026-02-30', movs: [{ id: 'ponte' }] }, C), /início/);
  assert.throws(() => E.validarPlano({ t: 'r' }, C), /não é um plano/);
});

test('código estranho ou grande demais é recusado', async () => {
  await assert.rejects(E.decodificar('x123'), /formato/);
  await assert.rejects(E.decodificar('z' + 'A'.repeat(E.LIMITE_LINK)), /grande/);
  assert.equal(E.extrairCodigo('nada aqui', 'r'), '');
});

test('sinais perguntados: gerais e das regiões do plano, sem repetir', () => {
  const p = plano({ movs: [{ id: 'ponte' }, { id: 'joelho-ao-peito' }, { id: 'pendulo' }] });
  const s = E.sinaisDoPlano(p, C);
  C.alertaGeral.forEach(a => assert.ok(s.includes(a)));
  assert.ok(s.includes('Dormência na região genital ou do ânus'));
  assert.ok(s.includes('Ombro deformado, muito inchado, quente ou frio'));
  assert.equal(new Set(s).size, s.length);
});

test('registro do dia troca o anterior e só aceita movimentos do plano', () => {
  const p = plano();
  let r = E.registrar([], { d: hoje, dor: 4, f: ['ponte', 'invasor'] }, p);
  r = E.registrar(r, { d: hoje, dor: 15, f: ['ponte'] }, p);
  assert.equal(r.length, 1);
  assert.equal(r[0].dor, 10);
  assert.deepEqual(r[0].f, ['ponte']);
  assert.throws(() => E.registrar([], { d: 'ontem' }, p), /data/);
});

test('alertas: dor no limite, subida e sinal', () => {
  const p = plano();
  const r = diario(p, [3, 3, 4, 5, 6, 7], { 5: { s: ['Febre ou mal-estar junto com a dor'] } });
  const a = E.avaliar(p, r, '2026-12-15');
  const tipos = a.alertas.map(x => x.tipo);
  assert.ok(tipos.includes('dor') && tipos.includes('subida') && tipos.includes('sinal'));
  assert.equal(a.ultimaDor, 7); assert.equal(a.base, 3); assert.equal(a.dia, 6);
});

test('dor melhorando não dá alerta', () => {
  const p = plano();
  const a = E.avaliar(p, diario(p, [6, 5, 4, 3, 2]), '2026-12-14', { recebido: '2026-12-14T10:00:00Z' });
  assert.deepEqual(a.alertas, []);
  assert.equal(a.adesao, 100);
});

test('"ciente" apaga os alertas já vistos; dia novo acende de novo', () => {
  const p = plano();
  const r = diario(p, [3, 8]);
  assert.ok(E.avaliar(p, r, '2026-12-11', { ciente: '2026-12-11' }).alertas.every(x => x.tipo !== 'dor'));
  const r2 = E.registrar(r, { d: '2026-12-12', dor: 9, f: [] }, p);
  assert.ok(E.avaliar(p, r2, '2026-12-12', { ciente: '2026-12-11' }).alertas.some(x => x.tipo === 'dor'));
});

test('sem relatório no prazo e adesão baixa viram "atenção"', () => {
  const p = plano();
  const r = diario(p, [4, 4, 4], { 0: { f: [] }, 1: { f: [] }, 2: { f: ['gato'] } });
  const a = E.avaliar(p, r, hoje, { recebido: '2026-12-12T12:00:00' });
  assert.ok(a.alertas.some(x => x.tipo === 'sem' && x.nivel === 'amarelo'));
  assert.ok(a.alertas.some(x => x.tipo === 'adesao' && x.nivel === 'amarelo'));
  const nunca = E.avaliar(p, [], hoje, { recebido: null });
  assert.match(nunca.alertas.find(x => x.tipo === 'sem').texto, /Nenhum relatório/);
});

test('adesão não conta hoje antes do registro', () => {
  const p = plano({ inicio: '2026-12-15' });
  const r = diario(p, [4]);
  assert.equal(E.avaliar(p, r, '2026-12-16').adesao, 100);
});

test('relatório vai e volta e se junta ao que o profissional já tinha', async () => {
  const p = plano();
  const r1 = diario(p, [5, 4]);
  const rel = E.validarRelatorio(await E.decodificar(await E.codificar(E.montarRelatorio(p, r1))));
  assert.equal(rel.plano, p.id);
  const r2 = E.registrar(r1, { d: E.somaDias(p.inicio, 1), dor: 6, f: [] }, p);
  const junto = E.juntarRegistros(rel.regs, E.montarRelatorio(p, r2).regs);
  assert.equal(junto.length, 2);
  assert.equal(junto[1].dor, 6);
  assert.throws(() => E.validarRelatorio({ t: 'r', v: 1, plano: '<script>' }), /sem plano/);
});

test('relatório leva o plano, para abrir em outro aparelho do profissional', async () => {
  const p = plano();
  const rel = E.validarRelatorio(await E.decodificar(await E.codificar(E.montarRelatorio(p, diario(p, [4])))), C);
  assert.deepEqual(rel.p, p);
  const forjado = E.validarRelatorio({ t: 'r', v: 1, plano: 'abcd12', p: Object.assign({}, p, { id: 'outro99' }), regs: [] }, C);
  assert.equal(forjado.p, null);
});

test('painel soma os números', () => {
  const p1 = plano(), p2 = plano({ pac: 'B' }), p3 = plano({ pac: 'C', inicio: '2026-01-01', dias: 10 });
  const res = E.resumoPainel([
    { plano: p1, registros: diario(p1, [3, 8]), recebido: '2026-12-16T08:00:00' },
    { plano: p2, registros: diario(p2, [4, 4, 3]), recebido: '2026-12-16T08:00:00' },
    { plano: p3, registros: [], recebido: null }
  ], hoje);
  assert.equal(res.ativos, 2);
  assert.equal(res.comAlerta, 1);
  assert.equal(res.dorMedia, 5.5);
});

test('texto que vem de fora sai escapado', () => {
  assert.equal(E.esc('<img src=x onerror="a">'), '&lt;img src=x onerror=&quot;a&quot;&gt;');
});

test('WhatsApp põe o 55 do Brasil quando falta', () => {
  assert.match(E.linkWhats('(11) 99999-0000', 'oi'), /^https:\/\/wa\.me\/5511999990000\?text=oi$/);
  assert.match(E.linkWhats('351912345678', 'oi'), /wa\.me\/351912345678/);
});

test('lembrete de calendário diário até o fim do plano', () => {
  const ics = E.lembreteICS(plano(), '07:30');
  assert.match(ics, /DTSTART:20261210T073000/);
  assert.match(ics, /RRULE:FREQ=DAILY;UNTIL=20270106T235959/);
});

test('gráfico da dor desenha um ponto por dia com dor', () => {
  const p = plano();
  const svg = E.graficoDor(E.avaliar(p, diario(p, [3, 8]), '2026-12-11').serie, p);
  assert.equal((svg.match(/<circle/g) || []).length, 2);
  assert.equal((svg.match(/g-alto/g) || []).length, 1);
});

test('linha de comando: plano e relatório', () => {
  const cli = path.join(__dirname, '..', 'kit', 'dr.js');
  const saida = execFileSync('node', [cli, 'plano', '--pac', 'Teste', '--mov', 'ponte,gato', '--pro', 'Dra. X', '--inicio', '2026-12-10'], { encoding: 'utf8' });
  const link = saida.trim().split('\n').pop();
  assert.match(link, /paciente\/#p=z/);
  const lido = execFileSync('node', [cli, 'ler', link], { encoding: 'utf8' });
  assert.match(lido, /Ponte/);
});
