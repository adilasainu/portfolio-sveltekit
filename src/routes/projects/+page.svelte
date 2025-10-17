<script lang="ts">
  const projects = [
    {
      title: "HRMS – Employee Management System",
      description: `A Human Resource Management System built with Python Django and SQLite. It provides a complete overview of employees, projects, and clients. Tracks working hours, assigned projects, cost per hour, and generates detailed reports.`,
      image: "/img/port1.png",
      github: "https://github.com/adilasainu/HRMS.git"
    },
    {
      title: "MediStore – Online Medicine Store",
      description: `A full-stack web application built with Python Django and SQLite. Customers can search medicines, place orders, view history, and provide feedback. Includes secure authentication and intuitive UI.`,
      image: "/img/port2.png",
      github: "https://github.com/adilasainu/medistore.git"
    }
  ];
</script>

<section class="px-6 py-12 sm:px-10 md:px-20 lg:px-32 max-w-7xl mx-auto">
  <!-- Title -->
  <div class="text-center mb-12">
    <h2 class="text-3xl sm:text-4xl font-bold">
      My <span class="text-purple-600">Portfolio</span>
    </h2>
    <p class="text-gray-600 mt-2 text-base sm:text-lg">
      Here are some of my projects showcasing my work in web development.
    </p>
  </div>

  <!-- Projects Grid -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {#each projects as project}
      <div class="relative group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <!-- Fixed small image size -->
        <img
          src={project.image}
          alt={project.title}
          class="w-full h-36 max-h-36 object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <!-- Overlay on hover -->
        <div class="absolute inset-0 bg-black bg-opacity-70 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
          <div>
            <h3 class="text-lg font-bold mb-1">{project.title}</h3>
            <p class="text-sm mb-2 overflow-y-auto max-h-28">{project.description}</p>
          </div>
          <a
            href={project.github}
            target="_blank"
            class="inline-flex items-center justify-center bg-white text-black px-3 py-1.5 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            <svg class="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.725-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.753-1.333-1.753-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.492.997.107-.775.418-1.305.76-1.605-2.665-.305-5.466-1.332-5.466-5.933 0-1.31.465-2.38 1.235-3.22-.125-.303-.535-1.523.115-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 0 1 3-.405c1.02.005 2.045.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.655 1.653.245 2.873.12 3.176.77.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.922.43.37.81 1.096.81 2.21 0 1.596-.015 2.88-.015 3.27 0 .32.21.695.825.577C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"
              />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    {/each}
  </div>
</section>
