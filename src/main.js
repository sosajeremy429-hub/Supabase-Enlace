import './style.css' // <--- ESTA LÍNEA TIENE QUE ESTAR ARRIBA DE TODO
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(router)
app.mount('#app')