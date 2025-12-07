<template>
  <div class="container mt-4">

    <h2 class="mb-3">📅 Appointments</h2>

    <!-- SIMPLE FORM -->
    <div class="card p-3 mb-4">
      <h5 class="mb-3">Add Appointment</h5>

      <div class="row mb-2">
        <div class="col">
          <label>Customer</label>
          <select v-model="selectedCustomer" class="form-control">
            <option disabled value="">Select Customer</option>
            <option v-for="c in customers" :key="c.id" :value="c.id">
              {{ c.name }}
            </option>
          </select>
        </div>

        <div class="col">
          <label>Service</label>
          <select v-model="selectedService" class="form-control">
            <option disabled value="">Select Service</option>
            <option v-for="s in services" :key="s.id" :value="s.id">
              {{ s.name }} - ₱{{ s.price }}
            </option>
          </select>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col">
          <label>Date</label>
          <input type="date" v-model="date" class="form-control" />
        </div>
        <div class="col">
          <label>Time</label>
          <input type="time" v-model="time" class="form-control" />
        </div>
      </div>

      <button @click="addAppointment" class="btn btn-primary w-100 mt-2">
        Save Appointment
      </button>
    </div>

    <!-- TABLE -->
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
          <td>{{ a.user?.name ?? 'Unknown' }}</td>
          <td>{{ a.service?.name }}</td>
          <td>{{ a.date }}</td>
          <td>{{ a.time }}</td>
          <td>
            <span 
              :class="{
                'badge bg-warning': a.status === 'pending',
                'badge bg-success': a.status === 'approved',
                'badge bg-danger': a.status === 'cancelled'
              }">
              {{ a.status }}
            </span>
          </td>

          <td>
            <button 
              v-if="a.status === 'pending'" 
              class="btn btn-success btn-sm me-2"
              @click="updateStatus(a, 'approved')"
            >
              Approve
            </button>

            <button 
              v-if="a.status === 'pending'" 
              class="btn btn-danger btn-sm"
              @click="updateStatus(a, 'cancelled')"
            >
              Cancel
            </button>
          </td>
        </tr>
      </tbody>
    </table>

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
      refreshInterval: null,
    };
  },

  async created() {
    this.loadAppointments();
    this.loadCustomers();
    this.loadServices();
  },

  mounted() {
    this.refreshInterval = setInterval(() => {
      this.loadAppointments();
    }, 5000);
  },

  beforeUnmount() {
    clearInterval(this.refreshInterval);
  },

  methods: {
    async loadAppointments() {
      try {
        const res = await axios.get("/appointments", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        this.appointments = res.data?.data ?? [];
      } catch (e) {
        console.error(e);
      }
    },

    async loadCustomers() {
      const res = await axios.get("/customers", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      this.customers = res.data.data;
    },

    async loadServices() {
      const res = await axios.get("/services", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      this.services = res.data;
    },

    async addAppointment() {
      if (!this.selectedCustomer || !this.selectedService || !this.date || !this.time) {
        alert("Fill all fields!");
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
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      alert("Appointment Added!");

      this.selectedCustomer = "";
      this.selectedService = "";
      this.date = "";
      this.time = "";

      this.loadAppointments();
    },

    async updateStatus(a, newStatus) {
      await axios.put(
        `/appointments/${a.id}`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      a.status = newStatus;
    }
  },
};
</script>

<style>
.badge {
  font-size: 14px;
  padding: 6px 10px;
}
</style>
