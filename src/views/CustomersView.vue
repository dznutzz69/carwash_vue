<!-- eslint-disable -->
<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>👤 Customers</h2>
      <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addCustomerModal">
        ➕ Add Customer
      </button>
    </div>

    <table class="table table-bordered table-striped">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Created</th>
          <th style="width: 120px;">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="c in customers" :key="c.id">
          <td>{{ c.name }}</td>
          <td>{{ c.email }}</td>
          <td>{{ new Date(c.created_at).toLocaleDateString() }}</td>
          <td>
            <button class="btn btn-danger btn-sm" @click="deleteCustomer(c.id)">
              🗑 Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Add Customer Modal -->
    <div class="modal fade" id="addCustomerModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          
          <div class="modal-header">
            <h5 class="modal-title">Add Customer</h5>
            <button class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div class="modal-body">
            <label class="form-label">Name</label>
            <input v-model="name" class="form-control mb-2" placeholder="Enter customer name" />

            <label class="form-label">Email</label>
            <input v-model="email" type="email" class="form-control mb-2" placeholder="Enter email" />

            <label class="form-label">Password</label>
            <input v-model="password" type="password" class="form-control mb-2" placeholder="Enter password" />
          </div>

          <div class="modal-footer">
            <button class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button class="btn btn-primary" @click="addCustomer">Save</button>
          </div>

        </div>
      </div>
    </div>

  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      customers: [],
      name: "",
      email: "",
      password: "",
    };
  },

  async created() {
    await this.loadCustomers();
  },

  methods: {
    async loadCustomers() {
      try {
        const res = await axios.get("/customers", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        this.customers = Array.isArray(res.data) ? res.data : res.data.data ?? [];
      } catch (err) {
        console.error(err);
      }
    },

    async addCustomer() {
      if (!this.name || !this.email || !this.password) {
        return this.showToast("⚠ Please fill out all fields!", "danger");
      }

      try {
        await axios.post(
          "/customers",
          { name: this.name, email: this.email, password: this.password },
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );

        // Clear input fields
        this.name = "";
        this.email = "";
        this.password = "";

        // Refresh list
        await this.loadCustomers();

        // Close modal
        const modalEl = document.getElementById("addCustomerModal");
        const modal = window.bootstrap?.Modal.getInstance(modalEl);
        modal?.hide();

        this.showToast("✅ Customer added successfully!", "success");

      } catch (err) {
        this.showToast("❌ Failed — Email may already exist!", "danger");
      }
    },

    async deleteCustomer(id) {
      if (!confirm("Are you sure you want to delete this customer?")) return;

      try {
        await axios.delete(`/customers/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        await this.loadCustomers();
        this.showToast("🗑 Customer deleted successfully.", "warning");

      } catch (err) {
        this.showToast("❌ Delete failed.", "danger");
      }
    },

    showToast(message, type = "success") {
      const toast = document.createElement("div");
      toast.className = `toast align-items-center text-bg-${type} border-0 show position-fixed bottom-0 end-0 m-3`;
      toast.innerHTML = `
        <div class="d-flex">
          <div class="toast-body">${message}</div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
      `;
      
      document.body.appendChild(toast);

      setTimeout(() => toast.remove(), 3000);
    },
  },
};
</script>

<style>
.toast {
  z-index: 9999;
}
</style>
