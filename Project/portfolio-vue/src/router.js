import { createRouter, createWebHistory } from "vue-router";

const Home = () => import("./pages/HomePage.vue");
const Api = () => import("./pages/ApiPage.vue");

const routes = [
  { path: "/", component: Home },
  { path: "/api", component: Api },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
