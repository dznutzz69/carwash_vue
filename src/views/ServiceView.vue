<!-- eslint-disable -->
<template>
  <div>
    <h2>🧰 Service Processing</h2>

    <table class="table table-bordered">
      <thead>
        <tr>
          <th>Customer</th>
          <th>Service</th>
          <th>Price</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="job in jobs" :key="job.id">
          <td>{{ job.customer?.name || job.user?.name }}</td>
          <td>{{ job.service?.name }}</td>
          <td>₱{{ job.service?.price }}</td>
          <td>{{ job.status }}</td>
          <td>
            <button
              v-if="job.status === 'confirmed'"
              class="btn btn-primary btn-sm"
              @click="update(job, 'ongoing')"
            >
              Start
            </button>

            <button
              v-if="job.status === 'ongoing'"
              class="btn btn-warning btn-sm"
              @click="update(job, 'paused')"
            >
              Pause
            </button>

            <button
              v-if="job.status === 'paused'"
              class="btn btn-secondary btn-sm"
              @click="update(job, 'ongoing')"
            >
              Continue
            </button>

            <button
              v-if="['ongoing', 'paused'].includes(job.status)"
              class="btn btn-success btn-sm"
              @click="finish(job)"
            >
              Done
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="!jobs.length" class="text-muted">No services in progress.</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return { jobs: [] };
  },
  async created() {
    await this.load();
  },
  methods: {
    async load() {
      const res = await axios.get("/appointments", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const list = Array.isArray(res.data) ? res.data : res.data.data || [];
      this.jobs = list.filter((a) =>
        ["confirmed", "ongoing", "paused"].includes(a.status)
      );
    },

    async update(job, status) {
      await axios.put(
        `/appointments/${job.id}`,
        { status },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      job.status = status;
    },

    async finish(job) {
      await this.update(job, "done");
      this.$router.push("/payments");
    },
  },
};
</script>
