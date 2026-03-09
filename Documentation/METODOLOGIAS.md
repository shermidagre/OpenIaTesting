# Metodologías de Desarrollo de Software

Este documento describe el marco metodológico empleado para la concepción y construcción del sistema **Samuel AI - Observatorio RAG**.

## 1. Arquitectura de Limpia (Clean Architecture)
El proyecto se rige por el principio de **Separación de Intereses (SoC)**, dividiendo la lógica en capas concéntricas para garantizar la independencia del marco de trabajo (Framework Independence):
- **Capa de Dominio**: Contiene las entidades y tipos básicos, independientes de servicios externos.
- **Capa de Aplicación**: Gestiona el flujo de datos y las reglas de negocio (Zustand Stores, Use Cases).
- **Capa de Infraestructura**: Implementa las comunicaciones externas (Axios, MongoDB, ChromaDB).
- **Capa de Presentación**: Interfaz de usuario reactiva basada en componentes atómicos.

## 2. Metodologías Ágiles e Iterativas
Se ha seguido un enfoque de **Desarrollo Basado en Características (FDD)**, permitiendo entregas incrementales:
- **Prototipado Rápido**: Validación de la viabilidad del motor RAG antes del desarrollo de la UI.
- **Ciclos de Retroalimentación**: Diseño preparado para la observación continua del comportamiento del usuario.

## 3. Estándares de Codificación
- **Backend**: Implementación de *Google Style Docstrings* en Python para garantizar la legibilidad y el mantenimiento.
- **Frontend**: Uso estricto de **TypeScript** para asegurar la integridad de los tipos de datos y minimizar errores en tiempo de ejecución.
- **Documentación de API**: Especificación basada en los principios de OpenAPI/Swagger.
