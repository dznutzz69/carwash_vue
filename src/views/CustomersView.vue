<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>👤 Customers</h2>
      <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addCustomerModal">
        ➕ Add Customer
      </button>
    </div>

    <table class="table table-bordered">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Created</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="c in customers" :key="c.id">
          <td>{{ c.name }}</td>
          <td>{{ c.email || "—" }}</td>
          <td>{{ new Date(c.created_at).toLocaleDateString() }}</td>
          <td>
            <button class="btn btn-danger btn-sm" @click="remove(c.id)">🗑 Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="modal fade" id="addCustomerModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add Customer</h5>
            <button class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div class="modal-body">
            <label>Name</label>
            <input v-model="name" class="form-control mb-2" />

            <label>Email (optional)</label>
            <input v-model="email" class="form-control mb-2" />
          </div>

          <div class="modal-footer">
            <button class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
            <button class="btn btn-primary" @click="create">Save</button>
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
    return { customers: [], name: "", email: "" };
  },
  async created() {
    this.load();
  },
  methods: {
    async load() {
      const res = await axios.get("/customers", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      this.customers = res.data.data || [];
    },

    async create() {
      await axios.post(
        "/customers",
        { name: this.name, email: this.email },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      this.name = "";
      this.email = "";
      this.load();

      const modal = bootstrap.Modal.getInstance(document.getElementById("addCustomerModal"));
      modal.hide();

      alert("Customer added successfully!");
    },

    async remove(id) {
      if (!confirm("Delete this customer?")) return;

      await axios.delete(`/customers/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      this.load();
    },
  },
};
</script>
