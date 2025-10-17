<script lang="ts">
  import { onMount } from 'svelte';
  const roles = ["Full Stack Developer", "Python Django Developer", "React & Svelte Developer"];
  let currentRole = roles[0];
  let index = 0;

  onMount(() => {
    const interval = setInterval(() => {
      index = (index + 1) % roles.length;
      currentRole = roles[index];
    }, 2000);
    return () => clearInterval(interval);
  });
</script>

<section class="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white p-8 md:p-16 relative">
<div class="flex justify-center md:justify-end md:mr-10 mt-10 md:mt-0">
  <img 
    src="/img/hero1.jpeg" 
    alt="Profile" 
    class="w-10 h-10 md:w-10 md:h-10 rounded-full object-cover shadow-lg"
  />
</div>

  <div class="mt-8 md:mt-0 md:ml-12 text-center md:text-left max-w-md space-y-4">
    <h1 class="text-4xl md:text-6xl font-extrabold leading-tight">
      Hi, I'm <span class="text-yellow-300">ADILA SAINUDDEEN</span>
    </h1>
    <p class="text-yellow-200 text-2xl md:text-3xl font-semibold animate-pulse">{currentRole}</p>
    <p class="text-gray-200 text-base md:text-lg leading-relaxed">
      I build modern, scalable web applications using Django, React, and Svelte. Passionate about learning, coding, and creating impactful projects.
    </p>
    <a href="/assets/ADILA_CV.pdf" download class="inline-block bg-purple-700 text-white px-6 py-3 rounded-full shadow-lg hover:bg-yellow-300 hover:text-gray-900 transition duration-300">
      Download CV
    </a>
  </div>
</section>
