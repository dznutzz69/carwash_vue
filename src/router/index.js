import { createRouter, createWebHistory } from "vue-router";

import LoginView from "../views/LoginView.vue";
import DashboardView from "../views/DashboardView.vue";
import AppointmentView from "../views/AppointmentView.vue";
import ServiceView from "../views/ServiceView.vue";
import PaymentView from "../views/PaymentView.vue";
import CustomersView from "../views/CustomersView.vue";

const routes = [
  { path: "/login", name: "login", component: LoginView },
  { path: "/", redirect: "/dashboard" },

  { path: "/dashboard", name: "dashboard", component: DashboardView, meta: { auth: true } },
  { path: "/appointments", name: "appointments", component: AppointmentView, meta: { auth: true } },
  { path: "/services", name: "services", component: ServiceView, meta: { auth: true } },
  { path: "/payments", name: "payments", component: PaymentView, meta: { auth: true } },

  {
    path: "/customers",
    name: "customers",
    component: CustomersView,
    meta: { auth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, _, next) => {
  const token = localStorage.getItem("token");

  if (to.meta.auth && !token) return next({ name: "login" });
  if (to.name === "login" && token) return next({ name: "dashboard" });

  next();
});

export default router;
