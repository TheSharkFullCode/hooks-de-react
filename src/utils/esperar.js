// Simula una petición lenta al servidor: await esperar(1000)
export const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
