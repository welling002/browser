import { createRouter, createWebHashHistory } from "vue-router";
import newHomeView from "../views/newHome.vue";
const routes = [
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
//# sourceMappingURL=index.js.map