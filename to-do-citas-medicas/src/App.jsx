import { useState, useEffect } from 'react';
import { agregarCita } from './utils/agregarCita';
import { eliminarCita } from './utils/eliminarCita';
import { actualizarCita } from './utils/actualizarCita';
import { FormularioCitas } from './componentes/FormularioCitas'

function App() {
  const [citas, setCitas] = useState([]);
  const [error, setError] = useState(null);

  // Efecto para obtener las citas del backend al cargar
  useEffect(() => {
    // Definimos la función asíncrona dentro del efecto
    const obtenerCitas = async () => {
      try {
        console.log("Intentando conectar con el backend...");

        const respuesta = await fetch('http://localhost:3001/citas');

        // Si la respuesta no es 200 OK, lanzamos error
        if (!respuesta.ok) {
          throw new Error(`Error en el servidor: ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        console.log("Datos recibidos exitosamente:", datos);

        // Verificamos que 'datos' sea un array antes de guardarlo
        if (Array.isArray(datos)) {
          setCitas(datos);
        } else {
          console.error("El backend no envió un array, envió:", datos);
        }

      } catch (error) {
        console.error("Hubo un problema con el fetch:", error.message);
        setError("No se pudieron cargar las citas. ¿Está el backend encendido?");
      }
    };

    obtenerCitas();
  }, []);

  //Agregar una nueva cita
  const handleAgregar = (datosFormulario) => {
    const resultado = agregarCita(citas, datosFormulario);
    setCitas(resultado);
  };

  //Eliminar una cita
  const handleEliminar = (id) => {
    const resultado = eliminarCita(citas, id);
    setCitas(resultado);
  };

  //Actualizar una cita existente
  const handleActualizar = (id) => {
    const resultado = actualizarCita(citas, id);
    setCitas(resultado);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-5xl mx-auto">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-gray-800">Hospital Central</h1>
            <p className="text-gray-500">Gestión de Citas Médicas</p>
          </header>

          <FormularioCitas onAgregar={handleAgregar} />

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {citas.map((cita) => (
              <article
                key={cita.id}
                className={`p-5 rounded-xl shadow-sm border-l-8 transition-all ${cita.completada ? 'bg-green-50 border-green-500 opacity-75' : 'bg-white border-blue-500'
                  }`}
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-800 uppercase tracking-tight">{cita.paciente}</h3>
                  <p className="text-blue-600 font-medium">{cita.especialidad}</p>
                </div>

                <div className="text-sm text-gray-600 mb-6">
                  <p>📅 {cita.fecha}</p>
                  <p>⏰ {cita.hora}</p>
                </div>

                <div className="flex justify-between border-t pt-4">
                  <button
                    onClick={() => handleActualizar(cita.id)}
                    className={`text-sm font-bold px-3 py-1 rounded ${cita.completada ? 'bg-gray-200 text-gray-700' : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                  >
                    {cita.completada ? "Reabrir" : "Finalizar"}
                  </button>

                  <button
                    onClick={() => handleEliminar(cita.id)}
                    className="text-sm font-bold px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
    </>
  )
}

export default App
