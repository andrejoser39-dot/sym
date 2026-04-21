function realizarLogin(credencialesCorrectas) {
    return new Promise((resolve, reject) => {
        console.log("Procesando autenticación...");

        setTimeout(() => {
            if (credencialesCorrectas) {
                // Caso de éxito
                resolve("¡Bienvenido! Has accedido correctamente.");
            } else {
                // Caso de fallo: aquí usamos reject
                reject("Error: Usuario o contraseña incorrectos.");
            }
        }, 2000);
    });
}

// Consumo de la promesa
// Cambia 'false' a 'true' para probar el éxito
realizarLogin(false)
    .then((mensaje) => {
        console.log("Éxito:", mensaje);
    })
    .catch((error) => {
        // Aquí capturamos el error enviado por reject
        console.error("Fallo:", error);
    })
    .finally(() => {
        console.log("Operación de login finalizada.");
    });