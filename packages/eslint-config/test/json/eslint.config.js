import { fileURLToPath } from 'node:url';

import { defineConfig } from '../../dist/index.js';

export default [
  ...(await defineConfig()),
  {
    settings: {
      'json-schema-validator-2': {
        cache: {
          directory: fileURLToPath(new URL('.cache/json-schema-validator-2/', import.meta.url)),
          ttl: false,
        },
      },
    },
  },
];
