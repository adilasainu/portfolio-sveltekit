<script lang="ts">
  type ContactItem = {
    icon: string;
    label: string;
    value: string;
  };

  type SocialLink = {
    icon: string;
    url: string;
    label: string;
  };

  const contactInfo: ContactItem[] = [
    { icon: "fas fa-map-marker-alt", label: "Location", value: "Kozhikode, Kerala" },
    { icon: "fas fa-envelope", label: "Email", value: "mohsinkhan842@gmail.com" },
    { icon: "fas fa-phone-alt", label: "Mobile", value: "7860388826" },
    { icon: "fas fa-globe-asia", label: "Languages", value: "English" }
  ];

  const socialLinks: SocialLink[] = [
    { icon: "fab fa-github", url: "https://github.com/yourusername", label: "GitHub" },
    { icon: "fab fa-linkedin", url: "https://linkedin.com/in/yourprofile", label: "LinkedIn" },
    { icon: "fas fa-envelope", url: "mailto:mohsinkhan842@gmail.com", label: "Email" }
  ];
</script>

<svelte:head>
  <title>Contact | Mohsin Khan</title>
  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
  />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-rose-900 text-white flex items-center justify-center px-6 py-16">
  <section class="max-w-6xl w-full bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-2xl p-10 space-y-12">
    <!-- Title -->
    <div class="text-center">
      <h2 class="text-4xl md:text-5xl font-bold tracking-tight">
        Get in <span class="text-pink-500">Touch</span>
      </h2>
      <p class="text-gray-300 mt-2 text-lg">Let's connect and build something great together 🚀</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
      <!-- Contact Info -->
      <div class="space-y-6">
        <h4 class="text-2xl font-semibold text-pink-400">Contact Me</h4>
        <p class="text-gray-300 leading-relaxed">
          I’m open to new opportunities and collaborations. If you’re looking for someone experienced in
          <span class="text-pink-400 font-medium">Python, Django, React.js, Svelte,</span> or front-end
          technologies, feel free to reach out — I’d love to chat!
        </p>

        <div class="space-y-4">
          {#each contactInfo as item}
            <div class="flex items-center space-x-3">
              <i class="{item.icon} text-pink-500 w-6 text-center"></i>
              <span class="font-medium">{item.label}:</span>
              <span class="text-gray-400">{item.value}</span>
            </div>
          {/each}
        </div>

        <!-- Social Icons -->
        <div class="flex space-x-5 mt-8 text-2xl">
          {#each socialLinks as link}
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              title={link.label}
              class="text-pink-500 hover:text-pink-400 transition transform hover:scale-110"
            >
              <i class="{link.icon}"></i>
            </a>
          {/each}
        </div>
      </div>

      <!-- Contact Form -->
      <form
        action="https://formspree.io/f/manpyvkn"
        method="POST"
        class="space-y-6 bg-white text-gray-900 p-8 rounded-2xl shadow-lg border border-gray-200"
      >
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="relative">
            <input
              type="text"
              name="name"
              required
              placeholder=" "
              class="peer w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <label class="absolute left-3 top-2 text-gray-500 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all">
              Your Name
            </label>
          </div>
          <div class="relative">
            <input
              type="email"
              name="email"
              required
              placeholder=" "
              class="peer w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <label class="absolute left-3 top-2 text-gray-500 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all">
              Your Email
            </label>
          </div>
        </div>

        <div class="relative">
          <input
            type="text"
            name="subject"
            required
            placeholder=" "
            class="peer w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <label class="absolute left-3 top-2 text-gray-500 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all">
            Subject
          </label>
        </div>

        <div class="relative">
          <textarea
            name="message"
            rows="6"
            required
            placeholder=" "
            class="peer w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          ></textarea>
          <label class="absolute left-3 top-2 text-gray-500 text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 transition-all">
            Message
          </label>
        </div>

        <button
          type="submit"
          class="inline-flex items-center justify-center w-full bg-pink-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-pink-700 transition duration-300"
        >
          <span class="mr-2">Send Message</span>
          <i class="fas fa-paper-plane"></i>
        </button>
      </form>
    </div>
  </section>
</div>
