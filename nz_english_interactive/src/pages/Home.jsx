import React from 'react';
import Lesson from './Lesson';
import ChatAI from '../components/ChatAI';
export default function Home() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Curso Interativo de Inglês - Nova Zelândia</h1>
      <Lesson week={1} />
      <ChatAI />
    </div>
  );
}