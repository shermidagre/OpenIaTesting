Actúa como un Arquitecto de Software Senior y Lead Fullstack. Mi nombre es Samuel y soy estudiante de DAM. Vamos a inicializar un proyecto de estudio personal basado en RAG (Retrieval-Augmented Generation).

### OBJETIVO
Construir una "IA Personalizada para Estudiantes" que ingeste PDFs y datos de Canvas LMS para responder preguntas con contexto específico, manteniendo un "sello personal" en las respuestas.

### ARQUITECTURA TÉCNICA REQUERIDA
1. Frontend (React + Vite + Tailwind):
   - Estructura por capas: Presentation (UI), Application (Custom Hooks/Zustand), Domain (Interfaces/Types) e Infrastructure (API Services).
2. Backend 1 (Ingestor - Python/FastAPI):
   - Responsable de: Carga de PDFs, Text Splitting (RecursiveCharacterTextSplitter), generación de Embeddings y almacenamiento en Vector DB (ChromaDB o pgvector).
3. Backend 2 (Orquestador - Python/FastAPI):
   - Responsable de: Retrieval de contextos, construcción de Prompts con "Personalidad de Samuel" y conexión con LLM (OpenAI/Ollama).
4. Integración: Servicio de sincronización con la API de Canvas LMS.

### TAREAS SOLICITADAS
1. ESTRUCTURA DE DIRECTORIOS: Genera un árbol de directorios detallado para un Monorepo que separe claramente los tres servicios principales.
2. CONTRATOS DE API: Define en formato JSON los endpoints principales: `/upload-pdf`, `/sync-canvas` y `/ask` (este último debe soportar streaming).
3. ESTÁNDAR DE DOCUMENTACIÓN (OBLIGATORIO): 
   - Genera una plantilla de README.md principal para la raíz.
   - Genera plantillas de README.md específicos para cada carpeta de servicio (/frontend, /backend-ingestor, /backend-orchestrator).
   - El código debe seguir estándares de documentación: JSDoc para React/TS y Docstrings (Google Style) para Python.
4. DEFINICIÓN DEL "SELLO PERSONAL": Redacta un System Prompt base que asegure que la IA actúe como un tutor personal para un alumno de DAM, citando fuentes y páginas.

### RESTRICCIÓN DE SALIDA
Dame primero el mapa de archivos completo y luego los puntos clave de configuración de cada capa. No escribas todo el código de una vez, enfócate en la arquitectura, los tipos de datos y la documentación inicial para que yo pueda empezar a picar código de forma ordenada.