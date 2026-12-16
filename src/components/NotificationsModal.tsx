import React from 'react';
import { AppNotification, NavTab } from '../types';

interface NotificationsModalProps {
  isOpen: boolean;
  notifications: AppNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onSelectNotification: (notif: AppNotification) => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  notifications,
  onClose,
  onMarkAllRead,
  onSelectNotification,
}) => {
  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[2px] p-0 sm:p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notifications-dialog-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-t-xl sm:rounded-lg p-gutter-lg flex flex-col gap-gutter-md max-h-[82vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-light-outline-variant rounded-full mx-auto sm:hidden" aria-hidden="true" />

        <header className="flex items-center justify-between gap-gutter-sm">
          <div className="flex flex-col">
            <h2 id="notifications-dialog-title" className="font-headline text-headline-sm text-light-on-surface">
              心語提醒
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              {unreadCount > 0 ? `${unreadCount} 則未讀溫柔提醒` : '目前皆已讀'}
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm">
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="px-gutter-sm py-1.5 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
              >
                全部已讀
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="關閉通知"
              className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary flex items-center justify-center transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </header>

        <div className="flex flex-col gap-gutter-sm">
          {notifications.length === 0 ? (
            <p className="py-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">
              暫時沒有新的提醒。
            </p>
          ) : (
            notifications.map((notif) => (
              <button
                key={notif.id}
                type="button"
                onClick={() => onSelectNotification(notif)}
                className={`w-full text-left p-gutter-md rounded-md border transition-colors flex flex-col gap-gutter-xs ${
                  notif.read
                    ? 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                    : 'bg-light-surface-container-low border-light-primary/50 text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-title text-body-md font-semibold text-light-on-surface">
                    {notif.title}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
                    {notif.timeAgo}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {notif.body}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export const TAB_META: { id: NavTab; label: string; icon: string }[] = [
  { id: 'home', label: '首頁', icon: 'home' },
  { id: 'stories', label: '故事', icon: 'auto_stories' },
  { id: 'moments', label: '二人圈', icon: 'favorite' },
  { id: 'quiz', label: '測試', icon: 'psychology' },
  { id: 'support', label: '解憂', icon: 'mail' },
];
