import { defineConfig } from 'eslint/config'
import globals from 'globals'

import config from './index.js'

export default defineConfig([
  config,
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
])
