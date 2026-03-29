import { createClient } from '@supabase/supabase-js'


const supabaseUrl = 'https://zhxprnreehtqmmcppquj.supabase.co'
const supabaseKey = 'sb_publishable_NF3AKp5xXF8DK9SiDLQq4w_MkFl0ft9'
const supabase = createClient(supabaseUrl, supabaseKey)

const formulario = document.querySelector('#formulario-drones');
const cuerpoTabla = document.querySelector('#cuerpo-tabla');
const inputIdHidden = document.querySelector('#drone-id');
const btnCargar = document.querySelector('#btn-cargar');
const tituloForm = document.querySelector('#titulo-formulario');
const btnCancelar = document.querySelector('#btn-cancelar');

async function cargarDrones() {
    const { data, error } = await supabase.from('Drone').select('*').order('id', { ascending: true });
    if (error) return;
    cuerpoTabla.innerHTML = "";
    data.forEach(drone => {
        cuerpoTabla.innerHTML += `
            <tr>
                <td style="border: 1px solid black; padding: 10px;">${drone.id}</td>
                <td style="border: 1px solid black; padding: 10px;">${drone.modelo}</td>
                <td style="border: 1px solid black; padding: 10px;">${drone.marca}</td>
                <td style="border: 1px solid black; padding: 10px;">${drone.precio}</td>
                <td style="border: 1px solid black; padding: 10px;">${drone.camara}</td>
                <td style="border: 1px solid black; padding: 10px;">
                    <button class="btn-editar" data-id="${drone.id}">Editar</button>
                    <button class="btn-eliminar" data-id="${drone.id}">Eliminar</button>
                </td>
            </tr>`;
    });
}

formulario.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = inputIdHidden.value;
    const info = {
        modelo: document.querySelector('#modelo').value,
        marca: document.querySelector('#marca').value,
        precio: document.querySelector('#precio').value,
        camara: document.querySelector('#camara').value
    };

    if (id) {
        await supabase.from('Drone').update(info).eq('id', id);
    } else {
        await supabase.from('Drone').insert([info]);
    }

    formulario.reset();
    inputIdHidden.value = "";
    tituloForm.innerText = "Agregar Drone";
    btnCancelar.style.display = "none";
    cargarDrones();
});

cuerpoTabla.addEventListener('click', async (e) => {
    const id = e.target.getAttribute('data-id');
    if (e.target.classList.contains('btn-eliminar')) {
        if (confirm("¿Eliminar registro?")) {
            await supabase.from('Drone').delete().eq('id', id);
            cargarDrones();
        }
    }
    if (e.target.classList.contains('btn-editar')) {
        const { data } = await supabase.from('Drone').select('*').eq('id', id).single();
        document.querySelector('#modelo').value = data.modelo;
        document.querySelector('#marca').value = data.marca;
        document.querySelector('#precio').value = data.precio;
        document.querySelector('#camara').value = data.camara;
        inputIdHidden.value = data.id;
        tituloForm.innerText = "Editando Drone #" + data.id;
        btnCancelar.style.display = "inline";
    }
});

btnCancelar.addEventListener('click', () => {
    formulario.reset();
    inputIdHidden.value = "";
    tituloForm.innerText = "Agregar Drone";
    btnCancelar.style.display = "none";
});

btnCargar.addEventListener('click', cargarDrones);
cargarDrones();