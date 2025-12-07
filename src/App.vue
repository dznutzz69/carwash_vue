<!-- eslint-disable -->
<template>
  <div v-if="loggedIn" class="d-flex">
    <aside class="sidebar p-3 text-white">
      <h4>🚗 CleanRide Admin</h4>

      <router-link to="/dashboard">📊 Dashboard</router-link>
      <router-link to="/customers">👤 Customers</router-link>
      <router-link to="/appointments">📅 Appointments</router-link>
      <router-link to="/services">🧰 Services</router-link>
      <router-link to="/payments">💰 Payments</router-link>

      <button class="btn btn-danger w-100 mt-3" @click="logout">Logout</button>
    </aside>

    <main class="flex-grow-1 p-4 bg-light">
      <router-view @logged-in="loggedIn = true" />
    </main>
  </div>

  <router-view v-else @logged-in="loggedIn = true" />
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      loggedIn: !!localStorage.getItem("token"),
    };
  },
  methods: {
    async logout() {
      try {
        await axios.post("/logout", {}, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
      } catch (e) {
        console.warn("Logout request failed, proceeding anyway");
      }
      localStorage.removeItem("token");
      this.loggedIn = false;
      this.$router.push("/login");
    },
  },
};
</script>

<style>
.sidebar {
  width: 220px;
  height: 100vh;
  background: #1b263b;
}
.sidebar a {
  display: block;
  color: white;
  margin: 8px 0;
  text-decoration: none;
}
.sidebar a.router-link-exact-active {
  font-weight: bold;
  text-decoration: underline;
}
</style>
