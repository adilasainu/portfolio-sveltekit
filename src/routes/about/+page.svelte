<script lang="ts">
  const skills = [
    { name: "Python / Django", level: 90 },
    { name: "React.js", level: 85 },
    { name: "Svelte.js", level: 75 },
    { name: "HTML / CSS / JS", level: 95 },
    { name: "SQL / MySQL", level: 80 },
  ];

  const education = [
    { degree: "B.Sc Computer Science", year: "2020", institute: "Example University" },
    { degree: "Diploma in Web Development", year: "2018", institute: "Tech Institute" },
  ];

  const experience = [
    { role: "Full Stack Developer", company: "Voleergo Solutions", period: "2025 - Present" },
    { role: "Intern", company: "Tech Startup", period: "2024 - 2025" },
  ];
</script>

<section class="max-w-6xl mx-auto py-20 px-6 md:px-12">
  <div class="flex flex-col md:flex-row items-center md:items-start gap-12">
 

    <!-- Info -->
    <div class="flex-1 space-y-6">
      <h1 class="text-4xl md:text-5xl font-bold text-gray-900">About Me</h1>
      <p class="text-gray-700 text-lg md:text-xl leading-relaxed">
        I’m <strong>Adila Sainuddeen</strong>, a passionate Full Stack Developer specializing in Python Django, React.js, and Svelte.
        I love building scalable, modern web applications with clean, efficient UIs.
      </p>

      <!-- Education -->
      <div>
        <h2 class="text-2xl font-semibold text-gray-800 mb-2">Education</h2>
        <ul class="space-y-2">
          {#each education as edu}
            <li class="bg-gray-100 p-4 rounded shadow-sm hover:shadow-md transition">
              <p class="font-semibold">{edu.degree}</p>
              <p class="text-gray-600 text-sm">{edu.institute} — {edu.year}</p>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Experience -->
      <div>
        <h2 class="text-2xl font-semibold text-gray-800 mb-2">Experience</h2>
        <ul class="space-y-2">
          {#each experience as exp}
            <li class="bg-gray-100 p-4 rounded shadow-sm hover:shadow-md transition">
              <p class="font-semibold">{exp.role}</p>
              <p class="text-gray-600 text-sm">{exp.company} — {exp.period}</p>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Skills -->
      <div>
        <h2 class="text-2xl font-semibold text-gray-800 mb-4">Skills</h2>
        <div class="space-y-4">
          {#each skills as skill}
            <div>
              <div class="flex justify-between mb-1">
                <span class="text-gray-700 font-medium">{skill.name}</span>
                <span class="text-gray-600">{skill.level}%</span>
              </div>
              <div class="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                <div class="h-4 bg-purple-600 rounded-full transition-all duration-500" style="width: {skill.level}%"></div>
              </div>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</section>
