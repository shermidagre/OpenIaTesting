import chromadb
import os

class RetrievalService:
    def __init__(self):
        host = os.getenv("CHROMA_HOST", "chromadb")
        port = int(os.getenv("CHROMA_PORT", 8000))
        self.client = chromadb.HttpClient(host=host, port=port)

    def get_context(self, query: str, user_id: str):
        """
        Recupera los 5 fragmentos más relevantes de documentos compartidos Y personales.
        """
        collection = self.client.get_collection(name="estudiante_docs")
        
        # Filtro: (user_id == actual) OR (scope == shared)
        # ChromaDB usa sintaxis MongoDB para filtros
        results = collection.query(
            query_texts=[query],
            n_results=5,
            where={
                "$or": [
                    {"user_id": user_id},
                    {"scope": "shared"}
                ]
            }
        )
        
        context = "\n---\n".join(results['documents'][0])
        # Añadimos la fuente (si es personal o compartido) para la respuesta de la IA
        metadatas = results['metadatas'][0]
        return context, metadatas
