<!-- eslint-disable -->
<template>
  <div>
    <h2>💰 Payments</h2>

    <table class="table table-bordered">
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
          <td>{{ p.appointment?.customer?.name || "Walk-in" }}</td>
          <td>{{ p.appointment?.service?.name }}</td>
          <td>₱{{ p.amount }}</td>
          <td>{{ p.status }}</td>

          <td>
            <button
              v-if="p.status !== 'paid'"
              class="btn btn-success btn-sm"
              @click="pay(p)"
            >
              Confirm Payment
            </button>

            <span v-else class="text-success">✔ Paid</span>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="payments.length === 0" class="text-muted">
      No payment records yet.
    </p>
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

        this.payments = Array.isArray(res.data)
          ? res.data
          : res.data.data || [];
      } catch (e) {
        console.error(e);
        alert("⚠ Cannot connect to server.");
      }
    },

    async pay(p) {
      await axios.put(
        `/payments/${p.id}`,
        { status: "paid" },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      alert("💰 Payment Confirmed!");
      this.load();
    },
  },
};
</script>
