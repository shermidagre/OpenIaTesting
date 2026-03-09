from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from app.services.pdf_processor import PDFProcessor
from app.services.vector_store import VectorStoreService
import os
import shutil
import uuid

app = FastAPI(title="Samuel RAG - Ingestor Pro")
pdf_processor = PDFProcessor()
vector_store = VectorStoreService()

@app.post("/api/v1/ingest/upload")
async def upload_pdf(
    file: UploadFile = File(...), 
    subject: str = Form(...), 
    user_id: str = Form(...),
    is_shared: bool = Form(False) # Nuevo: Indica si son apuntes del profesor
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Solo se permiten archivos PDF")
    
    temp_path = f"/tmp/{uuid.uuid4()}_{file.filename}"
    os.makedirs("/tmp", exist_ok=True)
    
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    try:
        # Metadatos críticos para el filtrado posterior
        metadata = {
            "source_file": file.filename, 
            "subject": subject, 
            "user_id": "shared" if is_shared else user_id,
            "scope": "shared" if is_shared else "personal"
        }
        
        chunks = pdf_processor.process(temp_path, metadata)
        vector_store.add_documents(collection_name="estudiante_docs", documents=chunks)
        
        return {
            "status": "success", 
            "filename": file.filename,
            "scope": metadata["scope"],
            "chunks": len(chunks)
        }
    finally:
        if os.path.exists(temp_path): os.remove(temp_path)
