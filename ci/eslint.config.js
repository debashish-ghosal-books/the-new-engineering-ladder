// From The New Engineering Ladder, Appendix A.6.
// eslint.config.js (excerpt; set "type": "module" in package.json)
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig({
  files: ['packages/**/*.ts'],
  extends: [tseslint.configs.base],
  linterOptions: { noInlineConfig: true },
  rules: {
    'no-restricted-globals': ['error', {
      name: 'fetch',
      message: 'Use @platform/http-client instead of global fetch.',
    }],
    'no-restricted-properties': ['error',
      { object: 'globalThis', property: 'fetch' },
      { object: 'window', property: 'fetch' },
    ],
  },
});
