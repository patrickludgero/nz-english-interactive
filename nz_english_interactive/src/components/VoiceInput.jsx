import { useState } from 'react';
export default function VoiceInput({ onResult }) {
  const [listening, setListening] = useState(false);
  const startListening = () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-GB';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => onResult(event.results[0][0].transcript);
    recognition.start();
    setListening(true);
    recognition.onend = () => setListening(false);
  };
  return <button onClick={startListening}>{listening ? 'Ouvindo...' : 'Falar'}</button>;
}