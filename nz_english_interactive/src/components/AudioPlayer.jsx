export default function AudioPlayer({ text }) {
  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-GB';
    window.speechSynthesis.speak(utterance);
  };
  return <button onClick={speak}>Ouvir</button>;
}