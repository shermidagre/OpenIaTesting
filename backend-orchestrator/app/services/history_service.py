from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime

class HistoryService:
    """
    Servicio para persistir conversaciones en MongoDB.
    Permite el seguimiento de dudas de alumnos para el Rol de Profesor.
    """
    def __init__(self):
        mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017")
        self.client = AsyncIOMotorClient(mongo_uri)
        self.db = self.client.samuel_rag_db
        self.collection = self.db.conversations

    async def save_message(self, conversation_id: str, student_name: str, subject: str, role: str, content: str):
        """
        Guarda o actualiza una conversación.
        """
        message = {
            "role": role,
            "content": content,
            "timestamp": datetime.now()
        }
        
        await self.collection.update_one(
            {"id": conversation_id},
            {
                "$set": {
                    "studentName": student_name,
                    "subject": subject,
                    "lastUpdate": datetime.now()
                },
                "$push": {"messages": message}
            },
            upsert=True
        )

    async def get_all_conversations(self):
        """
        Retorna todas las conversaciones para la vista del Profesor.
        """
        cursor = self.collection.find({}).sort("lastUpdate", -1)
        conversations = []
        async for doc in cursor:
            doc["_id"] = str(doc["_id"]) # Convertir ObjectID a string para JSON
            conversations.append(doc)
        return conversations
