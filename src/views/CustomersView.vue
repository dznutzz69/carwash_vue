<!-- eslint-disable -->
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
          <th>Phone</th>
          <th>Created</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="c in customers" :key="c.id">
          <td>{{ c.name }}</td>
          <td>{{ c.email || "—" }}</td>
          <td>{{ c.phone }}</td>
          <td>{{ new Date(c.created_at).toLocaleDateString() }}</td>
          <td>
            <button class="btn btn-danger btn-sm" @click="remove(c.id)">🗑 Archive</button>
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
            <input v-model="name" class="form-control mb-2" placeholder="Customer name"/>

            <label>Phone Number</label>
            <input v-model="phone" class="form-control mb-2" placeholder="09XXXXXXXXX"/>

            <label>Email (optional)</label>
            <input v-model="email" class="form-control mb-2" placeholder="example@gmail.com"/>

            <label>Set Password</label>
            <input type="password" v-model="password" class="form-control mb-2" placeholder="Password"/>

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
    return { 
      customers: [], 
      name: "", 
      email: "", 
      phone: "",
      password: "",
    };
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
      if (!this.name || !this.phone || !this.password) {
        alert("Name, Phone & Password are required.");
        return;
      }

      await axios.post(
        "/customers",
        { name: this.name, phone: this.phone, email: this.email, password: this.password },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      this.name = "";
      this.email = "";
      this.phone = "";
      this.password = "";

      this.load();


      alert("Customer added successfully!");
    },

    async remove(id) {
      if (!confirm("Archive this customer?")) return;

      await axios.delete(`/customers/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      this.load();
    },
  },
};
</script>
