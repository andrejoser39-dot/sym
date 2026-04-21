//ejemplo asincronico
console.log("1. Inicio del proceso");

// El programa se "congela" aquí hasta que el cálculo termine
function tareaPesada() {
    // Simulamos un bucle largo que bloquea la ejecución
    for(let i = 0; i < 1000000000; i++) {}
    return "Resultado listo";
}

const resultado = tareaPesada(); 
console.log(`2. ${resultado}`); // Esto solo se ejecuta después de que tareaPesada termine

console.log("3. Fin del proceso");

