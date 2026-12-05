// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://evanuf9.github.io',
  base: '/cerezo-market',
  integrations: [react()]
});
