<template>
  <header>
    <router-link to="/">Accueil</router-link>
    <router-link to="/api">API</router-link>
    <button @click="changeTheme">Changer le thème</button>
  </header>
</template>

<script setup>
import { useRouter } from "vue-router";

defineProps(["theme"]);
const emit = defineEmits(["changeTheme"]);
const router = useRouter();

const changeTheme = () => {
  emit("changeTheme");
};
</script>

<style scoped>
/* Styles spécifiques pour Header */
header {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background-color: #1b262c;
  border-bottom: 1px solid #00000096;
}

body.light header {
  background-color: #d3dee4;
}
</style>
