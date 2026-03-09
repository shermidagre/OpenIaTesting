import chromadb
from chromadb.utils import embedding_functions
import os

class VectorStoreService:
    def __init__(self):
        host = os.getenv("CHROMA_HOST", "chromadb")
        port = int(os.getenv("CHROMA_PORT", 8000))
        self.client = chromadb.HttpClient(host=host, port=port)
        self.embed_fn = embedding_functions.DefaultEmbeddingFunction()
    def add_documents(self, collection_name, documents):
        collection = self.client.get_or_create_collection(name=collection_name, embedding_function=self.embed_fn)
        ids = [f"id_{i}_{documents[0].metadata['source_file']}" for i in range(len(documents))]
        texts = [doc.page_content for doc in documents]
        metadatas = [doc.metadata for doc in documents]
        collection.add(documents=texts, metadatas=metadatas, ids=ids)
