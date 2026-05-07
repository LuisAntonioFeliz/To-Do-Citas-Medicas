# 🏥 Sistema de Gestión de Citas Médicas

Proyecto Full-Stack desarrollado como prueba técnica. Permite agendar, visualizar, actualizar y eliminar citas médicas.

## 🚀 Tecnologías utilizadas
- **Frontend:** 
    - **React.js:** Este se eligió por su capacidad de manejar el estado de forma eficiente mediante un flujo de datos unidireccional. El uso de hooks (useState, useEffect) permitió que la interfaz reaccionara instantáneamente a las acciones del usuario (borrar, actualizar) sin recargar la página.

    - **Tailwind CSS (vía CDN):** Se optó por Tailwind para acelerar el proceso de diseño sin añadir la sobrecarga de configurar un entorno de compilación complejo para una prueba técnica. Esto permitió crear una interfaz responsiva y profesional en tiempo récord utilizando clases utilitarias. Decidí usar el CDN para mantener el proyecto ligero y cumplir con los tiempos de entrega, priorizando la funcionalidad del CRUD y la arquitectura modular, sin sacrificar una apariencia profesional y moderna.

- **Backend:** 
    - **Node.js:** Express es el estándar de facto para construir APIs rápidas en JavaScript. Se utilizó para simular un servidor de producción que gestiona peticiones HTTP, permitiendo separar la lógica de negocio del frontend.

    - **Express:** En lugar de saturar los componentes de React con funciones de manipulación de datos, se extrajo la lógica (Agregar, Eliminar, Actualizar) a archivos independientes en una carpeta /utils, dando como beneficio, facilitar las pruebas utilitarias permitiendo que el código sea más legible y fácil de mantener.

- **Arquitectura:** Lógica modularizada en archivos independientes (utils).

## Persistencia del Mock Data (Simulación)
-**Justificación:** Se implementó una arquitectura basada en un archivo citas.js que actúa como fuente de verdad.

## 🛠️ Instalación y Uso

1. **Clonar el repo:** `git clone https://github.com/LuisAntonioFeliz/To-Do-Citas-Medicas`
2. **Backend:**
   - Entrar a `/backend`
   - Instalar dependencias: `npm install`
   - Ejecutar: `node apiCitas.js` (Puerto 3001)
3. **Frontend:**
   - Instalar dependencias: `npm install`
   - Ejecutar: `npm run dev`

## 📝 Notas del desarrollador
Actualmente, el sistema utiliza un **Mock de datos** para asegurar la estabilidad durante la evaluación.# To-Do-Citas-Medicas
