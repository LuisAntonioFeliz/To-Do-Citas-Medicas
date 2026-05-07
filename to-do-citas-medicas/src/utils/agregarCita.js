export const agregarCita = (listaActual, datosNuevos) => {
  const nuevaCita = {
    ...datosNuevos,
    id: Date.now(), // Genera un ID único basado en el tiempo
    completada: false
  };
  
  return [...listaActual, nuevaCita];
};