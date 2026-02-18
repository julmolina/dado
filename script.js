document.addEventListener("DOMContentLoaded", function () {
    const canvas = document.getElementById("dadoCanvas");
    const ctx = canvas.getContext("2d");
    const boton = document.getElementById("mostrarDado");

    function obtenerNumeroAleatorio() {
        return Math.floor(Math.random() * 6) + 1; // Número aleatorio entre 1 y 6
    }

    function dibujarDado(numero) {
        const size = 200; // Tamaño del dado
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        // Limpiar canvas antes de dibujar
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Dibujar el cuadrado del dado
        ctx.fillStyle = "white";
        ctx.fillRect(centerX - size / 2, centerY - size / 2, size, size);

        // Dibujar el borde del dado
        ctx.strokeStyle = "black";
        ctx.lineWidth = 5;
        ctx.strokeRect(centerX - size / 2, centerY - size / 2, size, size);

        // Dibujar los puntos según el número aleatorio
        ctx.fillStyle = "black";
        const radio = 25;

        // Coordenadas de los puntos
        const posiciones = {
            1: [[centerX, centerY]], // Centro
            2: [[centerX - 50, centerY - 50], [centerX + 50, centerY + 50]], // Diagonal
            3: [[centerX - 50, centerY - 50], [centerX, centerY], [centerX + 50, centerY + 50]], // Diagonal + Centro
            4: [[centerX - 50, centerY - 50], [centerX + 50, centerY - 50], [centerX - 50, centerY + 50], [centerX + 50, centerY + 50]], // Esquinas
            5: [[centerX - 50, centerY - 50], [centerX + 50, centerY - 50], [centerX, centerY], [centerX - 50, centerY + 50], [centerX + 50, centerY + 50]], // Esquinas + Centro
            6: [[centerX - 50, centerY - 60], [centerX - 50, centerY], [centerX - 50, centerY + 60], [centerX + 50, centerY], [centerX + 50, centerY + 60], [centerX + 50, centerY - 60]] // Tres pares verticales
        };

        // Dibujar los puntos del dado
        posiciones[numero].forEach(([x, y]) => {
            ctx.beginPath();
            ctx.arc(x, y, radio, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    // Evento del botón para lanzar el dado
    boton.addEventListener("click", function () {
        const numeroAleatorio = obtenerNumeroAleatorio();
        dibujarDado(numeroAleatorio);
    });
});
