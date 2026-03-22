import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
  {
    path: "/",
    redirect: "/home",
    children: [
      {
        path: "home",
        name: "一张图",
        redirect: "/home/aPicture",
        component: () => import("../views/home/index.vue"),
        children: [
          {
            path: "aPicture",
            name: "aPicture",
            component: () => import("@/views/aPicture/index.vue"),
          },
          {
            path: "earlyWarning",
            name: "earlyWarning",
            component: () => import("@/views/earlyWarning/index.vue"),
          },
          {
            path: "rehearsal",
            name: "rehearsal",
            component: () => import("@/views/rehearsal/index.vue"),
          },
          {
            path: "reservePlan",
            name: "reservePlan",
            component: () => import("@/views/reservePlan/index.vue"),
          },
           {
            path: "prediction",
            name: "prediction",
            component: () => import("@/views/prediction/index.vue"),
          },
           {
            path: "hsprediction",
            name: "hsprediction",
            component: () => import("@/views/hsprediction/index.vue"),
          }

          // 
        ],
      },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
