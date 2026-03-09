import React from 'react';
import { Subject, UserRole } from '../../domain/chat.types';

interface SidebarProps {
  currentSubject: Subject;
  setSubject: (s: Subject) => void;
  role: UserRole;
  setRole: (r: UserRole) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentSubject, setSubject, role, setRole }) => {
  const subjects: Subject[] = ['Programación', 'Bases de Datos', 'Entornos de Desarrollo', 'Sistemas Informáticos'];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen p-6 flex flex-col shadow-xl">
      <h2 className="text-xl font-bold mb-8 text-blue-400">Samuel AI - DAM</h2>
      
      <div className="mb-8">
        <label className="text-xs uppercase text-slate-500 font-semibold mb-2 block">Rol Actual</label>
        <select 
          value={role} 
          onChange={(e) => setRole(e.target.value as UserRole)}
          className="w-full bg-slate-800 border border-slate-700 p-2 rounded text-sm outline-none"
        >
          <option value="student">Estudiante</option>
          <option value="teacher">Profesor (Admin)</option>
        </select>
      </div>

      <div className="flex-1">
        <label className="text-xs uppercase text-slate-500 font-semibold mb-2 block">Asignaturas</label>
        <div className="space-y-2">
          {subjects.map(s => (
            <button
              key={s}
              onClick={() => setSubject(s)}
              className={`w-full text-left p-2 rounded text-sm transition ${currentSubject === s ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-slate-800 text-xs text-slate-500 italic">
        "El código es poesía, Samuel."
      </div>
    </div>
  );
};
