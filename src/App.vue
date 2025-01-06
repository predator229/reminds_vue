<template>
  <div id="app" :class="{ dark: isDarkMode }">
    <main>
      <button class="theme-switch" @click="toggleDarkMode">
        {{ isDarkMode ? "Light Mode" : "Dark Mode" }}
      </button>
      <br />
      <router-view></router-view>
    </main>

    <!-- Footer discret -->
    <footer class="app-footer">
      <small>&copy; 2024 predator229</small>
    </footer>

    <!-- Loader global -->
    <div v-if="loading" class="loader-overlay">
      <div class="loader"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: "App",
  data() {
    return {
      loading: false, // Contrôle l'affichage du loader
      isDarkMode: true, // Dark Mode activé par défaut
    };
  },
  mounted() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      this.isDarkMode = savedTheme === "dark";
    } else {
      this.isDarkMode = true;
      localStorage.setItem("theme", "dark");
    }
  },
  watch: {
    $route() {
      this.loading = true;
      setTimeout(() => {
        this.loading = false;
      }, 1000);
    },
  },
  methods: {
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode;
      localStorage.setItem("theme", this.isDarkMode ? "dark" : "light");
    },
  },
};
</script>

<style scoped>
html,
body {
  width: 100vw;
  height: 100vh;
  overflow-x: hidden;
}

#app {
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
  background-color: #ffffff;
  color: #333;
  transition: background-color 0.3s ease, color 0.3s ease;
}

#app.dark {
  background-color: #2d2d30;
  color: #e4e4e7;
}

main {
  flex: 1;
  padding: 20px;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.theme-switch {
  float: right;
  background: none;
  border: 2px solid currentColor;
  color: inherit;
  padding: 10px 20px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.theme-switch:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

#app.dark .theme-switch {
  border-color: #e4e4e7;
}

#app.dark .theme-switch:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.app-footer {
  background-color: transparent;
  color: #999;
  text-align: center;
  padding: 5px 0;
  font-size: 0.8rem;
}

#app.dark .app-footer {
  color: #666;
}

.loader-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.loader {
  border: 8px solid #f3f3f3;
  border-top: 8px solid #5a67d8;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 2s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  main {
    padding: 10px;
  }

  .theme-switch {
    font-size: 0.9rem;
    padding: 8px 15px;
  }

  .app-footer {
    font-size: 0.75rem;
  }
}
</style>
