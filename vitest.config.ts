import { defineConfig } from 'vitest/config';
// testTimeout : les tests qui parcourent toutes les combinaisons d'un outil dépassent 5 s quand la machine est chargée (file d'agents).
export default defineConfig({ test: { include: ['src/**/*.test.ts', 'tests/**/*.test.ts'], testTimeout: 120000 } });
