# 🤖 Samuel AI - Tutor Personal DAM (RAG)

Proyecto de estudio personal para ingestión de PDFs y consultas con IA utilizando el contexto de Canvas LMS.

## 🚀 Inicio Rápido

1. **Tokens**: Sigue las guías en la carpeta `/tokens`.
2. **Configuración**: Crea un archivo `.env` basado en `.env.example`.
3. **Despliegue**:
   ```bash
   docker-compose up --build
   ```

## 📂 Estructura
- `/backend-ingestor`: Procesamiento de PDFs y ChromaDB.
- `/backend-orchestrator`: Lógica de IA (OpenAI) y personalidad.
- `/frontend`: Interfaz de chat en React.

## 🛡 Seguridad
- No compartas tu archivo `.env`.
- Los datos se vectorizan localmente, pero se envían a OpenAI para la respuesta.
