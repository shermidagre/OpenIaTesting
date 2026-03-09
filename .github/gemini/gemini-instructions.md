# Instrucciones para Asistentes de IA (Samuel AI - Tutor RAG)

Este documento proporciona el contexto y las directrices para trabajar en el proyecto **Samuel AI**.

## 1. Objetivo del Proyecto

Samuel AI es una "IA Personalizada para Estudiantes de DAM" basada en una arquitectura de microservicios. Su propósito no es solo responder dudas, sino actuar como un observatorio de aprendizaje, permitiendo a los profesores auditar cómo interactúan los alumnos con la IA.

## 2. Pila Tecnológica (Tech Stack)

- **Frontend:** React (Vite) + Tailwind CSS + Zustand (Clean Architecture).
- **Backend Ingestor:** Python + FastAPI + LangChain + ChromaDB (Procesamiento de PDFs).
- **Backend Orquestador:** Python + FastAPI + Google Gemini API + MongoDB (Cerebro y Persistencia).
- **Infraestructura:** Docker Compose para orquestación de microservicios.
- **Base de Datos Vectorial:** ChromaDB.
- **Base de Datos NoSQL:** MongoDB (Historial de chats).

## 3. Arquitectura y Patrones de Diseño

- **Arquitectura de Microservicios:** Servicios independientes comunicados vía REST.
- **Frontend (Capas):**
    - `Presentation`: Componentes de UI y páginas.
    - `Application`: Gestión de estado (Zustand).
    - `Domain`: Interfaces y tipos de TypeScript.
    - `Infrastructure`: Servicios de API (Axios).
- **Backend (Google Style):**
    - Sigue el estándar de Docstrings de Google para Python.
    - Separación de responsabilidades en `services/`, `models/` y `api/`.

## 4. Estilo y Convenciones de Código

- **Python:** PEP 8, tipado estático con `typing`, Docstrings claros.
- **TypeScript:** Uso estricto de interfaces, evitar `any`, componentes funcionales con Hooks.
- **Nomenclatura:**
    - Servicios: `nombre_service.py`
    - Componentes: `PascalCase.tsx`
    - Variables/Funciones: `snake_case` en Python, `camelCase` en TS.

## 5. Directrices de Contribución

### Flujo de Git
- `main`: Código estable.
- `feature/`: Nuevas funcionalidades (ej. integración Canvas).
- `fix/`: Corrección de errores.

### IA Responsable
- Todas las respuestas de la IA deben estar "grounded" (basadas) en el contexto de los PDFs.
- El sistema debe citar siempre la fuente y la página.
