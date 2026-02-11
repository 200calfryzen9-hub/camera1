import React, { ReactNode } from 'react';
import { AppState } from '../types';

interface LayoutProps {
  children: ReactNode;
  state: AppState;
  goToHome: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, state, goToHome }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden">
      <header className="bg-green-700 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={goToHome}>
            <span className="text-xl font-bold">CattleLog AI</span>
            <span className="text-xs bg-green-600 px-2 py-0.5 rounded-full border border-green-500">Beta</span>
          </div>
        </div>
      </header>

      <main className="flex-grow p-4 overflow-y-auto">
        {children}
      </main>

      <footer className="bg-gray-100 p-4 text-center text-xs text-gray-500 border-t border-gray-200">
        <p>Gemini 3 Flash Powered</p>
      </footer>
    </div>
  );
};
