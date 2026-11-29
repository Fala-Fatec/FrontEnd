import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const paginasPrincipais = [
  'index.html',
  'login.html',
  'boas-vindas.html',
  'meu-perfil.html',
  'minha-conta.html'
];

test('Todas as paginas HTML principais existem e nao estao vazias', () => {
  for (const arquivo of paginasPrincipais) {
    const caminho = path.resolve(arquivo);
    assert.equal(fs.existsSync(caminho), true, `Arquivo ausente: ${arquivo}`);
    const conteudo = fs.readFileSync(caminho, 'utf-8').trim();
    assert.ok(conteudo.length > 0, `Arquivo vazio: ${arquivo}`);
  }
});

test('Pastas de estilos, scripts e imagens existem', () => {
  assert.equal(fs.existsSync(path.resolve('Css')), true);
  assert.equal(fs.existsSync(path.resolve('js')), true);
  assert.equal(fs.existsSync(path.resolve('img')), true);
});