import React from 'react';
import AudioPlayer from '../components/AudioPlayer';
import VoiceInput from '../components/VoiceInput';
export default function Lesson({ week }) {
  const dialog = `Hello! Welcome to Week ${week} of your English course.`;
  return (
    <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
      <h2>Lesson Week {week}</h2>
      <p>{dialog}</p>
      <AudioPlayer text={dialog} />
      <VoiceInput onResult={(text) => alert(`You said: ${text}`)} />
      <p><a href="https://www.youtube.com/results?search_query=english+conversation" target="_blank">Vídeos recomendados</a></p>
      <p><a href="/assets/week1.pdf" target="_blank">PDF da lição</a></p>
    </div>
  );
}