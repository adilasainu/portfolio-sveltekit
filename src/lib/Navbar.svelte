<script lang="ts">
  import { page } from '$app/stores';
</script>

<nav class="fixed top-0 left-0 w-full flex justify-between items-center px-6 md:px-16 py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 shadow-lg z-50 rounded-b-xl">
  <div class="hidden md:flex space-x-12 font-semibold text-white text-lg">
    <a href="/" class="{ $page.url.pathname === '/' ? 'text-yellow-300 font-bold' : '' }">Home</a>
    <a href="/about" class="{ $page.url.pathname === '/about' ? 'text-yellow-300 font-bold' : '' }">About</a>
    <a href="/projects" class="{ $page.url.pathname === '/projects' ? 'text-yellow-300 font-bold' : '' }">Projects</a>
     <a href="/contact" class="{ $page.url.pathname === '/contact' ? 'text-yellow-300 font-bold' : '' }">Contact</a>
  </div>
</nav>
