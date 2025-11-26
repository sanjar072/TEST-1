import React, { useState } from 'react';
import { LayoutDashboard, Settings, FileBarChart, Scissors, ChevronLeft, ChevronRight, Package, ClipboardList, CalendarCheck } from 'lucide-react';
import { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setPage }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { id: 'attendance', label: 'Табель', icon: CalendarCheck },
    { id: 'daily', label: 'Ежедневный Ввод', icon: LayoutDashboard },
    { id: 'warehouse', label: 'Склад', icon: Package },
    { id: 'templates', label: 'Шаблоны (Модели)', icon: ClipboardList },
    { id: 'report', label: 'Отчет по Зарплате', icon: FileBarChart },
    { id: 'settings', label: 'Настройки', icon: Settings },
  ] as const;

  return (
    <aside className={`${isCollapsed ? 'w-20' : 'w-20 md:w-64'} bg-slate-900 text-white flex flex-col shrink-0 transition-all duration-300 relative z-20 print:hidden`}>
      
      {/* Desktop Toggle Button */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-9 bg-slate-800 text-slate-400 hover:text-white w-6 h-6 rounded-full border border-slate-700 hidden md:flex items-center justify-center z-50 shadow-sm"
        title={isCollapsed ? "Развернуть" : "Свернуть"}
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div className="h-16 flex items-center justify-center md:justify-start md:px-6 border-b border-slate-800 overflow-hidden">
        <Scissors className="w-8 h-8 text-indigo-400 shrink-0" />
        <span className={`ml-3 font-bold text-lg transition-opacity duration-300 ${isCollapsed ? 'opacity-0 hidden' : 'hidden md:block'}`}>
          ШвейЦех
        </span>
      </div>

      <nav className="flex-1 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          // @ts-ignore
          const onClick = () => setPage(item.id);
          
          return (
            <button
              key={item.id}
              onClick={onClick}
              className={`w-full flex items-center px-4 md:px-6 py-3 hover:bg-slate-800 transition-colors relative group ${
                isActive ? 'bg-slate-800 border-r-4 border-indigo-500 text-white' : 'text-slate-400'
              }`}
            >
              <Icon className="w-6 h-6 shrink-0" />
              <span className={`ml-3 font-medium transition-opacity duration-300 ${isCollapsed ? 'opacity-0 hidden' : 'hidden md:block'}`}>
                {item.label}
              </span>

              {/* Tooltip for collapsed mode (Desktop only) */}
              {isCollapsed && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 border border-slate-700 whitespace-nowrap hidden md:block">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      <div className={`p-4 border-t border-slate-800 text-xs text-slate-500 hidden md:block text-center transition-opacity duration-300 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>
        {!isCollapsed && <span>v1.0.0 &copy; 2024</span>}
      </div>
    </aside>
  );
};