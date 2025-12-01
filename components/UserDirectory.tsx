import React from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../constants';
import { RetroButton } from './RetroButton';

interface UserDirectoryProps {
  onSelectUser: (userId: string) => void;
  currentUser: User;
}

export const UserDirectory: React.FC<UserDirectoryProps> = ({ onSelectUser, currentUser }) => {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <h2 className="text-2xl border-b border-[#33ff33] pb-2 mb-4">GLOBAL_USER_INDEX</h2>
      
      <div className="overflow-y-auto flex-1 pr-2 space-y-4">
        {MOCK_USERS.filter(u => u.id !== currentUser.id).map((user) => (
          <div key={user.id} className="border border-[#003300] p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center hover:bg-[#001100] transition-colors gap-4">
            <div>
              <div className="flex items-center gap-3">
                <span className={`w-3 h-3 rounded-none ${user.status === 'online' ? 'bg-[#33ff33] animate-pulse' : 'bg-red-900'}`}></span>
                <span className="text-xl font-bold">{user.username}</span>
                {user.isAi && <span className="text-xs border border-[#33ff33] px-1 bg-[#33ff33] text-black">AI_CORE</span>}
              </div>
              <p className="text-sm opacity-70 mt-1 pl-6">"{user.bio}"</p>
            </div>
            
            <RetroButton 
              label="INITIALIZE_LINK" 
              onClick={() => onSelectUser(user.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};