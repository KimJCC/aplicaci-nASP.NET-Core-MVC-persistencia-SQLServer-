const listaTareas = document.getElementById('lista-tareas');
const formTarea = document.getElementById('form-tarea');

// Consumir la API a través de la ruta relativa /api/tareas (manejada por el reverse proxy)
async function cargarTareas() {
    try {
        const res = await fetch('/api/tareas');
        const data = await res.json();
        listaTareas.innerHTML = '';
        data.forEach(t => {
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <span><strong>${t.titulo}</strong></span>
                <span class="badge bg-secondary rounded-pill">${new Date(t.fecha).toLocaleDateString()}</span>
            `;
            listaTareas.appendChild(li);
        });
    } catch (error) {
        console.error('Error al cargar tareas:', error);
    }
}

formTarea.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = document.getElementById('titulo').value;
    const fecha = document.getElementById('fecha').value;

    try {
        await fetch('/api/tareas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ titulo, fecha })
        });
        formTarea.reset();
        cargarTareas();
    } catch (error) {
        console.error('Error al guardar tarea:', error);
    }
});

cargarTareas();