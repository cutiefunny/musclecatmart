import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import { defineConfig } from 'vite';
import { SITE_URL } from './src/lib/data/stores.js';

const deploymentBase = new URL(SITE_URL).pathname.replace(/\/$/, '');

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter({
        pages: 'build',
        assets: 'build',
        fallback: '404.html',
        precompress: false,
        strict: true
      }),
      paths: {
        base: process.env.NODE_ENV === 'production' ? deploymentBase : ''
      }
    })
  ]
});