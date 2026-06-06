// components/FinancialAdvisor.jsx
import { useState, useRef, useEffect } from 'react';
import { useAdvisor } from '../context/AdvisorContext';

// 1. Import the markdown parser
import ReactMarkdown from 'react-markdown';

export default function FinancialAdvisor() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, isSending, advisorError, sendMessage, clearChat } = useAdvisor();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isSending) return;
    sendMessage(input);
    setInput('');
  };

  // 2. Map markdown elements to styled elements that look great inside a chat bubble
  const markdownRenderers = {
    p: ({ children }) => <p style={{ margin: '0 0 8px 0', lineHeight: '1.45' }} className="markdown-p">{children}</p>,
    strong: ({ children }) => <strong style={{ fontWeight: '700', color: 'inherit' }}>{children}</strong>,
    h1: ({ children }) => <h1 style={{ fontSize: '1.1rem', margin: '12px 0 6px 0', fontWeight: '700' }}>{children}</h1>,
    h2: ({ children }) => <h2 style={{ fontSize: '1.0rem', margin: '12px 0 6px 0', fontWeight: '700' }}>{children}</h2>,
    h3: ({ children }) => <h3 style={{ fontSize: '0.9rem', margin: '8px 0 4px 0', fontWeight: '700' }}>{children}</h3>,
    ul: ({ children }) => <ul style={{ margin: '6px 0', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>{children}</ul>,
    ol: ({ children }) => <ol style={{ margin: '6px 0', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>{children}</ol>,
    li: ({ children }) => <li style={{ marginBottom: '2px', lineHeight: '1.4' }}>{children}</li>,
  };

  return (
    <>
      {/* Chat Panel */}
      {isOpen && (
        <div className="chat-panel">
          <div className="chat-header">
            <div className="chat-avatar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                <path d="M9 10h.01M12 10h.01M15 10h.01" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div className="chat-title">AI Financial Advisor</div>
              <div className="chat-status">● Online</div>
            </div>
            <div style={{ display: 'flex', gap: '4px' }}>
              <button
                onClick={clearChat}
                title="Clear chat"
                style={{
                  padding: '4px', background: 'none', border: 'none',
                  cursor: 'pointer', color: 'var(--text-muted)',
                  borderRadius: '4px', display: 'flex', alignItems: 'center'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--page-bg)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14H6L5 6M8 6V4h8v2" />
                </svg>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  padding: '4px', background: 'none', border: 'none',
                  cursor: 'pointer', color: 'var(--text-muted)',
                  borderRadius: '4px', display: 'flex', alignItems: 'center'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--page-bg)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'none'; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map((msg, index) => {
              const isAi = msg.sender === 'ai';
              return (
                <div key={index} className={`chat-msg ${isAi ? 'bot' : 'user'}`}>
                  <div className="chat-bubble">
                    {/* 3. Conditionally parse layout text with custom components block */}
                    {isAi ? (
                      <ReactMarkdown components={markdownRenderers}>
                        {msg.text}
                      </ReactMarkdown>
                    ) : (
                      msg.text
                    )}
                  </div>
                </div>
              );
            })}

            {isSending && (
              <div className="chat-msg bot">
                <div className="chat-typing">
                  <span /><span /><span />
                </div>
              </div>
            )}

            {advisorError && (
              <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--red)', padding: '4px' }}>
                {advisorError}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="chat-input-wrap">
            <input
              type="text"
              className="chat-input"
              placeholder="Ask about your finances…"
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={isSending}
            />
            <button
              type="submit"
              className="chat-send"
              disabled={!input.trim() || isSending}
              style={{ opacity: (!input.trim() || isSending) ? 0.5 : 1 }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        className="chat-fab"
        onClick={() => setIsOpen(o => !o)}
        title="AI Financial Advisor"
      >
        <div className="chat-fab-pulse" />
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            <path d="M9 10h.01M12 10h.01M15 10h.01" />
          </svg>
        )}
      </button>
    </>
  );
}