//ejemplo asincronico
console.log("1. Inicio del proceso");

// setTimeout es asincrónico: programa una tarea para después, pero no detiene el flujo
setTimeout(() => {
    console.log("2. Tarea pesada completada (ejecución diferida)");
}, 2000); // Espera 2 segundos en segundo plano

console.log("3. Fin del proceso"); // Esto se imprime inmediatamente después del 1