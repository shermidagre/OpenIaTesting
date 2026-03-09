import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Conversation } from '../../domain/chat.types';

export const TeacherDashboard: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const response = await axios.get('http://localhost:8002/api/v1/teacher/conversations');
        setConversations(response.data);
      } catch (error) {
        console.error("Error al cargar chats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchConversations();
  }, []);

  // Función para calcular un "Score de Iniciativa" visual basado en el número de mensajes
  const getInitiativeScore = (msgCount: number) => {
    const score = Math.min(msgCount * 10, 100);
    if (score > 80) return { color: 'bg-green-500', label: 'Alta Iniciativa' };
    if (score > 40) return { color: 'bg-yellow-500', label: 'Procesando' };
    return { color: 'bg-red-500', label: 'Poca Actividad' };
  };

  if (loading) return <div className="p-8">Analizando comportamiento de los alumnos...</div>;

  return (
    <div className="p-8 bg-gray-50 flex-1 h-screen overflow-y-auto">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Samuel AI Analytics</h1>
          <p className="text-slate-500 mt-2">Observatorio de Comportamiento e Iniciativa Académica</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border flex gap-6">
          <div className="text-center">
            <p className="text-xs text-slate-400 uppercase font-bold">Alumnos Activos</p>
            <p className="text-2xl font-bold text-blue-600">{conversations.length}</p>
          </div>
          <div className="text-center border-l pl-6">
            <p className="text-xs text-slate-400 uppercase font-bold">Iniciativa Media</p>
            <p className="text-2xl font-bold text-green-600">78%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {conversations.map(c => {
          const score = getInitiativeScore(c.messages.length);
          return (
            <div key={c.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition group">
              <div className="flex justify-between items-start mb-4">
                <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600">
                  {c.studentName.charAt(0)}
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${score.color} text-white`}>
                  {score.label}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition">{c.studentName}</h3>
              <p className="text-sm text-slate-400 mb-6">{c.subject}</p>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Iniciativa Global</span>
                  <span>{Math.min(c.messages.length * 10, 100)}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full ${score.color}`} style={{ width: `${Math.min(c.messages.length * 10, 100)}%` }}></div>
                </div>
              </div>

              <button className="w-full bg-slate-800 text-white text-sm py-2 rounded-xl font-medium hover:bg-slate-700 transition">
                Ver Auditoría de Chat
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
