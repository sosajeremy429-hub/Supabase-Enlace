import {createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zhxprnreehtqmmcppquj.supabase.co'
const supabaseKey = 'sb_publishable_NF3AKp5xXF8DK9SiDLQq4w_MkFl0ft9'
const supabase = createClient(supabaseUrl, supabaseKey);

const botonCargar = document.getElementById('btn-cargar');
const cuerpoTabla = document.getElementById('cuerpo-tabla');

async function cargarDrones() {
  botonCargar.textContent = "Cargando...";

  const { data: misDrones, error } = await supabase
  .from('Drone')
  .select('*');


  //Capturar errores
  if (error) {
    console.error("Error al cargar:", error);
    alert("Hubo un problema al cocnetar con Supabase.");
    botonCargar.textContent = "Cargar Datos de Supabase"
    return;
  }
  
//Limpiar tabla si se presiona varias veces el boton
cuerpoTabla.innerHTML = "";

misDrones.forEach(drone => {
const fila = `
<tr>
<td style="border: 1px solid black; padding: 8px;">${drone.id}</td>
        <td style="border: 1px solid black; padding: 8px;">${drone.modelo}</td>
        <td style="border: 1px solid black; padding: 8px;">${drone.marca}</td>
        <td style="border: 1px solid black; padding: 8px;">$${drone.precio}</td>
        <td style="border: 1px solid black; padding: 8px;">${drone.camara}</td>
      </tr>
    `;

    cuerpoTabla.innerHTML += fila;
});

botonCargar.textContent = "Cargar Datos de Supabase";
}

botonCargar.addEventListener('click', cargarDrones)
