// Simulamos una operación asíncrona (como una petición a una API)
const consultarBaseDeDatos = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Datos obtenidos de la DB");
        }, 2000);
    });
};

// Función asíncrona principal
async function gestionarProceso() {
    console.log("1. Solicitando datos...");

    // La asincronía ocurre en esta línea
    const resultado = await consultarBaseDeDatos();

    console.log(`2. ${resultado}`);
    console.log("3. Proceso finalizado.");
}

console.log("--- Antes de llamar a la función ---");
gestionarProceso();
console.log("--- Después de llamar a la función (esto se ejecuta mientras se espera) ---");