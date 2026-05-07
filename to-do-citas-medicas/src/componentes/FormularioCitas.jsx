import { useState } from 'react';

export const FormularioCitas = ({ onAgregar }) => {
  // Aquí es donde vive "nuevaCita", protegida para no chocar con App.jsx
  const [form, setForm] = useState({ paciente: '', especialidad: '', fecha: '', hora: '' });

  const enviar = (e) => {
    e.preventDefault();
    onAgregar(form); // Envía los datos a App.jsx
    setForm({ paciente: '', especialidad: '', fecha: '', hora: '' }); // Limpia
  };

  return (
    <section className="mb-10">
      <form 
        onSubmit={enviar} 
        className="bg-white p-6 rounded-xl shadow-lg border border-gray-200"
      >
        <h2 className="text-xl font-bold text-gray-700 mb-4 border-b pb-2">Agendar Nueva Cita</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Campo: Paciente */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">Nombre del Paciente</label>
            <input 
              type="text"
              placeholder="Ej. Juan Pérez"
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={form.paciente}
              onChange={(e) => setForm({...form, paciente: e.target.value})}
              required
            />
          </div>

          {/* Campo: Especialidad */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">Especialidad</label>
            <input 
              type="text"
              placeholder="Ej. Cardiología"
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={form.especialidad}
              onChange={(e) => setForm({...form, especialidad: e.target.value})}
              required
            />
          </div>

          {/* Campo: Fecha */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">Fecha de la Cita</label>
            <input 
              type="date"
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={form.fecha}
              onChange={(e) => setForm({...form, fecha: e.target.value})}
              required
            />
          </div>

          {/* Campo: Hora */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">Hora de la Cita</label>
            <input 
              type="time"
              className="border border-gray-300 p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              value={form.hora}
              onChange={(e) => setForm({...form, hora: e.target.value})}
              required
            />
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-md transition duration-300 transform active:scale-95"
        >
          ➕ Agendar Cita
        </button>
      </form>
    </section>
  );
};