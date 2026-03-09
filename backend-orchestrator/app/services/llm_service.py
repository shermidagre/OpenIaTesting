import google.generativeai as genai
import os

class LLMService:
    """
    Servicio de conexión con Google Gemini AI.
    Adaptado para el proyecto de estudio personal RAG.
    """
    def __init__(self):
        # Configuramos la API Key de Gemini
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY no configurada en el entorno")
        
        genai.configure(api_key=api_key)
        
        # Seleccionamos el modelo gemini-1.5-flash (rápido y gratis)
        self.model = genai.GenerativeModel('gemini-1.5-flash')
        
        self.system_prompt = (
            "Eres 'Samuel AI', un tutor especializado para alumnos del ciclo DAM. "
            "Responde de forma técnica pero motivadora, citando los apuntes proporcionados. "
            "Si el contexto no contiene la respuesta, admítelo y sugiere investigar en fuentes oficiales."
        )

    def generate_response(self, query: str, context: str):
        """
        Genera una respuesta contextualizada usando Google Gemini.
        
        Args:
            query (str): La pregunta del alumno.
            context (str): Información recuperada de los PDFs.
            
        Returns:
            str: Respuesta generada por la IA.
        """
        prompt = (
            f"{self.system_prompt}\n\n"
            f"--- CONTEXTO DE APUNTES ---\n{context}\n\n"
            f"--- PREGUNTA DEL ALUMNO ---\n{query}"
        )
        
        try:
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            return f"Hubo un error al generar la respuesta con Gemini: {str(e)}"
