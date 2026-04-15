document.getElementById("formulario-libro").addEventListener("submit", async function(e) {

    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const autor  = document.getElementById("autor").value;
    const mensaje = document.getElementById("mensaje-envio");

    try {
        const res = await fetch("api/libros.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ titulo, autor })
        });

        const data = await res.json();

        mensaje.textContent = data.mensaje;

        document.getElementById("formulario-libro").reset();

        // refrescar tabla
        window.consultarAPI();

    } catch (error) {
        mensaje.textContent = "Error al enviar";
    }
});