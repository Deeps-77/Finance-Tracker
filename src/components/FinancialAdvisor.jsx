// components/FinancialAdvisor.jsx
import { useState, useRef, useEffect } from 'react';
import { useAdvisor } from '../context/AdvisorContext';

export default function FinancialAdvisor() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, isSending, advisorError, sendMessage, clearChat } = useAdvisor();
  const chatEndRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isSending) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="tailadmin-card-soft mb-3 flex h-[480px] w-[320px] flex-col overflow-hidden animate-fade-up sm:w-[380px]">
          <div className="flex items-center justify-between bg-brand-500 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="font-bold text-sm">AI Financial Advisor</span>
            </div>
            <div className="flex gap-1">
              <button
                onClick={clearChat}
                className="p-1 rounded-lg hover:bg-white/10 transition-colors"
                title="Clear Chat"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-2 overflow-y-auto bg-gray-50 p-3">
            {messages.map((msg, index) => {
              const isAi = msg.sender === 'ai';
              return (
                <div
                  key={index}
                  className={`max-w-[85%] p-2.5 rounded-xl break-words ${
                    isAi
                      ? 'self-start rounded-tl-none border border-gray-200 bg-white text-gray-900'
                      : 'self-end rounded-br-none bg-brand-500 text-white'
                  }`}
                >
                  <p className="text-xs leading-relaxed whitespace-pre-line">
                    {msg.text}
                  </p>
                </div>
              );
            })}
            
            {isSending && (
              <div className="self-start flex items-center gap-2 rounded-xl rounded-tl-none border border-gray-200 bg-white p-2.5">
                <div className="h-3 w-3 animate-spin rounded-full border-2 border-brand-100 border-t-brand-500" />
                <span className="text-[11px] text-gray-500">Thinking...</span>
              </div>
            )}

            {advisorError && (
              <p className="my-1 text-center text-[10px] font-bold text-error">
                {advisorError}
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="flex gap-2 border-t border-gray-200 bg-white p-3">
            <input
              type="text"
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isSending}
              className="tailadmin-input flex-1 rounded-full"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-500 text-white transition-colors hover:bg-brand-600 disabled:opacity-50 disabled:hover:bg-brand-500"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-white shadow-theme-md transition-all duration-200 hover:scale-105 hover:bg-brand-600"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </button>
      )}
    </div>
  );
}