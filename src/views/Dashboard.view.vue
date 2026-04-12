<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../lib/supabase'

const router = useRouter()
const userEmail = ref('')
const modulos = ref([])

const CerrarSesion = async () => {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    router.push('/login')
  } catch (err) {
    console.error('Error al salir:', err.message)
  }
}

const obtenerDatos = async () => {
  try {
    const { data, error } = await supabase
      .from('modulos')
      .select('*')
    if (error) throw error
    modulos.value = data
  } catch (error) {
    console.error('Error al obtener modulos:', error.message)
  }
}

onMounted(async () => {
  // Obtenemos el correo del usuario logueado
  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    userEmail.value = user.email
  }
  
  // Cargamos los modulos de la base de datos
  await obtenerDatos()
})
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-6xl mx-auto">
      
      <div class="flex justify-between items-center mb-10 bg-white p-5 rounded-xl shadow-sm">
        <div>
          <h1 class="text-2xl font-bold text-gray-800">Panel de Control</h1>
          <p class="text-gray-500 text-sm">Usuario: {{ userEmail }}</p>
        </div>
        <button 
          @click="CerrarSesion" 
          class="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-100 transition"
        >
          Cerrar Sesión
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="item in modulos" 
          :key="item.id"
          @click="router.push(item.ruta)"
          class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer group"
        >
          <div class="h-12 w-12 bg-indigo-100 rounded-lg mb-4 flex items-center justify-center text-indigo-600 font-bold">
            {{ item.titulo.charAt(0) }}
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition">
            {{ item.titulo }}
          </h3>
          <p class="text-gray-600 text-sm leading-relaxed">
            {{ item.descripcion }}
          </p>
          <div class="mt-5 text-indigo-500 text-sm font-semibold flex items-center gap-1">
            Entrar al módulo <span>→</span>
          </div>
        </div>
      </div>

      <div v-if="modulos.length === 0" class="text-center py-20 text-gray-400">
        No hay módulos configurados en la base de datos.
      </div>

    </div>
  </div>
</template>