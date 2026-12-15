
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { chatbotApi } from '../services/apiService';
import { useApps } from '../hooks/useApps';
import { useExperts } from '../hooks/useExperts';
import { useLeads } from '../hooks/useLeads';
import AppCard from './AppCard';
import ExpertCard from './ExpertCard';
import LeadForm from './LeadForm';

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'bot', text: 'Hello! I am PrintBot, your AI assistant for printing and packaging solutions. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { apps, getAppById } = useApps();
  const { experts, getExpertById } = useExperts();
  const { addLead } = useLeads();
  const lastUserQuery = useRef('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length > 1) messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    lastUserQuery.current = input;
    setInput('');
    setIsLoading(true);

    try {
      const aiResult = await chatbotApi.query(input);

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        text: aiResult.responseText
      };

      if (aiResult.intent === 'RECOMMEND_APP' && aiResult.appId) {
        botMessage.recommendation = { type: 'app', id: aiResult.appId };
      }
      if (aiResult.intent === 'RECOMMEND_EXPERT' && aiResult.expertId) {
        botMessage.recommendation = { type: 'expert', id: aiResult.expertId };
      }
      if (aiResult.intent === 'CUSTOM_SOLUTION_INQUIRY') {
        botMessage.isLeadForm = true;
      }

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error calling chatbot API:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'bot',
        text: 'Sorry, I encountered an error. Please make sure the backend API is running and try again.'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLeadSubmit = (name: string, contact: string) => {
    addLead({ name, contact, requirements: lastUserQuery.current }, lastUserQuery.current);
    const confirmationMessage: ChatMessage = {
      id: (Date.now() + 2).toString(),
      role: 'bot',
      text: "Thank you! Your inquiry has been received. We will be in touch soon."
    };
    // Remove the lead form message and add confirmation
    setMessages(prev => [...prev.filter(m => !m.isLeadForm), confirmationMessage]);
  };

  return (
    <section className="container mx-auto px-4 sm:px-6 py-8 fade-in-up">
      <div className="glass-effect rounded-2xl shadow-2xl max-w-4xl mx-auto flex flex-col h-[70vh] overflow-hidden border border-slate-700/50">
        <div className="p-5 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/80 to-slate-800/60">
          <h2 className="text-2xl font-bold text-center text-gradient flex items-center justify-center gap-3">
            <svg className="w-7 h-7 text-cyan-400 animate-pulse-slow" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/>
              <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"/>
            </svg>
            PrintBot AI Assistant
          </h2>
          <p className="text-sm text-slate-400 text-center mt-1">Demo build · keyword matching</p>
        </div>
        <div className="flex-grow p-6 overflow-y-auto space-y-8 bg-slate-900/30">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'} fade-in-up`}>
              {msg.role === 'user' ? (
                // Comic-style speech bubble for user messages (from left)
                <div className="relative max-w-lg pl-6">
                  <svg className="w-full h-auto" viewBox="0 0 400 200" preserveAspectRatio="none">
                    {/* Speech bubble with tail pointing LEFT */}
                    <defs>
                      <filter id="comicShadowUser" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                        <feOffset dx="2" dy="2" result="offsetblur"/>
                        <feComponentTransfer>
                          <feFuncA type="linear" slope="0.3"/>
                        </feComponentTransfer>
                        <feMerge>
                          <feMergeNode/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                      <linearGradient id="userGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#0891b2', stopOpacity: 1 }} />
                        <stop offset="100%" style={{ stopColor: '#2563eb', stopOpacity: 1 }} />
                      </linearGradient>
                    </defs>
                    {/* Speech tail pointing to LEFT */}
                    <path
                      d="M 40,140 L 15,165 L 45,155 Z"
                      fill="url(#userGradient)"
                      stroke="#ffffff"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                    {/* Main bubble */}
                    <path
                      d="M 50,10 Q 40,10 40,20 L 40,150 Q 40,160 50,160 L 370,160 Q 380,160 380,150 L 380,20 Q 380,10 370,10 Z"
                      fill="url(#userGradient)"
                      stroke="#ffffff"
                      strokeWidth="4"
                      filter="url(#comicShadowUser)"
                    />
                  </svg>
                  <div className="absolute inset-0 p-6 pl-14 pr-8">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed font-medium text-white">{msg.text}</p>
                  </div>
                </div>
              ) : (
                // Comic-style thought cloud for bot messages (from right)
                <div className="relative max-w-lg pr-6">
                  <svg className="w-full h-auto" viewBox="0 0 400 200" preserveAspectRatio="none">
                    {/* Thought bubble trail (small circles) pointing RIGHT */}
                    <circle cx="365" cy="175" r="8" fill="#334155" stroke="#475569" strokeWidth="3"/>
                    <circle cx="380" cy="185" r="5" fill="#334155" stroke="#475569" strokeWidth="2"/>
                    <circle cx="392" cy="192" r="3" fill="#334155" stroke="#475569" strokeWidth="2"/>

                    {/* Main cloud shape */}
                    <path
                      d="M 60,40 Q 60,20 80,20 Q 100,10 120,20 Q 140,10 160,20 Q 200,10 220,20 Q 260,10 280,30 Q 300,20 310,40 Q 320,50 320,70 L 320,120 Q 325,140 310,150 Q 310,160 290,160 Q 270,170 250,160 Q 220,170 200,160 Q 160,170 140,160 Q 100,170 80,160 Q 50,165 40,145 Q 30,130 35,110 L 35,70 Q 30,50 40,40 Q 50,30 60,40 Z"
                      fill="#334155"
                      stroke="#475569"
                      strokeWidth="4"
                      filter="url(#comicShadowBot)"
                    />
                    <defs>
                      <filter id="comicShadowBot" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                        <feOffset dx="2" dy="2" result="offsetblur"/>
                        <feComponentTransfer>
                          <feFuncA type="linear" slope="0.3"/>
                        </feComponentTransfer>
                        <feMerge>
                          <feMergeNode/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 p-8 pl-10 pr-14">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-100">{msg.text}</p>
                    {msg.recommendation?.type === 'app' && getAppById(msg.recommendation.id) && (
                      <div className="mt-3">
                        <AppCard app={getAppById(msg.recommendation.id)!} isSearchResult={true} />
                      </div>
                    )}
                    {msg.recommendation?.type === 'expert' && getExpertById(msg.recommendation.id) && (
                      <div className="mt-3">
                        <ExpertCard expert={getExpertById(msg.recommendation.id)!} />
                      </div>
                    )}
                    {msg.isLeadForm && (
                      <div className="mt-3">
                        <LeadForm onSubmit={handleLeadSubmit} />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-end fade-in-up">
              <div className="relative max-w-lg pr-6">
                <svg className="w-full h-auto" viewBox="0 0 400 120" preserveAspectRatio="none">
                  {/* Thought bubble trail (small circles) pointing RIGHT with animation */}
                  <circle cx="365" cy="95" r="8" fill="#334155" stroke="#475569" strokeWidth="3">
                    <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite"/>
                  </circle>
                  <circle cx="380" cy="105" r="5" fill="#334155" stroke="#475569" strokeWidth="2">
                    <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" begin="0.3s"/>
                  </circle>
                  <circle cx="392" cy="112" r="3" fill="#334155" stroke="#475569" strokeWidth="2">
                    <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" begin="0.6s"/>
                  </circle>

                  {/* Smaller cloud for loading */}
                  <path
                    d="M 80,30 Q 80,15 95,15 Q 110,8 125,15 Q 150,8 165,15 Q 190,10 205,20 Q 220,15 230,25 Q 240,30 240,45 L 240,70 Q 243,85 230,90 Q 225,95 210,95 Q 190,100 175,95 Q 150,100 135,95 Q 110,100 95,95 Q 75,98 65,85 Q 55,75 58,65 L 58,45 Q 55,35 65,30 Q 75,25 80,30 Z"
                    fill="#334155"
                    stroke="#475569"
                    strokeWidth="4"
                    filter="url(#comicShadowBot)"
                  />
                </svg>
                <div className="absolute inset-0 p-6 pl-10 pr-14 flex items-center space-x-3">
                  <span className="text-slate-300 text-sm font-medium">PrintBot is thinking</span>
                  <div className="flex space-x-1">
                    <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                    <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                    <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-5 border-t border-slate-700/50 bg-slate-800/60">
          <form onSubmit={handleSend} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a printing solution..."
              className="flex-grow bg-slate-900/80 border border-slate-600/60 rounded-xl py-3 px-5 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all backdrop-blur-sm shadow-inner"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:from-slate-600 disabled:to-slate-600 text-white font-bold py-3 px-6 rounded-xl transition-all button-glow ripple shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5 inline-block mr-1 -mt-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
              </svg>
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Chatbot;
