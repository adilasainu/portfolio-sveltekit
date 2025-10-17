<script lang="ts">
  import "../app.css";
  import { page } from '$app/stores';
</script>

<nav class="fixed top-0 left-0 w-full flex justify-center md:justify-start px-6 md:px-16 py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 shadow-lg z-50 rounded-b-xl">
  <div class="flex space-x-4 md:space-x-6 font-semibold text-white text-lg">
    <a href="/"
       class="px-4 py-2 rounded-lg transition-colors duration-300
              { $page.url.pathname === '/' ? 'bg-yellow-300 text-black font-bold' : 'hover:bg-yellow-400 hover:text-black' }">
      Home
    </a>

    <a href="/about"
       class="px-4 py-2 rounded-lg transition-colors duration-300
              { $page.url.pathname === '/about' ? 'bg-yellow-300 text-black font-bold' : 'hover:bg-yellow-400 hover:text-black' }">
      About
    </a>

    <a href="/calculator"
       class="px-4 py-2 rounded-lg transition-colors duration-300
              { $page.url.pathname === '/calculator' ? 'bg-yellow-300 text-black font-bold' : 'hover:bg-yellow-400 hover:text-black' }">
      Calculator
    </a>

    <a href="/projects"
       class="px-4 py-2 rounded-lg transition-colors duration-300
              { $page.url.pathname === '/projects' ? 'bg-yellow-300 text-black font-bold' : 'hover:bg-yellow-400 hover:text-black' }">
      Projects
    </a>

    <a href="/contact"
       class="px-4 py-2 rounded-lg transition-colors duration-300
              { $page.url.pathname === '/contact' ? 'bg-yellow-300 text-black font-bold' : 'hover:bg-yellow-400 hover:text-black' }">
      Contact
    </a>
  </div>
</nav>

<main class="mt-20 px-6 md:px-16">
  <slot />
</main>
