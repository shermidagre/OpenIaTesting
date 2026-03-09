import React, { useState } from 'react';
import { useChatStore } from '../../application/chatStore';
import { askQuestion } from '../../infrastructure/api.service';

export const ChatWindow: React.FC = () => {
  const [input, setInput] = useState('');
  const { messages, addMessage, loading, setLoading } = useChatStore();

  const handleSend = async () => {
    if (!input.trim()) return;
    
    addMessage({ 
      id: Date.now().toString(), 
      role: 'user', 
      content: input 
    });
    
    setLoading(true);
    setInput('');

    try {
      const res = await askQuestion(input);
      addMessage({ 
        id: (Date.now()+1).toString(), 
        role: 'assistant', 
        content: res.data.answer 
      });
    } catch (e) { 
      console.error(e); 
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-gray-50 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map(m => (
          <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] p-4 rounded-2xl shadow-sm ${
              m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 rounded-tl-none border border-gray-100'
            }`}>
              <p className="text-sm leading-relaxed">{m.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start animate-pulse">
            <div className="bg-white p-4 rounded-2xl border border-gray-100 text-gray-400 text-xs">
              Samuel AI está redactando una respuesta técnica...
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t flex gap-4 items-center">
        <input 
          className="flex-1 bg-gray-100 border-none p-3 rounded-xl text-sm focus:ring-2 focus:ring-blue-400 outline-none transition" 
          value={input} 
          onChange={e => setInput(e.target.value)}
          placeholder="Escribe tu duda técnica aquí..."
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button 
          className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl shadow-lg transition disabled:opacity-50" 
          onClick={handleSend}
          disabled={loading}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
          </svg>
        </button>
      </div>
    </div>
  );
};
