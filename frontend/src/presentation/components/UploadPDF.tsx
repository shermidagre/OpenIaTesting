import React, { useState } from 'react';
import axios from 'axios';
import { UserRole, Subject } from '../../domain/chat.types';

interface UploadProps {
  role: UserRole;
  subject: Subject;
}

export const UploadPDF: React.FC<UploadProps> = ({ role, subject }) => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setMsg('Procesando PDF y generando vectores...');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('subject', subject);
    formData.append('user_id', 'user_123'); // ID harcodeado para pruebas
    formData.append('is_shared', role === 'teacher' ? 'true' : 'false');

    try {
      await axios.post('http://localhost:8001/api/v1/ingest/upload', formData);
      setMsg('✅ ¡Subido con éxito!');
      setFile(null);
    } catch (e) {
      setMsg('❌ Error en la subida.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-dashed border-slate-300 shadow-sm">
      <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase">
        {role === 'teacher' ? 'Subir Material Compartido' : 'Añadir Apuntes Personales'}
      </h3>
      
      <div className="flex flex-col gap-4">
        <input 
          type="file" 
          accept=".pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="text-xs file:bg-blue-50 file:border-none file:px-4 file:py-2 file:rounded file:text-blue-700 hover:file:bg-blue-100"
        />
        
        <button 
          onClick={handleUpload}
          disabled={!file || uploading}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition disabled:bg-gray-300"
        >
          {uploading ? 'Indexando...' : 'Subir a ' + subject}
        </button>

        {msg && <p className="text-xs text-slate-500 italic mt-2">{msg}</p>}
      </div>
    </div>
  );
};
