/**
 * Configuração dos testes que rodam sem navegador: cálculos e regras de acesso do banco.
 * Reaproveita a do Vite, para o teste enxergar os mesmos atalhos de importação que o app.
 */

import { mergeConfig } from 'vite';
import { defineConfig } from 'vitest/config';
import base from './vite.config.ts';

export default mergeConfig(
  base({ mode: 'test', command: 'serve' }),
  defineConfig({ test: { include: ['tests/{unit,database}/**/*.test.ts'] } }),
);
