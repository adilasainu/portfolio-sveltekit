/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,js,svelte,ts}' // ✅ Scan all SvelteKit files
  ],
  theme: {
    extend: {}, // ✅ Customize theme here if needed
  },
  plugins: [], // ✅ Add plugins like typography/forms if needed
}