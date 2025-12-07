<!-- eslint-disable -->
<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-4">
        <div class="card p-3">
          <h3 class="text-center mb-3">Admin Login</h3>

          <input
            v-model="email"
            class="form-control mb-2"
            placeholder="Email"
            type="email"
          />
          <input
            v-model="password"
            class="form-control mb-2"
            placeholder="Password"
            type="password"
          />

          <button class="btn btn-primary w-100" @click="login" :disabled="loading">
            {{ loading ? "Logging in..." : "Login" }}
          </button>

          <p v-if="error" class="text-danger mt-2">{{ error }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  emits: ["logged-in"],
  data() {
    return {
      email: "",
      password: "",
      loading: false,
      error: null,
    };
  },
  methods: {
    async login() {
      this.loading = true;
      this.error = null;
      try {
        const res = await axios.post("/login", {
          email: this.email,
          password: this.password,
        });
        localStorage.setItem("token", res.data.token);
        this.$emit("logged-in");
        this.$router.push("/dashboard");
      } catch (e) {
        this.error = e.response?.data?.message || "Login failed";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
