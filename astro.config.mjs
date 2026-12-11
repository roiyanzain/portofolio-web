import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// ganti `site` setelah domain final dipilih — dipakai untuk canonical + OG url
export default defineConfig({
  site: 'https://roiyan.design',
  integrations: [mdx()],
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
});
