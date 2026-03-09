---
goal: 'Sincronización Automática con la API de Canvas LMS'
version: '1.0'
date_created: '2024-03-09'
status: 'Planned'
tags: ['feature', 'integration', 'canvas', 'automation']
---

# Introducción
![Estado: Planned](https://img.shields.io/badge/status-Planned-blue)

Implementación de un servicio de sincronización que permita al sistema descargar automáticamente los archivos PDF de los cursos de Canvas LMS e indexarlos en ChromaDB sin intervención manual del usuario.

## 1. Requisitos y Restricciones
- **REQ-001**: Uso de `Canvas API` mediante tokens de acceso aprobados.
- **REQ-002**: Filtrado por `course_id` para evitar la ingesta de material irrelevante.
- **CON-001**: Manejo de límites de tasa (Rate Limits) de la API de Canvas.

## 2. Pasos de Implementación

### Fase 1: Backend Integration (Orchestrator)
| Tarea | Descripción | Completado |
|-------|-------------|------------|
| TSK-001 | Implementar `CanvasService` en el orquestador para llamadas REST a Canvas. | ☐ |
| TSK-002 | Crear endpoint `/api/v1/canvas/sync` que reciba el token y la lista de cursos. | ☐ |
| TSK-003 | Lógica de descarga temporal de archivos y envío al `backend-ingestor`. | ☐ |

### Fase 2: UI (Frontend)
| Tarea | Descripción | Completado |
|-------|-------------|------------|
| TSK-004 | Crear modal de configuración de Canvas en el Sidebar. | ☐ |
| TSK-005 | Visualizador de estado de sincronización (progreso). | ☐ |

## 3. Archivos Afectados
- `backend-orchestrator/app/services/canvas_service.py` (Nuevo)
- `backend-orchestrator/app/main.py`
- `frontend/src/presentation/components/Sidebar.tsx`

## 4. Pruebas
- **TEST-001**: Verificación de conexión exitosa con el token de Canvas.
- **TEST-002**: Comprobación de que los archivos descargados se vectorizan correctamente en ChromaDB con `scope: shared`.
