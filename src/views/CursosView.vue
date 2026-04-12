<template>
  <div class="p-8 bg-gray-50 min-h-screen">
    <button @click="$router.push('/')" class="text-indigo-600 mb-4 font-medium">
      ⬅ Volver al Panel
    </button>
    <h1 class="text-3xl font-bold mb-6 text-gray-800">Mis Cursos</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="curso in listaCursos" :key="curso.id" 
           class="bg-white p-6 rounded-lg shadow-md border-l-4 border-indigo-500">
        <h3 class="text-xl font-bold text-gray-700">{{ curso.nombre }}</h3>
        <p class="text-gray-500">{{ curso.codigo }}</p>
        <p class="text-sm text-gray-400 mt-2">Profesor: {{ curso.profesor }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase'

const listaCursos = ref([])

onMounted(async () => {
  // Pedimos los cursos a la tabla que hizo tu compañero
  const { data, error } = await supabase.from('cursos').select('*')
  if (!error) {
    listaCursos.value = data
  } else {
    console.error("Error cargando cursos:", error.message)
  }
})
</script>