# Gestión de Riesgos y Mitigación

A continuación, se presenta la matriz de riesgos identificados para la implementación del proyecto en un entorno de producción educativa.

| Categoría | Riesgo Identificado | Probabilidad | Impacto | Estrategia de Mitigación |
| :--- | :--- | :--- | :--- | :--- |
| **Seguridad** | Exposición de API Keys de Gemini en el Frontend | Baja | Crítico | Implementación de Proxy en el Orchestrator; el cliente nunca ve la Key. |
| **Privacidad** | Fuga de datos sensibles en documentos PDF | Media | Alta | Procesamiento local de vectores y filtrado de metadatos de usuario. |
| **Técnico** | Alucinaciones del LLM en conceptos técnicos complejos | Media | Media | Uso de RAG estricto y limitación de la temperatura del modelo a 0.7. |
| **Pedagógico** | Dependencia excesiva del alumno hacia la IA | Alta | Media | El profesor audita los chats para identificar la falta de pensamiento crítico. |
| **Operativo** | Agotamiento de cuotas de la API de Google | Baja | Baja | Implementación de límites de tasa (Rate Limiting) por usuario en el backend. |
| **Datos** | Colisión de contextos entre asignaturas | Baja | Media | Filtrado estricto por metadatos (Subject ID) en las consultas vectoriales. |

## Conclusión de Riesgos
La arquitectura actual minimiza los riesgos técnicos mediante el aislamiento de servicios. El mayor riesgo es de naturaleza **pedagógica**, el cual se mitiga mediante el Panel de Auditoría para el profesorado, convirtiendo la IA en un objeto de estudio y no solo en una herramienta de consulta.
