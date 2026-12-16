import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { DAILY_PROMPTS, STITCH_IMAGES } from '../data/initialData';
import { AnniversaryItem, CommunityStory, NavTab } from '../types';

interface HomeHubScreenProps {
  coupleDays: number;
  anniversaries: AnniversaryItem[];
  partnerPulseText: string;
  hugSentToday: boolean;
  onSendHug: () => void;
  dailyPromptAnswer: string;
  onSaveDailyPrompt: (answer: string) => void;
  featuredStory: CommunityStory;
  answeredQuizCount: number;
  momentsCount: number;
  onNavigate: (tab: NavTab) => void;
}

export const HomeHubScreen: React.FC<HomeHubScreenProps> = ({
  coupleDays,
  anniversaries,
  partnerPulseText,
  hugSentToday,
  onSendHug,
  dailyPromptAnswer,
  onSaveDailyPrompt,
  featuredStory,
  answeredQuizCount,
  momentsCount,
  onNavigate,
}) => {
  const [promptIdx, setPromptIdx] = useState(0);
  const [promptDraft, setPromptDraft] = useState(dailyPromptAnswer);

  const upcomingAnniv = anniversaries[0];

  const handleSavePrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promptDraft.trim()) return;
    onSaveDailyPrompt(promptDraft.trim());
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Warm Couple Greeting Banner */}
      <section className="flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-xs text-light-primary">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              lock
            </span>
            <span className="font-label text-label-sm">小安 &amp; 阿哲 · 陪伴第 {coupleDays} 天</span>
          </div>
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            今天的關係脈搏
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('moments')}
          className="inline-flex items-center gap-gutter-xs px-gutter-md min-h-[44px] py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined material-symbols-filled text-title-md" aria-hidden="true">
            favorite
          </span>
          <span>進入二人圈</span>
        </button>
      </section>

      {/* Top 2-Column Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Partner Pulse Card */}
        <article className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-light-surface-container border border-light-outline-variant shrink-0">
                <ResilientImage
                  src={STITCH_IMAGES.coupleAvatar}
                  alt="小安與阿哲"
                  className="w-full h-full object-cover"
                  isAvatar
                  fallbackIcon="favorite"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-primary">伴侶此刻狀態</span>
                <h2 className="font-title text-title-md text-light-on-surface">阿哲剛更新心情</h2>
              </div>
            </div>
            {upcomingAnniv && (
              <span className="font-mono text-mono-sm text-light-primary tabular-nums shrink-0">
                {upcomingAnniv.title} · {upcomingAnniv.metric}
              </span>
            )}
          </div>

          <div className="p-gutter-md rounded-md bg-light-surface-container-low">
            <p className="font-body text-body-md text-light-on-surface">{partnerPulseText}</p>
          </div>

          <footer className="flex items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={onSendHug}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md min-h-[44px] py-2 rounded-full font-label text-label-lg transition-colors whitespace-nowrap ${
                hugSentToday
                  ? 'bg-light-surface-container-low text-light-primary border border-light-primary'
                  : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                volunteer_activism
              </span>
              <span>{hugSentToday ? '已送出今日抱抱' : '給阿哲一個抱抱'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('moments')}
              className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary min-h-[40px] px-gutter-sm"
            >
              寫下我的心情 →
            </button>
          </footer>
        </article>

        {/* Daily Couple Prompt Card */}
        <article className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-xs text-light-tertiary">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                forum
              </span>
              <span className="font-label text-label-sm">每日微對話</span>
            </div>
            <button
              type="button"
              onClick={() => setPromptIdx((prev) => (prev + 1) % DAILY_PROMPTS.length)}
              className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary min-h-[36px] px-gutter-xs"
            >
              換一題
            </button>
          </header>

          <h2 className="font-headline text-headline-sm text-light-on-surface text-pretty">
            {DAILY_PROMPTS[promptIdx]}
          </h2>

          <form onSubmit={handleSavePrompt} className="flex flex-col gap-gutter-sm">
            <textarea
              rows={2}
              value={promptDraft}
              onChange={(e) => setPromptDraft(e.target.value)}
              placeholder="寫下你的回答，自動存進情侶專屬圈⋯⋯"
              className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
            />
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {dailyPromptAnswer ? '已同步至二人圈紀錄' : '每天三分鐘，保持心意同步'}
              </span>
              <button
                type="submit"
                className="px-gutter-md min-h-[40px] rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
              >
                存進二人圈
              </button>
            </div>
          </form>
        </article>
      </div>

      {/* 4 Quick Exploration Modules */}
      <section className="flex flex-col gap-gutter-md">
        <h2 className="font-headline text-headline-sm text-light-on-surface">探索心語空間</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('moments')}
            className="text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary transition-colors"
          >
            <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">
              favorite
            </span>
            <span className="font-title text-title-md text-light-on-surface">情侶專屬圈</span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              共 {46 + momentsCount} 則紀錄
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('stories')}
            className="text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary transition-colors"
          >
            <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">
              auto_stories
            </span>
            <span className="font-title text-title-md text-light-on-surface">匿名故事分享</span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              文字與語音共鳴
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary transition-colors"
          >
            <span className="material-symbols-outlined text-headline-sm text-light-primary" aria-hidden="true">
              psychology
            </span>
            <span className="font-title text-title-md text-light-on-surface">實景體驗測試</span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              已探索 {answeredQuizCount} / 24 題
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('support')}
            className="text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary transition-colors"
          >
            <span className="material-symbols-outlined text-headline-sm text-light-tertiary" aria-hidden="true">
              mail
            </span>
            <span className="font-title text-title-md text-light-on-surface">解憂與專家</span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              心理師駐站回信
            </span>
          </button>
        </div>
      </section>

      {/* Featured Story Highlight */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-sm text-light-on-surface">今日精選共鳴故事</h2>
          <button
            type="button"
            onClick={() => onNavigate('stories')}
            className="font-label text-label-sm text-light-primary hover:underline min-h-[36px]"
          >
            看更多故事 →
          </button>
        </div>

        <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col sm:flex-row gap-gutter-md items-start">
          {featuredStory.imageUrl && (
            <ResilientImage
              src={featuredStory.imageUrl}
              alt={featuredStory.imageAlt || featuredStory.title}
              className="w-full sm:w-48 h-36 object-cover rounded-md shrink-0"
              fallbackLabel={featuredStory.title}
              fallbackIcon="auto_stories"
            />
          )}
          <div className="flex flex-col gap-gutter-xs flex-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {featuredStory.authorAlias} · {featuredStory.categoryLabel}
            </span>
            <h3 className="font-title text-title-md text-light-on-surface">
              {featuredStory.title}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {featuredStory.body}
            </p>
          </div>
        </article>
      </section>
    </div>
  );
};
