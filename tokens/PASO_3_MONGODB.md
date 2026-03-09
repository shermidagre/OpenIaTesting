# 🍃 Configuración de MongoDB para Samuel RAG

Para este proyecto, hemos configurado MongoDB como un **microservicio en Docker**. Esto significa que no necesitas tenerlo instalado en tu Windows para que el proyecto funcione, aunque ya lo tengas.

## 🛠️ Cómo funciona en el proyecto
1. **Docker Compose**: Levanta una imagen oficial de `mongo:latest`.
2. **Puerto**: Se expone en el `27017` (el estándar).
3. **Persistencia**: Los datos se guardan en la carpeta `backend-orchestrator/mongo_data` de tu proyecto. **Si borras esa carpeta, se borran los chats.**

## 🔍 Cómo ver los datos (Visualización)
Si quieres ver qué hay dentro de la base de datos desde fuera de Docker:

1. **MongoDB Compass**:
   - Abre MongoDB Compass en tu portátil.
   - Conéctate a: `mongodb://localhost:27017`.
   - Verás una base de datos llamada `samuel_rag_db` y una colección `conversations`.

2. **Terminal de Docker**:
   ```bash
   docker exec -it samuel-mongodb mongosh
   ```

## 📝 Estructura del Documento (JSON)
Cada chat se guarda así para que el profesor pueda auditarlo:
```json
{
  "id": "uuid-de-la-sesion",
  "studentName": "Nombre del Alumno",
  "subject": "Programación",
  "lastUpdate": "ISO Date",
  "messages": [
    { "role": "user", "content": "¿Qué es un bucle?", "timestamp": "..." },
    { "role": "assistant", "content": "Un bucle es...", "timestamp": "..." }
  ]
}
```
