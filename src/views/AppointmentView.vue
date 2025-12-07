<!-- eslint-disable -->
<template>
  <div>
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>📅 Appointments</h2>
      <button
        class="btn btn-primary"
        data-bs-toggle="modal"
        data-bs-target="#addAppointmentModal"
      >
        ➕ Add Appointment
      </button>
    </div>

    <table class="table table-bordered">
      <thead>
        <tr>
          <th>Customer</th>
          <th>Service</th>
          <th>Date</th>
          <th>Time</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="a in appointments" :key="a.id">
          <td>{{ a.customer?.name || a.user?.name }}</td>
          <td>{{ a.service?.name }}</td>
          <td>{{ a.date }}</td>
          <td>{{ a.time }}</td>
          <td>{{ a.status }}</td>
          <td>
            <button
              v-if="a.status === 'pending'"
              class="btn btn-success btn-sm"
              @click="confirm(a)"
            >
              Confirm
            </button>
            <span v-else class="text-success">Ready for service</span>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Add Appointment Modal -->
    <div class="modal fade" id="addAppointmentModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Add Appointment</h5>
            <button class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div class="modal-body">
            <label class="form-label">Customer</label>
            <select v-model="selectedCustomer" class="form-control mb-2">
              <option disabled value="">Select customer</option>
              <option
                v-for="c in customers"
                :key="c.id"
                :value="c.id"
              >
                {{ c.name }}
              </option>
            </select>

            <label class="form-label">Service</label>
            <select v-model="selectedService" class="form-control mb-2">
              <option disabled value="">Select service</option>
              <option
                v-for="s in services"
                :key="s.id"
                :value="s.id"
              >
                {{ s.name }} - ₱{{ s.price }}
              </option>
            </select>

            <label class="form-label">Date</label>
            <input v-model="date" type="date" class="form-control mb-2" />

            <label class="form-label">Time</label>
            <input v-model="time" type="time" class="form-control mb-2" />
          </div>

          <div class="modal-footer">
            <button class="btn btn-secondary" data-bs-dismiss="modal">
              Cancel
            </button>
            <button class="btn btn-primary" @click="addAppointment">
              Save
            </button>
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
      appointments: [],
      customers: [],
      services: [],
      selectedCustomer: "",
      selectedService: "",
      date: "",
      time: "",
    };
  },
  async created() {
    await this.loadAppointments();
    await this.loadCustomers();
    await this.loadServices();
  },
  methods: {
    async loadAppointments() {
      const res = await axios.get("/appointments", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      // assume backend: {data: [...]}
      this.appointments = Array.isArray(res.data)
        ? res.data
        : res.data.data || [];
    },

    async loadCustomers() {
      const res = await axios.get("/customers", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const raw = res.data;
      if (Array.isArray(raw)) this.customers = raw;
      else if (Array.isArray(raw.data)) this.customers = raw.data;
      else if (Array.isArray(raw.customers)) this.customers = raw.customers;
      else this.customers = [];
    },

    async loadServices() {
      const res = await axios.get("/services", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const raw = res.data;
      if (Array.isArray(raw)) this.services = raw;
      else if (Array.isArray(raw.data)) this.services = raw.data;
      else if (Array.isArray(raw.services)) this.services = raw.services;
      else this.services = [];
    },

    async confirm(a) {
      await axios.put(
        `/appointments/${a.id}`,
        { status: "confirmed" },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      a.status = "confirmed";
    },

    async addAppointment() {
      if (!this.selectedCustomer || !this.selectedService || !this.date || !this.time) {
        alert("Please fill all fields");
        return;
      }

      await axios.post(
        "/appointments",
        {
          customer_id: this.selectedCustomer,
          service_id: this.selectedService,
          date: this.date,
          time: this.time,
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );

      this.selectedCustomer = "";
      this.selectedService = "";
      this.date = "";
      this.time = "";

      await this.loadAppointments();

      const modalEl = document.getElementById("addAppointmentModal");
      if (modalEl) {
        const modal = window.bootstrap?.Modal.getInstance(modalEl);
        if (modal) modal.hide();
      }
    },
  },
};
</script>
