# 🪐 Nexus PM Studio

![Tauri](https://img.shields.io/badge/Tauri-FFC131?style=for-the-badge&logo=tauri&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**Nexus PM Studio** es una aplicación de escritorio nativa, de alto rendimiento y ultraligera, diseñada para la gestión avanzada de proyectos. Construida con un enfoque estricto en la Arquitectura Limpia (Clean Architecture), separa la compleja lógica matemática de la interfaz de usuario para ofrecer una experiencia fluida e instantánea.

## ✨ Características Principales

* **Motor Matemático PERT/CPM Custom:** Algoritmo propio de resolución topológica que calcula Tiempos Tempranos (ES/EF), Tiempos Tardíos (LS/LF), Holguras (Slack) y la Ruta Crítica en milisegundos.
* **Red Topológica Interactiva:** Visualización dinámica de nodos generada con React Flow, destacando visualmente la ruta crítica y las dependencias estructurales.
* **Gantt Chart de Alto Rendimiento:** Motor de renderizado SVG declarativo construido desde cero. Dibuja la línea de tiempo, las duraciones y los márgenes de holgura con precisión a nivel de píxel.
* **Persistencia Nativa (Rust):** Comunicación IPC de bajo nivel mediante `rfd` (Rust File Dialog) para guardar y cargar proyectos localmente utilizando la extensión personalizada `.nxp`.
* **Binario Ultraligero:** Al utilizar Tauri y Rust en lugar de Electron, la aplicación consume una fracción de la memoria RAM y pesa menos de 15 MB compilada.