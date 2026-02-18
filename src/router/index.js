import { createRouter, createWebHistory } from "vue-router"

import AuthLayout from "@/layouts/AuthLayout.vue"
import LoginForm from "@/components/LoginForm.vue"

const routes = [
  {
    path: "/",
    component: AuthLayout,
    children: [
      {
        path: "login",
        name: "Login",
        component: LoginForm
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})


export default router
