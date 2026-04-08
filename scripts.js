function generarTablas() {
    const inicio = parseInt(document.getElementById('inicio').value);
    const fin = parseInt(document.getElementById('fin').value);
    const resultado = document.getElementById('resultado');

    // Validaciones
    if (isNaN(inicio) || isNaN(fin) || inicio < 1 || fin < 1) {
        alert("Por favor ingresa números válidos (mayores o iguales a 1)");
        return;
    }

    if (inicio > fin) {
        alert("La tabla inicial no puede ser mayor que la tabla final");
        return;
    }

    if (fin - inicio > 20) {
        if (!confirm("Vas a generar muchas tablas. ¿Deseas continuar?")) {
            return;
        }
    }

    resultado.innerHTML = '';

    let html = '';

    for (let tabla = inicio; tabla <= fin; tabla++) {
        html += `
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="tabla-multiplicar">
                    <h5>Tabla del ${tabla}</h5>
                    <div class="multiplicaciones">`;

        for (let i = 1; i <= 10; i++) {
            html += `
                <div class="multiplicacion">
                    <span>${tabla} × ${i}</span>
                    <strong>= ${tabla * i}</strong>
                </div>`;
        }

        html += `
                    </div>
                </div>
            </div>`;
    }

    resultado.innerHTML = html;
}

// Generar las tablas automáticamente al cargar la página (ejemplo 3 a 5)
window.onload = () => {
    generarTablas();
};
