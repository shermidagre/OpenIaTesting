import React, { useState } from 'react';
import { Sidebar } from './presentation/components/Sidebar';
import { ChatWindow } from './presentation/components/ChatWindow';
import { TeacherDashboard } from './presentation/components/TeacherDashboard';
import { UploadPDF } from './presentation/components/UploadPDF';
import { Subject, UserRole } from './domain/chat.types';

function App() {
  const [subject, setSubject] = useState<Subject>('Programación');
  const [role, setRole] = useState<UserRole>('student');

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      <div className="flex flex-col w-64 border-r">
        <Sidebar 
          currentSubject={subject} 
          setSubject={setSubject} 
          role={role} 
          setRole={setRole} 
        />
        {role === 'student' && (
          <div className="p-4 bg-slate-900 border-t border-slate-800">
            <UploadPDF role={role} subject={subject} />
          </div>
        )}
      </div>
      
      {role === 'student' ? (
        <div className="flex-1 flex flex-col">
          <header className="bg-white border-b p-4 flex justify-between items-center shadow-sm">
            <h2 className="text-lg font-semibold text-slate-700">Tutor de {subject}</h2>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium uppercase">Online</span>
          </header>
          <ChatWindow />
        </div>
      ) : (
        <div className="flex-1 flex flex-col overflow-y-auto">
          <TeacherDashboard />
          <div className="p-8 bg-gray-50 border-t">
            <h2 className="text-xl font-bold mb-4 text-slate-800 uppercase">Gestión de Apuntes Oficiales</h2>
            <UploadPDF role={role} subject={subject} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
