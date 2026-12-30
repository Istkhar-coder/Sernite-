import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { services } from './data';

const suggestedQuestions = [
  'Aap kaun si services dete hain?',
  'Project ka process kya hai?',
  'Mujhe quote chahiye',
];

function getReply(question) {
  const query = question.toLowerCase();

  if (/\b(service|services|offer|web|mobile|cloud|software)\b|kya service/.test(query)) {
    const names = services.map(service => service.name).join(', ');
    return {
      text: `Hum ${names} services dete hain. Aap apne project ke baare mein bata sakte hain.`,
      link: { to: '/services', label: 'Saari services dekhein' },
    };
  }

  if (/\b(price|cost|quote|budget|estimate)\b|kitna|kimat|kharcha/.test(query)) {
    return {
      text: 'Project ki cost uske scope par depend karti hai. Apni requirements bhejein, team aapse next steps discuss karegi.',
      link: { to: '/contact', label: 'Project discuss karein' },
    };
  }

  if (/\b(contact|reach|email|phone|talk|message)\b|sampark|baat karein/.test(query)) {
    return {
      text: 'Project ya kisi sawal ke liye contact form bhejein. Team aapse sampark karegi.',
      link: { to: '/contact', label: 'Contact form kholein' },
    };
  }

  if (/\b(process|steps|start|workflow)\b|kaise|shuru|tarika/.test(query)) {
    return {
      text: 'Hamare steps hain: Discover, Shape, Build, aur Launch & Grow. Har step par hum aapke saath progress share karte hain.',
      link: { to: '/#process', label: 'Process dekhein' },
    };
  }

  if (/\b(about|company|sernite|who)\b|aap kaun/.test(query)) {
    return {
      text: 'Sernite business ke liye web, mobile aur cloud solutions banata hai—ek team design se delivery tak saath kaam karti hai.',
      link: { to: '/about', label: 'Sernite ke baare mein' },
    };
  }

  return {
    text: 'Main services, project process, quotes aur contact ke baare mein basic jaankari de sakta hoon. Aap inmein se kya jaanna chahenge?',
    link: { to: '/contact', label: 'Team se baat karein' },
  };
}

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Namaste! Main Sernite ka site assistant hoon. Services, process ya contact ke baare mein poochhein.',
    },
  ]);
  const messageListRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      const messageList = messageListRef.current;
      if (messageList) messageList.scrollTop = messageList.scrollHeight;
    }
  }, [open, messages]);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = event => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  function sendMessage(question) {
    const text = question.trim();
    if (!text) return;

    setMessages(current => [
      ...current,
      { role: 'user', text },
      { role: 'assistant', ...getReply(text) },
    ]);
    setDraft('');
  }

  function submit(event) {
    event.preventDefault();
    sendMessage(draft);
  }

  return (
    <div className="assistant-widget">
      {open && (
        <section
          id="assistant-panel"
          className="assistant-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="assistant-title"
        >
          <header className="assistant-panel__header">
            <div className="assistant-panel__avatar" aria-hidden="true">S</div>
            <div>
              <h2 id="assistant-title">Sernite assistant</h2>
              <p>Website ke quick answers</p>
            </div>
            <button
              className="assistant-panel__close"
              type="button"
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
            >
              &times;
            </button>
          </header>

          <div className="assistant-panel__messages" ref={messageListRef} role="log" aria-label="Assistant conversation" aria-live="polite">
            {messages.map((message, index) => (
              <div className={`assistant-message assistant-message--${message.role}`} key={`${message.role}-${index}`}>
                <p>{message.text}</p>
                {message.link && (
                  <Link className="assistant-message__link" to={message.link.to} onClick={() => setOpen(false)}>
                    {message.link.label} <span aria-hidden="true">&rarr;</span>
                  </Link>
                )}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="assistant-panel__suggestions" aria-label="Suggested questions">
                {suggestedQuestions.map(question => (
                  <button type="button" key={question} onClick={() => sendMessage(question)}>{question}</button>
                ))}
              </div>
            )}
          </div>

          <form className="assistant-panel__form" onSubmit={submit}>
            <label className="sr-only" htmlFor="assistant-question">Apna sawal likhein</label>
            <input
              id="assistant-question"
              ref={inputRef}
              value={draft}
              onChange={event => setDraft(event.target.value)}
              placeholder="Apna sawal likhein..."
              maxLength={240}
            />
            <button type="submit" disabled={!draft.trim()} aria-label="Send message">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </button>
          </form>
          <p className="assistant-panel__note">Local FAQ helper</p>
        </section>
      )}

      <button
        className="assistant-widget__toggle"
        type="button"
        aria-expanded={open}
        aria-controls={open ? 'assistant-panel' : undefined}
        aria-label={open ? 'Close assistant' : 'Open Sernite assistant'}
        onClick={() => setOpen(value => !value)}
      >
        {open ? (
          <span aria-hidden="true">&times;</span>
        ) : (
          <svg className="assistant-widget__mascot" viewBox="0 0 72 72" aria-hidden="true">
            <path d="M36 13V8" fill="none" stroke="#102c3a" strokeLinecap="round" strokeWidth="3" />
            <circle cx="36" cy="6" r="4" fill="#c9ef9a" stroke="#102c3a" strokeWidth="2" />
            <rect x="7" y="31" width="10" height="15" rx="5" fill="#79e3c2" stroke="#102c3a" strokeWidth="2" />
            <rect x="55" y="31" width="10" height="15" rx="5" fill="#79e3c2" stroke="#102c3a" strokeWidth="2" />
            <rect x="14" y="16" width="44" height="48" rx="17" fill="#d9f4e8" stroke="#102c3a" strokeWidth="2.5" />
            <g className="assistant-widget__eyes">
              <circle cx="27" cy="36" r="3.3" fill="#102c3a" />
              <circle cx="45" cy="36" r="3.3" fill="#102c3a" />
              <circle cx="28" cy="35" r="1" fill="white" />
              <circle cx="46" cy="35" r="1" fill="white" />
            </g>
            <circle cx="22" cy="44" r="3.2" fill="#f3a899" opacity=".8" />
            <circle cx="50" cy="44" r="3.2" fill="#f3a899" opacity=".8" />
            <path d="M29 46c2 3 4 4 7 4s5-1 7-4" fill="none" stroke="#087f8c" strokeLinecap="round" strokeWidth="2.5" />
          </svg>
        )}
      </button>
    </div>
  );
}
