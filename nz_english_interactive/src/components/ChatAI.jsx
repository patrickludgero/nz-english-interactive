import { useState } from 'react';
export default function ChatAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const sendMessage = async () => {
    if (!input) return;
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    try {
      const response = await fetch('https://api-inference.huggingface.co/models/meta-llama/Llama-2-7b-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inputs: newMessages.map(m => m.content).join('\n') })
      });
      const data = await response.json();
      setMessages([...newMessages, { role: 'ai', content: data?.generated_text || 'Desculpe, não entendi.' }]);
    } catch (err) {
      console.error(err);
      setMessages([...newMessages, { role: 'ai', content: 'Erro de conexão.' }]);
    }
  };
  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Chat AI</h2>
      <div style={{ minHeight: '150px', border: '1px solid #ccc', padding: '10px' }}>
        {messages.map((m, i) => <p key={i}><b>{m.role}:</b> {m.content}</p>)}
      </div>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={sendMessage}>Enviar</button>
    </div>
  );
}