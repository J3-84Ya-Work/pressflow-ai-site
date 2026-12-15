import React from 'react';
import { ChatMessage } from '../types';

interface RobotChatDisplayProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

const RobotChatDisplay: React.FC<RobotChatDisplayProps> = ({ messages, isLoading }) => {
  // Get last user message and last bot message for display
  const userMessages = messages.filter(m => m.role === 'user');
  const botMessages = messages.filter(m => m.role === 'bot');

  const lastUserMessage = userMessages[userMessages.length - 1];
  const lastBotMessage = botMessages[botMessages.length - 1];

  return (
    <div className="relative w-full h-[600px] flex items-center justify-center">
      {/* Left side - User speech bubble */}
      {lastUserMessage && (
        <div className="absolute left-0 top-32 w-64 animate-fade-in">
          <svg className="w-full h-auto" viewBox="0 0 300 150" preserveAspectRatio="none">
            <defs>
              <filter id="userBubbleShadow" x="-50%" y="-50%" width="200%" height="200%">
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
              <linearGradient id="userBubbleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#0891b2', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#2563eb', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            {/* Main speech bubble */}
            <path
              d="M 20,10 Q 10,10 10,20 L 10,100 Q 10,110 20,110 L 250,110 Q 260,110 260,100 L 260,20 Q 260,10 250,10 Z"
              fill="url(#userBubbleGrad)"
              stroke="#ffffff"
              strokeWidth="3"
              filter="url(#userBubbleShadow)"
            />
            {/* Tail pointing right toward robot */}
            <path
              d="M 265,80 L 295,90 L 270,90 Z"
              fill="url(#userBubbleGrad)"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
          <div className="absolute inset-0 p-6 pr-10">
            <p className="text-white text-sm font-medium leading-relaxed line-clamp-4">
              {lastUserMessage.text}
            </p>
          </div>
        </div>
      )}

      {/* Center - Robot */}
      <div className="relative w-96 animate-float">
        <svg viewBox="0 0 400 550" className="w-full h-auto drop-shadow-2xl" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FDE047', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#FCD34D', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#F59E0B', stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="darkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#F59E0B', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#D97706', stopOpacity: 1 }} />
            </linearGradient>
            <radialGradient id="glowGradient">
              <stop offset="0%" style={{ stopColor: '#06B6D4', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#0891B2', stopOpacity: 0.5 }} />
            </radialGradient>
            <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
              <feOffset dx="2" dy="4" result="offsetblur"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#shadow)">
            <rect x="95" y="195" width="210" height="230" rx="20" fill="url(#bodyGradient)" stroke="#D97706" strokeWidth="3"/>
            <rect x="100" y="200" width="200" height="220" rx="20" fill="url(#bodyGradient)"/>
            <rect x="105" y="205" width="60" height="60" rx="10" fill="#FBBF24" opacity="0.4"/>

            <ellipse cx="200" cy="180" rx="75" ry="15" fill="#D97706" opacity="0.3"/>
            <rect x="125" y="115" width="150" height="130" rx="15" fill="url(#bodyGradient)" stroke="#D97706" strokeWidth="3"/>
            <rect x="130" y="120" width="140" height="120" rx="15" fill="url(#bodyGradient)"/>

            <g className="thinking-antenna">
              <line x1="200" y1="112" x2="200" y2="85" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round"/>
              <circle cx="200" cy="75" r="8" fill="#F59E0B">
                <animate attributeName="r" values="8;12;8" dur="1.5s" repeatCount="indefinite"/>
                <animate attributeName="opacity" values="1;0.6;1" dur="1.5s" repeatCount="indefinite"/>
              </circle>
              <circle cx="200" cy="75" r="15" fill="none" stroke="#06B6D4" strokeWidth="2" opacity="0.6">
                <animate attributeName="r" values="15;25;15" dur="2s" repeatCount="indefinite"/>
                <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite"/>
              </circle>
              <circle cx="200" cy="75" r="20" fill="none" stroke="#06B6D4" strokeWidth="1.5" opacity="0.4">
                <animate attributeName="r" values="20;30;20" dur="2s" repeatCount="indefinite"/>
                <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite"/>
              </circle>
            </g>

            <g className="eyes">
              <circle cx="165" cy="160" r="18" fill="#1F2937"/>
              <circle cx="235" cy="160" r="18" fill="#1F2937"/>
              <circle cx="170" cy="155" r="8" fill="url(#glowGradient)">
                <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite"/>
              </circle>
              <circle cx="240" cy="155" r="8" fill="url(#glowGradient)">
                <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite"/>
              </circle>
              <circle cx="172" cy="152" r="3" fill="#ffffff" opacity="0.8"/>
              <circle cx="242" cy="152" r="3" fill="#ffffff" opacity="0.8"/>
            </g>

            <path d="M 160 205 Q 200 225 240 205" fill="none" stroke="#1F2937" strokeWidth="4" strokeLinecap="round"/>

            <rect x="145" y="245" width="110" height="90" rx="12" fill="url(#darkGradient)"/>
            <rect x="150" y="250" width="100" height="80" rx="10" fill="#D97706" opacity="0.3"/>

            <circle cx="200" cy="290" r="22" fill="#10B981" opacity="0.3"/>
            <circle cx="200" cy="290" r="18" fill="#10B981" opacity="0.8">
              <animate attributeName="r" values="18;22;18" dur="1.5s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.8;0.4;0.8" dur="1.5s" repeatCount="indefinite"/>
            </circle>

            <line x1="165" y1="265" x2="235" y2="265" stroke="#FBBF24" strokeWidth="2"/>
            <line x1="165" y1="275" x2="225" y2="275" stroke="#FBBF24" strokeWidth="2" opacity="0.7"/>
            <line x1="165" y1="315" x2="235" y2="315" stroke="#FBBF24" strokeWidth="2"/>
            <line x1="175" y1="325" x2="225" y2="325" stroke="#FBBF24" strokeWidth="2" opacity="0.7"/>

            <rect x="45" y="215" width="55" height="130" rx="12" fill="url(#darkGradient)"/>
            <rect x="50" y="220" width="50" height="120" rx="10" fill="url(#bodyGradient)"/>
            <circle cx="75" cy="355" r="20" fill="url(#darkGradient)"/>
            <circle cx="75" cy="352" r="18" fill="#F59E0B"/>

            <rect x="295" y="215" width="55" height="130" rx="12" fill="url(#darkGradient)"/>
            <rect x="300" y="220" width="50" height="120" rx="10" fill="url(#bodyGradient)"/>
            <circle cx="325" cy="355" r="20" fill="url(#darkGradient)"/>
            <circle cx="325" cy="352" r="18" fill="#F59E0B"/>

            <rect x="125" y="425" width="65" height="75" rx="10" fill="url(#darkGradient)"/>
            <rect x="130" y="420" width="60" height="70" rx="8" fill="url(#bodyGradient)"/>
            <ellipse cx="160" cy="495" rx="35" ry="8" fill="#D97706" opacity="0.5"/>

            <rect x="205" y="425" width="65" height="75" rx="10" fill="url(#darkGradient)"/>
            <rect x="210" y="420" width="60" height="70" rx="8" fill="url(#bodyGradient)"/>
            <ellipse cx="240" cy="495" rx="35" ry="8" fill="#D97706" opacity="0.5"/>

            <circle cx="180" cy="375" r="10" fill="#EF4444" opacity="0.3"/>
            <circle cx="180" cy="373" r="8" fill="#EF4444">
              <animate attributeName="opacity" values="1;0.6;1" dur="3s" repeatCount="indefinite"/>
            </circle>

            <circle cx="200" cy="395" r="10" fill="#3B82F6" opacity="0.3"/>
            <circle cx="200" cy="393" r="8" fill="#3B82F6">
              <animate attributeName="opacity" values="1;0.6;1" dur="2.5s" repeatCount="indefinite"/>
            </circle>

            <circle cx="220" cy="375" r="10" fill="#10B981" opacity="0.3"/>
            <circle cx="220" cy="373" r="8" fill="#10B981">
              <animate attributeName="opacity" values="1;0.6;1" dur="2s" repeatCount="indefinite"/>
            </circle>
          </g>
        </svg>
      </div>

      {/* Right side - Bot thought cloud */}
      {(lastBotMessage || isLoading) && (
        <div className="absolute right-0 top-32 w-72 animate-fade-in">
          <svg className="w-full h-auto" viewBox="0 0 320 150" preserveAspectRatio="none">
            <defs>
              <filter id="botBubbleShadow" x="-50%" y="-50%" width="200%" height="200%">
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
            {/* Thought bubble trail pointing left toward robot */}
            <circle cx="25" cy="85" r="8" fill="#334155" stroke="#475569" strokeWidth="3">
              {isLoading && <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite"/>}
            </circle>
            <circle cx="15" cy="95" r="5" fill="#334155" stroke="#475569" strokeWidth="2">
              {isLoading && <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" begin="0.3s"/>}
            </circle>
            <circle cx="8" cy="102" r="3" fill="#334155" stroke="#475569" strokeWidth="2">
              {isLoading && <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" begin="0.6s"/>}
            </circle>

            {/* Main thought cloud */}
            <path
              d="M 60,20 Q 60,10 75,10 Q 90,5 105,10 Q 125,5 140,10 Q 170,5 185,15 Q 205,10 215,20 Q 225,25 225,40 L 225,80 Q 228,95 215,100 Q 210,105 195,105 Q 175,110 160,105 Q 135,110 120,105 Q 95,110 80,105 Q 55,108 45,95 Q 35,85 38,75 L 38,40 Q 35,30 45,20 Q 55,15 60,20 Z"
              fill="#334155"
              stroke="#475569"
              strokeWidth="3"
              filter="url(#botBubbleShadow)"
            />
          </svg>
          <div className="absolute inset-0 p-6 pl-16 pr-8 pt-4">
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <span className="text-slate-300 text-sm font-medium">Thinking</span>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                </div>
              </div>
            ) : lastBotMessage ? (
              <p className="text-slate-100 text-sm leading-relaxed line-clamp-5">
                {lastBotMessage.text}
              </p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

export default RobotChatDisplay;
