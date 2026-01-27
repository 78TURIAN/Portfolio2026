<template>
  <div class="page">
    <p>Voici la page API</p>
    <div v-if="loading">Chargement des données...</div>
    <div v-else-if="error">Erreur: {{ error }}</div>
    <div v-else-if="data">
      <p>Données récupérées de l'API :</p>
      <pre>{{ data }}</pre>
    </div>

    <button @click="fetchCat">récupérer une photo de chat très mignon</button>
    <div v-if="data && data.cat">
      <img class="imgchat" :src="data.cat" alt="Photo de chat" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const data = ref(null);
const loading = ref(false);
const error = ref(null);

const fetchCat = async () => {
  loading.value = true;
  try {
    const response = await fetch("http://localhost:8000/chat");
    data.value = await response.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

const fetchData = async () => {
  loading.value = true;
  try {
    const response = await fetch("http://localhost:8000");
    data.value = await response.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchData();
});
</script>

<style scoped>
/* Styles spécifiques pour la page API */
.page {
  padding: 2rem;
}

p {
  font-size: 1.5em;
}

.imgchat {
  max-width: 90%;
  height: auto;
  margin-top: 1rem;
}
</style>
