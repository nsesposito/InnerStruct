import React, { useEffect, useRef, useState } from 'react';
import { Message, User } from '../types';
import { RetroButton } from './RetroButton';
import { RetroInput } from './RetroInput';

interface ChatWindowProps {
  messages: Message[];
  currentUser: User;
  partner: User;
  onSendMessage: (content: string) => void;
  onClose: () => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ 
  messages, 
  currentUser, 
  partner, 
  onSendMessage,
  onClose
}) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex justify-between items-center border-b border-[#33ff33] pb-2 mb-2 bg-[#001100] p-2">
        <div className="flex items-center gap-2">
           <span className="animate-pulse text-[#33ff33]">{'>'}</span>
           <span className="uppercase font-bold">UPLINK_ESTABLISHED: {partner.username}</span>
        </div>
        <button onClick={onClose} className="text-red-500 hover:text-red-400 hover:underline">[TERMINATE]</button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 mb-4 bg-black border border-[#003300]">
        {messages.length === 0 ? (
          <div className="text-center opacity-50 mt-10">
            -- NO_DATA_TRANSMITTED --
          </div>
        ) : (
          messages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] ${isMe ? 'text-right' : 'text-left'}`}>
                  <div className={`text-xs mb-1 ${isMe ? 'text-[#33ff33]' : 'text-green-600'}`}>
                    {isMe ? currentUser.username : partner.username} @ {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                  <div className={`inline-block p-3 border ${isMe ? 'border-[#33ff33] bg-[#002200]' : 'border-green-800 bg-[#001100]'}`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="flex gap-2 items-end">
        <div className="flex-1">
          <RetroInput 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type transmission..."
            autoFocus
          />
        </div>
        <RetroButton label="SEND" type="submit" />
      </form>
    </div>
  );
};