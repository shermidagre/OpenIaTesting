---
goal: 'Dashboard de Analíticas de Iniciativa y Auditoría'
version: '1.0'
date_created: '2024-03-09'
status: 'Planned'
tags: ['feature', 'analytics', 'teacher-tools', 'ux']
---

# Introducción
![Estado: Planned](https://img.shields.io/badge/status-Planned-blue)

Desarrollo de una capa de inteligencia de negocio sobre MongoDB para que el profesor visualice no solo los mensajes, sino patrones de comportamiento: frecuencia de estudio, complejidad de las dudas y temas más consultados.

## 1. Requisitos y Restricciones
- **REQ-001**: Generación de un "Score de Iniciativa" basado en el número de preguntas únicas y uso de fuentes personales.
- **REQ-002**: Gráfico de "Temas Calientes" (FAQs automáticas) basado en palabras clave de los chats.
- **CON-001**: Privacidad: los datos analíticos deben ser anónimos hasta que el profesor decida auditar a un alumno específico.

## 2. Pasos de Implementación

### Fase 1: Backend Analytics
| Tarea | Descripción | Completado |
|-------|-------------|------------|
| TSK-001 | Crear agregaciones en MongoDB para contar mensajes por alumno/asignatura. | ☐ |
| TSK-002 | Endpoint `/api/v1/teacher/stats` para enviar datos procesados al frontend. | ☐ |

### Fase 2: Frontend Dashboard (Voz del Profesor)
| Tarea | Descripción | Completado |
|-------|-------------|------------|
| TSK-003 | Integrar `Recharts` o `Chart.js` para visualización de datos. | ☐ |
| TSK-004 | Modal de "Vista Detallada" para leer el chat completo con resaltado de fuentes. | ☐ |

## 3. Archivos Afectados
- `backend-orchestrator/app/services/history_service.py`
- `frontend/src/presentation/components/TeacherDashboard.tsx`
- `frontend/package.json` (Añadir librería de gráficos)

## 4. Pruebas
- **TEST-001**: Validar que el cálculo del Score de Iniciativa es consistente.
- **TEST-002**: Verificar que el profesor puede navegar desde el gráfico hasta el chat individual del alumno.
