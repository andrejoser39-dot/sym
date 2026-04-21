function validarCompra(monto, callback) {
    console.log(`Iniciando validación por $${monto}...`);

    // Usamos setTimeout para simular la latencia de una conexión con el banco
    setTimeout(() => {
        const saldoDisponible = 500;
        const esAprobada = monto <= saldoDisponible;

        // El resultado (esAprobada) es procesado por el callback
        callback(esAprobada);
    }, 2000); // 2 segundos de espera
}

// Invocación: El "qué hacer" después de la validación está dentro del callback
validarCompra(150, (aprobado) => {
    if (aprobado) {
        console.log(" ¡Compra exitosa!");
    } else {
        console.log(" Fondos insuficientes.");
    }
});

console.log("--- El programa principal sigue ejecutándose mientras se valida ---");