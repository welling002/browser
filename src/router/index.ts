import { createRouter, createWebHashHistory, RouteRecordRaw } from "vue-router";
import newHomeView from "../views/newHome.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "home",
    component: newHomeView,
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
