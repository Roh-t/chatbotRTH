import React, { useState, useEffect, useRef } from 'react';
import { Send, ArrowLeft, Bot, User, Loader2 } from 'lucide-react';
import { Message, BotConfig } from '../types';
import { generateBotResponse } from '../services/geminiService';
import { Link } from 'react-router-dom';

interface ChatWindowProps {
  botConfig: BotConfig;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ botConfig }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const botResponseText = await generateBotResponse(
        messages, // Pass history
        botConfig.systemPrompt,
        userMsg.content
      );

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: botResponseText,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error('Failed to get response', error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: "I'm encountering a connection issue. Please check your API Key configuration.",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-4xl mx-auto shadow-2xl overflow-hidden md:rounded-xl md:my-4 md:h-[95vh] border border-gray-200">
      {/* Header */}
      <div className={`flex items-center p-4 bg-white border-b border-gray-100 z-10 sticky top-0`}>
        <Link to="/" className="mr-4 p-2 rounded-full hover:bg-gray-100 transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </Link>
        <div className="flex items-center flex-1">
          <div className={`p-2 rounded-lg mr-3 ${botConfig.themeColor.split(' ')[1]} ${botConfig.themeColor.split(' ')[0]}`}>
             <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-gray-800 text-lg">{botConfig.name}</h1>
            <p className="text-xs text-gray-500">Powered by Gemini AI</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50/50">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 p-8 opacity-60">
            <Bot className="w-16 h-16 mb-4" />
            <p className="text-lg font-medium">Start a conversation with {botConfig.name}</p>
            <p className="text-sm">I'm ready to help with your requests!</p>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 shadow-sm relative ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none'
                  : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">
                {msg.content}
              </p>
              <div className={`text-[10px] mt-2 flex items-center ${
                  msg.role === 'user' ? 'text-indigo-200 justify-end' : 'text-gray-400 justify-start'
              }`}>
                {msg.role === 'user' ? <User className="w-3 h-3 mr-1"/> : <Bot className="w-3 h-3 mr-1"/>}
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start w-full">
             <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-none p-4 shadow-sm flex items-center space-x-2">
                <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                <span className="text-gray-400 text-sm">Typing...</span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100 sticky bottom-0 z-10">
        <form onSubmit={handleSendMessage} className="relative flex items-center">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Ask ${botConfig.name}...`}
            className="w-full pl-5 pr-14 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-gray-700 placeholder-gray-400 shadow-inner"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className={`absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-lg transition-all duration-200 ${
              inputText.trim() && !isLoading
                ? 'bg-indigo-600 text-white shadow-md hover:bg-indigo-700 hover:scale-105 active:scale-95'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;