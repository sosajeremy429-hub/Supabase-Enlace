<template>
  <div class="min-h-screen w-full flex items-center justify-center bg-gray-100 p-4">
    
    <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-6 text-center">
      
      <h2 class="text-2xl font-bold text-gray-800">Bienvenido a EduTrack</h2>
      <p class="text-gray-500">Inicia sesión de forma segura</p>
      
      <div class="space-y-4 text-left">
        <div>
          <label class="block text-sm font-medium text-gray-700">Correo electrónico</label>
          <input 
            v-model="email" 
            type="email" 
            class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="usuario@ejemplo.com"
          />
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700">Contraseña</label>
          <input 
            v-model="password" 
            type="password" 
            class="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="••••••••"
          />
        </div>
      </div>
      
      <p v-if="mensajeError" class="text-red-600 text-sm font-medium">{{ mensajeError }}</p>
      
      <button 
        @click="Entrar" 
        class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
      >
        Ingresar al Sistema
      </button>

    </div>
  </div>
</template>



<script setup>

import { ref, resolveDirective } from 'vue'
import { useRouter } from 'vue-router';
import { supabase } from '@/lib/supabase';
import { errorMessages } from 'vue/compiler-sfc';

const router = useRouter()

//Variables para guardar lo que el usuario escribe

const email = ref('')
const password = ref ('')
const mensajeError = ref ('')

const Entrar = async () => {
  try {
    mensajeError.value = ''
  
    //Verificar si el usuario y clave existen
    const { data, error} = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    })

    if (error) throw error

    console.log("Ha iniciado sesión correctamente!", data.user.email)
    router.push('/')
  
  }catch (err) {
    mensajeError.value = "Correo o contraseña incorrectos."
    console.error ("Error de acceso:", errorMessages)
  }
}
</script>

<style scoped>
.login-container { display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #f3f4f6; }
.login-box { background-color: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba (0,0,0,0.1); text-align: center; display: flex; flex-direction: column; gap: 1rem; width: 300px; }
input { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
button { padding: 0.5rem; background-color: #4f46e5; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; }
button:hover { background-color: #4338ca; }
.error-msg { color: #dc2626; font-size: 0,875rem; margin: 0; }

</style>