<!-- eslint-disable -->
<template>
  <div>
    <h2>📊 Dashboard</h2>

    <div class="row mb-4">
      <div class="col-md-3" v-for="box in statBoxes" :key="box.label">
        <div class="card text-center shadow-sm p-3">
          <h4>{{ box.value }}</h4>
          <p class="text-muted">{{ box.label }}</p>
        </div>
      </div>
    </div>

    <div class="card shadow-sm p-4">
      <h4>📈 Revenue Trend</h4>
      <canvas ref="chart"></canvas>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import Chart from "chart.js/auto";

export default {
  data() {
    return {
      stats: {},
      statBoxes: [],
      chartInstance: null,
    };
  },

  async created() {
    await this.loadStats();
    await this.loadChart();
  },

  methods: {
    async loadStats() {
      const res = await axios.get("/dashboard/stats", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      this.stats = res.data;
      this.statBoxes = [
        { label: "Customers", value: this.stats.customers },
        { label: "Appointments", value: this.stats.appointments },
        { label: "Completed Services", value: this.stats.completed },
        { label: "Revenue (₱)", value: this.stats.revenue },
      ];
    },

    async loadChart() {
      const res = await axios.get("/dashboard/chart", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      const months = res.data.map((x) => x.month);
      const totals = res.data.map((x) => x.total);

      const ctx = this.$refs.chart;

      if (this.chartInstance) this.chartInstance.destroy();

      this.chartInstance = new Chart(ctx, {
        type: "line",
        data: {
          labels: months,
          datasets: [
            {
              label: "Revenue (₱)",
              data: totals,
              borderWidth: 2,
              tension: 0.3,
            },
          ],
        },
      });
    },
  },
};
</script>

<style>
.card {
  border-radius: 10px;
}
</style>
