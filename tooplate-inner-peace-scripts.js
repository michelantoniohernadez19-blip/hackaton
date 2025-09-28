// Mapea los nombres de los tabs a las rutas exactas de Node.js
const apiEndpointMap = {
    'Usuarios': 'usuarios',
    'Sectores': 'sectores',
    'Productos': 'productos',
    'Insumos': 'insumos',
    'Formulaciones': 'formulaciones'
};

// Función para mostrar tab
function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    const buttons = document.querySelectorAll('.tab-btn');

    tabs.forEach(tab => tab.classList.remove('active'));
    buttons.forEach(btn => btn.classList.remove('active'));

    document.getElementById(tabName).classList.add('active');
    buttons.forEach(btn => {
        if (btn.textContent === tabName) btn.classList.add('active');
    });

    loadTabData(tabName);
}

// Función para cargar datos de un tab
async function loadTabData(tabName) {
    const container = document.getElementById(tabName);
    container.innerHTML = `<p>Cargando ${tabName}...</p>`;

    const endpoint = apiEndpointMap[tabName];
    if (!endpoint) {
        container.innerHTML = `<p>Error: Tab no encontrado</p>`;
        return;
    }

    try {
        const response = await fetch(`/api/${endpoint}`);
        if (!response.ok) throw new Error(`HTTP ${response.status} - ${response.statusText}`);
        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
            container.innerHTML = `<p>No hay datos disponibles en ${tabName}</p>`;
            return;
        }

        // Construye tabla
        let table = '<table class="data-table"><thead><tr>';
        Object.keys(data[0]).forEach(key => {
            table += `<th>${key}</th>`;
        });
        table += '</tr></thead><tbody>';

        data.forEach(row => {
            table += '<tr>';
            Object.values(row).forEach(val => {
                table += `<td>${val}</td>`;
            });
            table += '</tr>';
        });

        table += '</tbody></table>';
        container.innerHTML = table;

    } catch (err) {
        container.innerHTML = `<p style="color:red;">Error al cargar ${tabName}: ${err.message}</p>`;
    }
}

// Inicializar el tab activo al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    showTab('Usuarios');
});


