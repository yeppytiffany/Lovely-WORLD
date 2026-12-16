import React from 'react';
import { NavTab } from '../types';
import { TAB_META } from './NotificationsModal';

interface AppShellProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  unreadCount: number;
  onOpenNotifications: () => void;
  coupleDays: number;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onTabChange,
  unreadCount,
  onOpenNotifications,
  coupleDays,
  children,
}) => {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col lg:flex-row">
      {/* Desktop Sidebar Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-light-surface-container-lowest border-r border-light-outline-variant p-gutter-lg justify-between">
        <div className="flex flex-col gap-gutter-xl">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onTabChange('home')}
            className="flex items-center gap-gutter-sm text-left group focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-md"
          >
            <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined material-symbols-filled text-title-md" aria-hidden="true">
                favorite
              </span>
            </span>
            <span className="font-headline text-headline-sm text-light-on-surface whitespace-nowrap shrink-0">
              心語 Pulse
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="主要導覽" className="flex flex-col gap-gutter-xs">
            {TAB_META.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-gutter-md px-gutter-md py-3 rounded-lg font-label text-label-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-light-surface-container-low text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low/60 hover:text-light-on-surface'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-headline-sm ${isActive ? 'material-symbols-filled' : ''}`}
                    aria-hidden="true"
                  >
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quiet Couple Context Card in Sidebar Footer */}
        <div className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-xs text-light-primary">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              lock
            </span>
            <span className="font-label text-label-sm">小安 &amp; 阿哲</span>
          </div>
          <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            在一起第 {coupleDays} 天
          </p>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Shared Sticky App Header (Mobile full Stitch header, Desktop compact bar) */}
        <header className="sticky top-0 z-20 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant px-page-margin lg:px-gutter-xl py-2.5 flex items-center justify-between w-full max-w-md lg:max-w-5xl mx-auto">
          <div className="flex items-center gap-gutter-sm lg:hidden">
            <span className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined material-symbols-filled text-title-md" aria-hidden="true">
                favorite
              </span>
            </span>
            <span className="font-headline text-headline-sm text-light-on-surface whitespace-nowrap shrink-0">
              心語 Pulse
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              心語 Pulse · {TAB_META.find((t) => t.id === activeTab)?.label}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="查看通知"
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary shrink-0"
          >
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              notifications
            </span>
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-light-primary text-light-on-primary font-mono text-[10px] leading-[18px] text-center tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-page-margin lg:px-gutter-xl py-gutter-lg pb-24 lg:pb-gutter-xl flex flex-col gap-gutter-lg w-full max-w-md lg:max-w-5xl mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation (Hidden on lg+) */}
      <nav
        aria-label="主要導覽"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant px-gutter-sm py-1.5 max-w-md mx-auto"
      >
        <div className="grid grid-cols-5 gap-gutter-xs">
          {TAB_META.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 py-1 min-h-[44px] transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-headline-sm ${isActive ? 'material-symbols-filled' : ''}`}
                  aria-hidden="true"
                >
                  {tab.icon}
                </span>
                <span className="font-label text-label-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
