import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-auto';

const config = {
  kit: {
    adapter: adapter(),
    alias: {
      $components: 'src/components',
      $lib: 'src/lib',
    },
    // ✅ This ensures Svelte looks in src/routes
    files: {
      routes: 'src/routes',
    },
  },
  preprocess: vitePreprocess(),
};

export default config;
