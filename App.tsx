import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { RetroInput } from './components/RetroInput';
import { RetroButton } from './components/RetroButton';
import { UserDirectory } from './components/UserDirectory';
import { ChatWindow } from './components/ChatWindow';
import { AppView, User, Message, ChatSession } from './types';
import { MOCK_USERS, WELCOME_MESSAGE, SYSTEM_USER_ID } from './constants';
import { isSystemChat, generateSystemResponse } from './services/geminiService';

const App: React.FC = () => {
  // State
  const [view, setView] = useState<AppView>(AppView.LOGIN);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [usernameInput, setUsernameInput] = useState('');
  const [chatSessions, setChatSessions] = useState<Record<string, ChatSession>>({});
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  // Load user from local storage on mount (simple persistence)
  useEffect(() => {
    const savedUser = localStorage.getItem('innerstruct_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        setView(AppView.DASHBOARD);
      } catch (e) {
        localStorage.removeItem('innerstruct_user');
      }
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;

    const newUser: User = {
      id: `user_${Date.now()}`,
      username: usernameInput.trim().toLowerCase().replace(/\s+/g, '_'),
      status: 'online',
      bio: 'New entry.',
      isAi: false
    };

    setCurrentUser(newUser);
    localStorage.setItem('innerstruct_user', JSON.stringify(newUser));
    setView(AppView.DASHBOARD);
  };

  const handleLogout = () => {
    localStorage.removeItem('innerstruct_user');
    setCurrentUser(null);
    setActiveChatId(null);
    setChatSessions({});
    setView(AppView.LOGIN);
  };

  const handleStartChat = (targetUserId: string) => {
    setActiveChatId(targetUserId);
    setView(AppView.CHAT);

    // Initialize session if not exists
    if (!chatSessions[targetUserId]) {
      setChatSessions(prev => ({
        ...prev,
        [targetUserId]: {
          userId: targetUserId,
          messages: [],
          draft: ''
        }
      }));
    }
  };

  const handleSendMessage = async (content: string) => {
    if (!currentUser || !activeChatId) return;

    const newMessage: Message = {
      id: crypto.randomUUID(),
      senderId: currentUser.id,
      receiverId: activeChatId,
      content,
      timestamp: Date.now()
    };

    // Update state with user message
    setChatSessions(prev => ({
      ...prev,
      [activeChatId]: {
        ...prev[activeChatId],
        messages: [...prev[activeChatId].messages, newMessage]
      }
    }));

    // If chatting with SYSTEM, trigger AI response
    if (isSystemChat(activeChatId)) {
      // Simulate thinking delay for realism
      setTimeout(async () => {
        // Get response from Gemini
        // We pass the conversation history for context (simplified here to just the session messages)
        const history = chatSessions[activeChatId]?.messages || [];
        const aiResponseText = await generateSystemResponse(history, content);

        const aiMessage: Message = {
          id: crypto.randomUUID(),
          senderId: SYSTEM_USER_ID,
          receiverId: currentUser.id,
          content: aiResponseText,
          timestamp: Date.now()
        };

        setChatSessions(prev => ({
          ...prev,
          [activeChatId]: {
            ...prev[activeChatId],
            messages: [...prev[activeChatId].messages, aiMessage]
          }
        }));
      }, 1000); // 1 second artificial delay for effect
    } else {
        // Mock reply from other users for demo purposes
        // In a real app, this would be handled via WebSocket
        setTimeout(() => {
             const mockReplies = [
                 "I'm receiving you loud and clear.",
                 "Data packet confirmed.",
                 "Hold on, encrypting response...",
                 "Can we move this to a secure channel?",
                 "..."
             ];
             const randomReply = mockReplies[Math.floor(Math.random() * mockReplies.length)];
             
             const replyMsg: Message = {
                id: crypto.randomUUID(),
                senderId: activeChatId,
                receiverId: currentUser.id,
                content: randomReply,
                timestamp: Date.now()
             };

             setChatSessions(prev => ({
                ...prev,
                [activeChatId]: {
                    ...prev[activeChatId],
                    messages: [...prev[activeChatId].messages, replyMsg]
                }
             }));
        }, 3000);
    }
  };

  // Render Logic
  const renderContent = () => {
    if (view === AppView.LOGIN) {
      return (
        <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto w-full">
           <div className="mb-8 w-full border border-[#33ff33] p-4 bg-black">
             <pre className="text-xs sm:text-sm whitespace-pre-wrap leading-tight text-[#33ff33]">
{`
   _____                      
  |_   _|                     
    | |  _ __  _ __   ___ _ __
    | | | '_ \\| '_ \\ / _ \\ '__|
   _| |_| | | | | | |  __/ |   
  |_____|_| |_|_| |_|\\___|_|   
`}
             </pre>
             <p className="mt-4 text-center text-sm border-t border-dashed border-green-900 pt-2">
               STRUCTURAL INTEGRITY: 100%
             </p>
           </div>
           
           <form onSubmit={handleLogin} className="w-full space-y-4">
             <RetroInput 
               label="ENTER_CODENAME" 
               placeholder="username..." 
               value={usernameInput}
               onChange={(e) => setUsernameInput(e.target.value)}
               maxLength={15}
             />
             <RetroButton label="INITIATE_SEQUENCE" type="submit" className="w-full" />
           </form>
        </div>
      );
    }

    if (view === AppView.DASHBOARD) {
      return (
        <div className="h-full flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in duration-500">
           <div className="max-w-2xl border-l-4 border-[#33ff33] pl-6 text-left">
             <h2 className="text-2xl font-bold mb-4">SYSTEM_MESSAGE</h2>
             <pre className="whitespace-pre-wrap font-inherit text-lg leading-relaxed">
               {WELCOME_MESSAGE}
             </pre>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
             <RetroButton 
                label="ACCESS_DIRECTORY" 
                onClick={() => setView(AppView.DIRECTORY)} 
                className="h-24 text-xl"
             />
             <RetroButton 
                label="SYSTEM_LOGS (AI)" 
                onClick={() => handleStartChat(SYSTEM_USER_ID)}
                className="h-24 text-xl"
             />
           </div>
        </div>
      );
    }

    if (view === AppView.DIRECTORY) {
      return currentUser ? (
        <UserDirectory 
          currentUser={currentUser} 
          onSelectUser={handleStartChat} 
        />
      ) : null;
    }

    if (view === AppView.CHAT && activeChatId && currentUser) {
      const partner = MOCK_USERS.find(u => u.id === activeChatId) || {
        id: activeChatId,
        username: 'UNKNOWN_SIGNAL',
        status: 'offline',
        isAi: false
      };

      return (
        <ChatWindow 
          currentUser={currentUser}
          partner={partner}
          messages={chatSessions[activeChatId]?.messages || []}
          onSendMessage={handleSendMessage}
          onClose={() => setView(AppView.DIRECTORY)}
        />
      );
    }

    return null;
  };

  return (
    <Layout 
      currentView={view} 
      username={currentUser?.username} 
      onLogout={handleLogout}
      onNavigate={setView}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;