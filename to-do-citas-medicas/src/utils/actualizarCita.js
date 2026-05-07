export const actualizarCita = (listaActual, id) => {
  return listaActual.map(cita =>
    cita.id === id ? { ...cita, completada: !cita.completada } : cita
  );
};