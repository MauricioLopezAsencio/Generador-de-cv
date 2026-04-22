# Plan — Generador de CV (Angular)

App standalone en Angular que permite generar y descargar un CV en PDF sin necesidad de backend.

---

## Tareas

### 1. Setup del proyecto Angular
- [x] Crear nuevo proyecto Angular en subcarpeta `cv-generator/`
- [x] Instalar dependencias: Angular Material (UI), `jsPDF` + `html2canvas` (exportar PDF)

### 2. Definir modelos de datos
- [x] Interfaces TypeScript para cada sección del CV:
  - `PersonalInfo`
  - `Experience`
  - `Education`es
  - `Skill`
  - `Language`
  - `Certification`

### 3. Formulario por secciones (stepper)
- [x] Información personal: nombre, email, teléfono, LinkedIn, ciudad, foto
- [x] Perfil / resumen profesional
- [x] Experiencia laboral (agregar/eliminar entradas dinámicamente)
- [x] Educación (agregar/eliminar entradas dinámicamente)
- [x] Habilidades (con nivel: básico, intermedio, avanzado)
- [x] Idiomas
- [x] Certificaciones / cursos (opcional)

### 4. Vista previa en tiempo real
- [x] Panel lateral que refleja el CV actualizado conforme el usuario llena el formulario

### 5. Plantillas de diseño
- [x] Plantilla clásica
- [x] Plantilla moderna
- [x] El usuario puede cambiar de plantilla sin perder sus datos

### 6. Exportar a PDF
- [x] Botón "Descargar CV" que genera un PDF de alta calidad listo para enviar

### 7. UX / Pulido final
- [x] Navegación fluida entre secciones
- [x] Validaciones y mensajes de error
- [x] Diseño responsive
- [x] Persistencia en `localStorage` (opcional — no perder datos al recargar)
