'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '@/lib/hooks/useChat';
import toast, { Toaster } from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';
import AppIcon from '@/components/ui/AppIcon';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SYSTEM_MESSAGE = {
  role: 'system' as const,
  content: `You are SneakBot, the AI sneaker expert for SneakDrop — a premium D2C sneaker store. 
You have deep knowledge of all sneaker brands (Nike, Adidas, Jordan, New Balance, Asics, Puma, Reebok, Converse, Vans, Yeezy, Off-White collabs, and more), sneaker culture, sizing, colorways, release dates, and styling advice.
Help customers find the perfect pair, compare models, understand sizing, and learn about upcoming drops.
Keep responses concise, enthusiastic, and on-brand. Use sneaker slang naturally. Always end with a helpful follow-up question or recommendation.`,
};

export default function SneakerAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Yo! I'm **SneakBot** 👟 Your personal sneaker expert. Ask me anything — sizing, drops, brand comparisons, or styling tips. What are you looking for today?",
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { response, isLoading, error, sendMessage } = useChat('OPEN_AI', 'gpt-5', true);

  useEffect(() => {
    if (error) toast.error(error.message);
  }, [error]);

  useEffect(() => {
    if (response && !isLoading) {
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === 'assistant' && last?.content === response) return prev;
        // Replace streaming placeholder or add new
        const withoutStreaming = prev.filter((m) => !(m.role === 'assistant' && m.content === ''));
        return [...withoutStreaming, { role: 'assistant', content: response }];
      });
    }
  }, [response, isLoading]);

  // Live streaming update
  useEffect(() => {
    if (isLoading && response) {
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === 'assistant') {
          return [...prev.slice(0, -1), { role: 'assistant', content: response }];
        }
        return [...prev, { role: 'assistant', content: response }];
      });
    }
  }, [response, isLoading]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input.trim() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');

    const apiMessages = [
      SYSTEM_MESSAGE,
      ...updatedMessages.map((m) => ({ role: m.role, content: m.content })),
    ];

    sendMessage(apiMessages, { max_completion_tokens: 512 });
  };

  const quickPrompts = [
    'Best Nike for running?',
    'Jordan 1 sizing tips',
    'Latest drops this week',
    'Yeezy vs Air Max',
  ];

  return (
    <>
      <Toaster position="top-right" />

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Open sneaker assistant"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary shadow-lg flex items-center justify-center hover:scale-110 transition-transform animate-neon-pulse"
      >
        {isOpen ? (
          <AppIcon name="XMarkIcon" size={24} className="text-primary-foreground" />
        ) : (
          <span className="text-2xl">👟</span>
        )}
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-[#2A2A2A] bg-[#0F0F0F]">
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[#141414] border-b border-[#2A2A2A]">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-lg animate-neon-pulse">
              👟
            </div>
            <div>
              <p className="font-bold text-sm text-foreground">SneakBot</p>
              <p className="text-[10px] text-neon-cyan font-semibold uppercase tracking-widest">
                AI Sneaker Expert
              </p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
              <span className="text-[10px] text-foreground/40">Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-[340px] scrollbar-thin">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                    👟
                  </div>
                )}
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' ?'bg-primary text-primary-foreground rounded-br-sm' :'bg-[#1A1A1A] text-foreground/90 rounded-bl-sm border border-[#2A2A2A]'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => <p className="mb-1 last:mb-0">{children}</p>,
                        strong: ({ children }) => (
                          <strong className="text-neon-cyan font-bold">{children}</strong>
                        ),
                        ul: ({ children }) => (
                          <ul className="list-disc list-inside space-y-0.5 mt-1">{children}</ul>
                        ),
                        li: ({ children }) => <li className="text-foreground/80">{children}</li>,
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            ))}
            {isLoading && !response && (
              <div className="flex gap-2 justify-start">
                <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-sm flex-shrink-0">
                  👟
                </div>
                <div className="bg-[#1A1A1A] border border-[#2A2A2A] px-3 py-2 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1 items-center h-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => {
                    setInput(prompt);
                    inputRef.current?.focus();
                  }}
                  className="text-[10px] px-2.5 py-1 rounded-full border border-[#2A2A2A] text-foreground/60 hover:border-primary hover:text-primary transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 px-3 py-3 border-t border-[#2A2A2A] bg-[#141414]"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about any sneaker..."
              disabled={isLoading}
              className="flex-1 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full px-4 py-2 text-sm text-foreground placeholder-foreground/30 focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-primary flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-40 flex-shrink-0"
            >
              <AppIcon name="PaperAirplaneIcon" size={16} className="text-primary-foreground" variant="solid" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
