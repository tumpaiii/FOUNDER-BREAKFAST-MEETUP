import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": new URL("./src", import.meta.url).pathname },
  },
  build: {
    rollupOptions: {
      input: {
        about: new URL('./about.html', import.meta.url).pathname,
        agenda: new URL('./agenda.html', import.meta.url).pathname,
        breakfasts: new URL('./breakfasts.html', import.meta.url).pathname,
        contact: new URL('./contact.html', import.meta.url).pathname,
        faq: new URL('./faq.html', import.meta.url).pathname,
        hosts: new URL('./hosts.html', import.meta.url).pathname,
        home: new URL('./index.html', import.meta.url).pathname,
        reserve: new URL('./reserve.html', import.meta.url).pathname,
        speakers: new URL('./speakers.html', import.meta.url).pathname,
        stories: new URL('./stories.html', import.meta.url).pathname,
        tickets: new URL('./tickets.html', import.meta.url).pathname,
        venue: new URL('./venue.html', import.meta.url).pathname
      },
    },
  },
});
