import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Message, Source } from '../types';
import { Send, Bot, User, Sparkles, Globe, ExternalLink } from 'lucide-react';
import Button from './Button';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: '1', 
      role: 'assistant', 
      content: 'Hello! I am your Mantle RWA Advisor. I can search the web for the latest news to help you decide which assets to buy.' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: input,
        config: {
          tools: [{ googleSearch: {} }],
          systemInstruction: `You are an expert crypto investment analyst specializing in the Mantle Network and Real World Assets (RWAs). 
          
          Your goal is to provide up-to-date, actionable investment advice.
          
          When a user asks what to buy or about market trends:
          1. USE the Google Search tool to find the LATEST news, APY rates, and market sentiment for assets like mGold (Mantle Gold), USDY (Ondo US Dollar Yield), and other RWAs on Mantle.
          2. Synthesize this information into a clear recommendation.
          3. Mention specific APYs or recent partnerships if found in the search results.
          4. Be concise but professional.`,
        }
      });

      const responseText = response.text || "I couldn't find any specific information on that right now.";
      
      // Extract grounding sources (search results)
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      const sources: Source[] = [];
      
      if (groundingChunks) {
        groundingChunks.forEach(chunk => {
          if (chunk.web) {
            sources.push({
              title: chunk.web.title || 'Source',
              uri: chunk.web.uri || '#'
            });
          }
        });
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        sources: sources.length > 0 ? sources : undefined
      };

      setMessages(prev => [...prev, aiMsg]);

    } catch (error) {
      console.error("AI Error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm having trouble connecting to the network to fetch the latest news. Please try again."
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="bg-[#1f1f1f] border border-white/5 rounded-xl shadow-lg flex flex-col h-[600px] overflow-hidden">
      <div className="p-4 border-b border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-mantle-green" />
          <div>
            <h3 className="font-semibold text-white text-sm">Mantle AI Advisor</h3>
            <p className="text-[10px] text-gray-400">Powered by Gemini 3 & Google Search</p>
          </div>
        </div>
        <div className="flex items-center space-x-1 px-2 py-0.5 rounded border border-mantle-green/20 bg-mantle-green/5">
          <Globe className="w-3 h-3 text-mantle-green" />
          <span className="text-[10px] font-medium text-mantle-green">Live Access</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm ${
              msg.role === 'user' 
                ? 'bg-[#0078d4] text-white rounded-br-none' 
                : 'bg-[#2d2d2d] text-gray-200 border border-white/5 rounded-bl-none'
            }`}>
              <div className="whitespace-pre-wrap">{msg.content}</div>
              
              {/* Render Sources if available */}
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-4 pt-3 border-t border-white/10">
                  <p className="text-[10px] uppercase text-gray-500 font-semibold mb-2 flex items-center">
                    <Globe className="w-3 h-3 mr-1" />
                    Sources
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {msg.sources.map((source, idx) => (
                      <a 
                        key={idx} 
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 bg-black/30 hover:bg-black/50 border border-white/10 rounded px-2 py-1.5 transition-colors group max-w-full"
                      >
                        <span className="text-xs text-mantle-green truncate max-w-[150px]">{source.title}</span>
                        <ExternalLink className="w-3 h-3 text-gray-500 group-hover:text-white" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isThinking && (
          <div className="flex justify-start">
            <div className="bg-[#2d2d2d] border border-white/5 rounded-2xl rounded-bl-none p-4 flex items-center space-x-3">
              <div className="flex space-x-1">
                <span className="w-2 h-2 bg-mantle-green rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-mantle-green rounded-full animate-bounce delay-100"></span>
                <span className="w-2 h-2 bg-mantle-green rounded-full animate-bounce delay-200"></span>
              </div>
              <span className="text-xs text-gray-400 font-medium">Scanning Google Search results...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-3 border-t border-white/5 bg-[#252525]">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask: What is the best RWA to buy on Mantle today?"
            className="flex-1 bg-[#1a1a1a] border border-[#333] rounded-md px-3 py-2.5 text-sm text-white focus:outline-none focus:border-mantle-green focus:ring-1 focus:ring-mantle-green transition-all placeholder:text-gray-600"
            disabled={isThinking}
          />
          <Button type="button" onClick={handleSend} disabled={!input.trim() || isThinking} className="px-4">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AIChat;