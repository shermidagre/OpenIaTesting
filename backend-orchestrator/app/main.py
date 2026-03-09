from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from app.services.retrieval_service import RetrievalService
from app.services.llm_service import LLMService
from app.services.history_service import HistoryService
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Samuel RAG - Orquestador con Persistencia")

# Configuración de CORS para el Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

retriever = RetrievalService()
llm = LLMService()
history = HistoryService()

class ChatRequest(BaseModel):
    query: str
    conversation_id: str
    student_name: str = "Alumno Anon"
    subject: str = "Programación"

@app.post("/api/v1/chat/ask")
async def ask(request: ChatRequest):
    try:
        # 1. Guardar pregunta del alumno
        await history.save_message(request.conversation_id, request.student_name, request.subject, "user", request.query)
        
        # 2. RAG: Recuperar contexto
        context, sources = retriever.get_context(request.query)
        
        # 3. Generar respuesta
        response = llm.generate_response(request.query, context)
        
        # 4. Guardar respuesta de la IA
        await history.save_message(request.conversation_id, request.student_name, request.subject, "assistant", response)
        
        return {"answer": response, "sources": sources}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/v1/teacher/conversations")
async def get_teacher_data():
    """Endpoint exclusivo para el dashboard del profesor."""
    return await history.get_all_conversations()
