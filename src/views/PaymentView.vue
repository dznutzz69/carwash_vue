<template>
  <div>
    <h2>💰 Payments</h2>

    <table class="table table-bordered mt-3">
      <thead>
        <tr>
          <th>Customer</th>
          <th>Service</th>
          <th>Amount</th>
          <th>Status</th>
          <th>Confirm</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="p in payments" :key="p.id">
          <td>
            {{ p.appointment?.user?.name ?? p.appointment?.customer?.name ?? 'Unknown' }}
          </td>
          <td>{{ p.appointment?.service?.name }}</td>
          <td>₱{{ p.amount }}</td>
          <td>{{ p.status }}</td>
          <td>
            <button 
              v-if="p.status !== 'paid'" 
              class="btn btn-success btn-sm"
              @click="pay(p)"
            >
              Confirm
            </button>
            <span v-else class="text-success">✔ Paid</span>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="!payments.length" class="text-muted">No payments yet.</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return { payments: [] };
  },

  async created() {
    await this.load();
  },

  methods: {
    async load() {
      try {
        const res = await axios.get("/payments", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        this.payments = res.data.data;
      } catch (err) {
        console.error(err);
        alert("⚠ Error loading payments.");
      }
    },

    async pay(p) {
      await axios.put(
        `/payments/${p.id}`,
        { status: "paid" },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      this.load();
    },
  },
};
</script>
