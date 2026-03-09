export type Subject = 'Programación' | 'Bases de Datos' | 'Entornos de Desarrollo' | 'Sistemas Informáticos';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  studentName: string;
  subject: Subject;
  messages: Message[];
  lastUpdate: Date;
}

export type UserRole = 'student' | 'teacher';
