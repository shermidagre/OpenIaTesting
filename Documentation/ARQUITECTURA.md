# Documento de Arquitectura del Sistema (SAD)

## 1. Visión General
El sistema implementa una arquitectura de **Microservicios Orquestados** mediante contenedores Docker, optimizada para el procesamiento de lenguaje natural bajo el patrón **RAG (Retrieval-Augmented Generation)**.

## 2. Stack Tecnológico
- **Frontend**: React.js 18 + Vite + Tailwind CSS (SPA de alto rendimiento).
- **API Orchestrator**: FastAPI (Python) - Gestión de lógica de negocio y persistencia NoSQL.
- **Data Ingestor**: FastAPI (Python) - Procesamiento asíncrono de documentos PDF.
- **Vector Database**: ChromaDB (Almacenamiento de embeddings semánticos).
- **NoSQL Database**: MongoDB (Persistencia de trazas de auditoría y conversaciones).
- **LLM Engine**: Google Gemini 1.5 Flash (Inferencia generativa de baja latencia).

## 3. Flujo de Datos RAG (Pipeline)
1. **Ingestión**: Segmentación de texto (Chunking) con solapamiento (Overlap) para preservar el contexto.
2. **Vectorización**: Generación de embeddings mediante modelos de Sentence-Transformers.
3. **Recuperación (Retrieval)**: Consulta de similitud coseno en ChromaDB filtrada por roles (Profesor/Alumno).
4. **Generación**: Inyección de contexto en el System Prompt de Gemini para evitar alucinaciones.

## 4. Diagrama de Red Interna (Docker)
Los servicios se comunican a través de una red virtual privada (Default Bridge), exponiendo únicamente los puertos necesarios para la interacción humana (Frontend y Orchestrator).
