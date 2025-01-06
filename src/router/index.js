import { createRouter, createWebHistory } from "vue-router";
import Chat from "../views/ChatPage.vue"; // Vue pour la discussion, à créer plus tard

const routes = [
  {
    path: "/:catchAll(.*)",
    name: "Chat",
    component: Chat,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
