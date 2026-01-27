<template>
  <div id="app">
    <Header :theme="theme" @changeTheme="toggleTheme" />
    <router-view />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import Header from "./components/AppHeader.vue";

const theme = ref("dark");

// Change theme function
const toggleTheme = () => {
  theme.value = theme.value === "light" ? "dark" : "light";
};

// Watch for theme changes and apply the class to the body
watch(
  theme,
  (newTheme) => {
    document.body.className = newTheme;
  },
  { immediate: true },
);

// Apply initial theme on mount
onMounted(() => {
  document.body.className = theme.value;
});
</script>

<style>
/* Reset CSS global */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: Montserrat, sans-serif;
  min-height: 100vh;
  transition:
    background-color 0.3s,
    color 0.3s;
}

/* Thème sombre (par défaut) */
body.dark {
  background-color: #1b262c;
  color: #ffffff;
}

/* Thème clair */
body.light {
  background-color: #d3dee4;
  color: #333333;
}

#app {
  min-height: 100vh;
}

a,
button {
  border-radius: 8px;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  background-color: #0f4d75;
  color: white;
  cursor: pointer;
  text-decoration: none;
  border: none;
  transition: background-color 0.3s;
}

a:hover,
button:hover {
  background-color: #3283b8;
}

body.light a,
body.light button {
  background-color: #8ac7f0;
  color: #000000;
}

body.light a:hover,
body.light button:hover {
  background-color: #4797cd;
}
</style>
