
import React, { useState, useRef, useEffect } from 'react';
import { Message, Product } from '../types';
import { getPCRecommendation } from '../services/geminiService';
import { Bot, X, Send, User, Sparkles, Loader2 } from 'lucide-react';

interface AIChatWidgetProps {
  inventory: Product[];
}

export const AIChatWidget: React.FC<AIChatWidgetProps> = ({ inventory }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Hello! I am the NexusPC AI Assistant. Looking to build a new rig or upgrade your setup? I can help you find the best parts from our inventory.',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const chatHistory = messages.map(m => ({ role: m.role, text: m.text }));
      const responseText = await getPCRecommendation(userMsg.text, inventory, chatHistory);
      
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: 'I encountered an error. Please try again.',
        timestamp: new Date(),
        isError: true
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[350px] md:w-[420px] h-[550px] bg-white border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in ring-1 ring-slate-100">
          {/* Header */}
          <div className="bg-white p-5 border-b border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-brand-accent/10 rounded-2xl">
                <Sparkles className="w-5 h-5 text-brand-accent" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Nexus AI Expert</h3>
                <p className="text-[10px] text-brand-accent font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  Ready to Assist
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-slate-50/30">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  msg.role === 'user' ? 'bg-slate-900 text-white' : 'bg-brand-accent text-white'
                }`}>
                  {msg.role === 'user' ? 'ME' : <Bot className="w-4 h-4" />}
                </div>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-slate-900 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} className="mb-2 last:mb-0">{line}</p>
                  ))}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none flex items-center shadow-sm">
                  <Loader2 className="w-4 h-4 text-brand-accent animate-spin mr-3" />
                  <span className="text-xs font-medium text-slate-400">Comparing options...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-slate-100">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your needs..."
                className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/5"
              />
              <button 
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-slate-900 text-white p-3 rounded-xl hover:bg-brand-accent disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-slate-200"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 bg-slate-900 hover:bg-brand-accent text-white px-7 py-5 rounded-3xl shadow-2xl shadow-slate-200 transition-all duration-300 hover:scale-105"
        >
          <Sparkles className="w-6 h-6 text-brand-accent group-hover:text-white" />
          <span className="font-bold">Ask AI Expert</span>
        </button>
      )}
    </div>
  );
};
