import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";
import axios from "axios";

// point this to your Laravel API
axios.defaults.baseURL = "http://127.0.0.1:8000/api";

createApp(App).use(router).mount("#app");
