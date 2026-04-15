const ENDPOINT = "api/libros.php";

const indicadorEstado   = document.getElementById("indicador-estado");
const textoEstado       = document.getElementById("texto-estado");
const horaActualizacion = document.getElementById("hora-actualizacion");
const panelCargando     = document.getElementById("panel-cargando");
const panelError        = document.getElementById("panel-error");
const panelTabla        = document.getElementById("panel-tabla");
const mensajeError      = document.getElementById("mensaje-error");
const filasTabla        = document.getElementById("filas-tabla");
const totalRegistros    = document.getElementById("total-registros");

function cambiarEstadoUI(estado) {

    panelCargando.style.display = "none";
    panelError.style.display = "none";
    panelTabla.style.display = "none";

    if (estado === "cargando") {
        indicadorEstado.className = "indicador-estado loading";
        textoEstado.textContent = "Conectando...";
        panelCargando.style.display = "flex";
    }

    if (estado === "ok") {
        indicadorEstado.className = "indicador-estado ok";
        textoEstado.textContent = "Conectado";
        panelTabla.style.display = "block";

        horaActualizacion.textContent =
            "Última actualización: " +
            new Date().toLocaleTimeString('es-ES', {
                hour: 'numeric',
                minute: 'numeric',
                hour12: true
            });
    }

    if (estado === "error") {
        indicadorEstado.className = "indicador-estado error";
        textoEstado.textContent = "Error";
        panelError.style.display = "flex";
    }
}

function renderizarRegistros(data) {

    filasTabla.innerHTML = "";

    if (data.length === 0) {
        filasTabla.innerHTML = `
            <tr>
                <td colspan="3">No hay libros registrados</td>
            </tr>
        `;
        return;
    }

    data.forEach((item) => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${item.id}</td>
            <td>${item.titulo}</td>
            <td>${item.autor}</td>
        `;

        filasTabla.appendChild(fila);
    });

    totalRegistros.textContent = data.length + " libros";
}

function consultarAPI() {

    cambiarEstadoUI("cargando");

    fetch(ENDPOINT)
        .then(res => res.json())
        .then(data => {
            renderizarRegistros(data);
            cambiarEstadoUI("ok");
        })
        .catch(() => {
            mensajeError.textContent = "Error al cargar API";
            cambiarEstadoUI("error");
        });
}

consultarAPI();

// 🔥 IMPORTANTE PARA OTROS ARCHIVOS
window.consultarAPI = consultarAPI;