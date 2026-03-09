# IA Responsable y Cumplimiento Normativo (GDPR/AI Act)

El despliegue de este sistema en un entorno educativo real requiere la adhesión a marcos legales estrictos, especialmente en la Unión Europea.

## 1. Clasificación bajo la "EU AI Act"
Este sistema se clasifica como **IA de Riesgo Limitado**. Al ser una herramienta de apoyo educativo, no toma decisiones automatizadas sobre el futuro académico del alumno (Proctoring), pero requiere transparencia algorítmica.

## 2. Cumplimiento del RGPD (Protección de Datos)
Para operar en una escuela española, el sistema debe garantizar:
- **Soberanía de Datos**: Los datos personales (nombres de alumnos) se almacenan en una instancia de MongoDB que puede ser local o privada, evitando la exposición en nubes públicas no reguladas.
- **Derecho de Acceso y Supresión**: La arquitectura permite la purga selectiva de historiales de chat y documentos vectorizados.
- **Minimización de Datos**: Solo se recolectan las trazas necesarias para el análisis pedagógico.

## 3. Ética y Responsabilidad Algorítmica
- **Prevención de Alucinaciones**: El sistema está configurado mediante el "Grounding" en documentos oficiales, limitando la creatividad del LLM a los datos proporcionados por el docente.
- **Transparencia**: El sistema cita explícitamente las fuentes (PDF y página) de donde extrae la información, permitiendo la verificación humana inmediata.
- **Sesgo Educativo**: El sistema actúa como tutor, no como sustituto del pensamiento crítico, incentivando la investigación adicional.
