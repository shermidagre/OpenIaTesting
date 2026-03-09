# Diagramas de Ingeniería - Samuel AI

Este documento contiene la representación visual de la estructura y el comportamiento del sistema para su defensa técnica.

## 1. Diagrama de Arquitectura (Arquitectura de Microservicios RAG)

```mermaid
graph TD
    subgraph Frontend_Layer [Capa de Presentación]
        UI[React + Vite + Tailwind]
        Store[Zustand State Management]
    end

    subgraph Logic_Layer [Capa de Orquestación]
        ORCH[Orchestrator - FastAPI]
        HIST[History Service - MongoDB]
        LLM[LLM Service - Gemini 1.5]
    end

    subgraph Data_Layer [Capa de Ingesta]
        ING[Ingestor - FastAPI]
        PROC[PDF Processor - LangChain]
        VEC[Vector Store - ChromaDB]
    end

    UI <--> Store
    Store <--> ORCH
    ORCH <--> HIST
    ORCH <--> LLM
    ORCH <--> VEC
    ING <--> PROC
    PROC <--> VEC
```

## 2. Diagrama de Clases (Dominio y Servicios)

```mermaid
classDiagram
    class Message {
        +String id
        +String role
        +String content
        +DateTime timestamp
    }
    class Conversation {
        +String id
        +String studentName
        +String subject
        +List messages
        +DateTime lastUpdate
    }
    class PDFProcessor {
        +int chunk_size
        +int chunk_overlap
        +process(file_path, metadata)
    }
    class VectorStoreService {
        +HttpClient client
        +add_documents(collection, docs)
    }
    class LLMService {
        +GenerativeModel model
        +generate_response(query, context)
    }
    class HistoryService {
        +AsyncIOMotorClient client
        +save_message(conv_id, role, content)
        +get_all_conversations()
    }

    Conversation "1" *-- "many" Message
    ORCH -- LLMService
    ORCH -- HistoryService
    ING -- PDFProcessor
    ING -- VectorStoreService
```

## 3. Diagrama de Casos de Uso (Interacción de Roles)

```mermaid
useCaseDiagram
    actor "Estudiante" as Alumno
    actor "Profesor" as Prof

    package "Samuel AI System" {
        usecase "Subir apuntes personales" as UC1
        usecase "Consultar dudas a la IA" as UC2
        usecase "Visualizar fuentes y páginas" as UC3
        usecase "Subir material oficial compartido" as UC4
        usecase "Auditar chats y analíticas" as UC5
    }

    Alumno --> UC1
    Alumno --> UC2
    Alumno --> UC3
    Prof --> UC4
    Prof --> UC5
    Prof --|> Alumno : "Hereda permisos de consulta"
```
