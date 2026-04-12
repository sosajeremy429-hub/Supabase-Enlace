<script setup>
import { onMounted, ref } from 'vue'
import { supabase } from '../lib/supabase'
import { useRouter } from 'vue-router'

const router = useRouter()
const alumnos = ref([])

// Cargar la lista ordenada por número de lista
const cargarAlumnos = async () => {
  const { data } = await supabase
    .from('estudiantes')
    .select('*')
    .order('numero_orden', { ascending: true })
  alumnos.value = data
}

// Actualizar la nota en tiempo real
const actualizarNota = async (id, nuevaNota) => {
  await supabase
    .from('estudiantes')
    .update({ calificacion: nuevaNota })
    .eq('id', id)
}

onMounted(cargarAlumnos)
</script>

<template>
  <div class="min-h-screen bg-white p-4 md:p-8 text-slate-800">
    <div class="max-w-4xl mx-auto">
      <button @click="router.push('/')" class="mb-6 text-blue-600 font-bold flex items-center gap-2">
        ← Volver al Panel
      </button>

      <header class="mb-8 border-b pb-4">
        <h1 class="text-3xl font-black">Registro de Calificaciones</h1>
        <p class="text-slate-500 italic">Cambia la nota y se guardará automáticamente al terminar de escribir.</p>
      </header>

      <div class="border rounded-xl overflow-hidden shadow-sm">
        <table class="w-full text-left">
          <thead class="bg-slate-50 border-b">
            <tr>
              <th class="p-4 w-16">#</th>
              <th class="p-4">Nombre del Estudiante</th>
              <th class="p-4">Sección</th>
              <th class="p-4 text-center w-32">Nota</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="est in alumnos" :key="est.id" class="border-b last:border-0 hover:bg-blue-50/30">
              <td class="p-4 text-slate-400 font-mono">{{ est.numero_orden }}</td>
              <td class="p-4 font-semibold">{{ est.nombre }}</td>
              <td class="p-4 text-sm text-slate-500">{{ est.grado_seccion }}</td>
              <td class="p-4">
                <input 
                  type="number" 
                  v-model.number="est.calificacion" 
                  @change="actualizarNota(est.id, est.calificacion)"
                  class="w-full p-2 border rounded text-center font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                  min="0" max="100"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>