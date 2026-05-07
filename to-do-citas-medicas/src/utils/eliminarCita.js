export const eliminarCita = (listaActual, id) => {
  return listaActual.filter(cita => cita.id !== id);
};