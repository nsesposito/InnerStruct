import React from 'react';
import { AppView } from '../types';
import { RetroButton } from './RetroButton';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  username?: string;
  onLogout: () => void;
  onNavigate: (view: AppView) => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentView, 
  username, 
  onLogout, 
  onNavigate 
}) => {
  return (
    <div className="min-h-screen flex flex-col p-2 sm:p-6 max-w-5xl mx-auto relative z-10">
      {/* Header */}
      <header className="border-b-2 border-[#33ff33] pb-4 mb-6 flex justify-between items-end flex-wrap gap-4">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-glow tracking-tighter uppercase">
            InnerStruct
          </h1>
          <p className="text-xs md:text-sm text-[#33ff33] opacity-80 mt-1">
            v1.0.4 :: SECURE CONNECTION :: {username ? `LOGGED_IN_AS: ${username.toUpperCase()}` : 'GUEST_MODE'}
          </p>
        </div>
        
        {username && (
          <div className="flex gap-2">
            <RetroButton 
              label="DIR" 
              onClick={() => onNavigate(AppView.DIRECTORY)}
              variant={currentView === AppView.DIRECTORY ? 'primary' : 'ghost'}
            />
             <RetroButton 
              label="DASH" 
              onClick={() => onNavigate(AppView.DASHBOARD)}
              variant={currentView === AppView.DASHBOARD ? 'primary' : 'ghost'}
            />
            <RetroButton label="EXIT" variant="danger" onClick={onLogout} />
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden border border-[#003300] bg-black/50 backdrop-blur-sm p-4 shadow-[0_0_15px_rgba(51,255,51,0.1)]">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-6 text-center text-[#33ff33] text-xs opacity-50 uppercase">
        <p>System Status: STABLE | Memory: 64KB OK | {new Date().toLocaleDateString()}</p>
      </footer>
    </div>
  );
};