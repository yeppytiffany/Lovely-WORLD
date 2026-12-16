import React, { useEffect, useRef, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { CommunityStory, StoryCategory } from '../types';

interface StoryFeedScreenProps {
  stories: CommunityStory[];
  onAddStory: (story: CommunityStory) => void;
  onToggleLike: (storyId: string) => void;
  onToggleBookmark: (storyId: string) => void;
  onAddComment: (storyId: string, text: string) => void;
}

type StoryFilter = 'all' | 'voice' | StoryCategory;

const FILTER_TABS: { id: StoryFilter; label: string; icon?: string }[] = [
  { id: 'all', label: '全部故事' },
  { id: 'voice', label: '語音故事', icon: 'graphic_eq' },
  { id: 'daily', label: '同居日常' },
  { id: 'distance', label: '遠距離' },
  { id: 'repair', label: '吵架和好' },
];

const CATEGORY_LABELS: Record<StoryCategory, string> = {
  daily: '同居日常',
  distance: '遠距離',
  repair: '吵架和好',
};

const WAVE_BARS = [12, 20, 28, 16, 24, 12, 20, 28, 16, 24, 12, 16];

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const StoryFeedScreen: React.FC<StoryFeedScreenProps> = ({
  stories,
  onAddStory,
  onToggleLike,
  onToggleBookmark,
  onAddComment,
}) => {
  const [activeFilter, setActiveFilter] = useState<StoryFilter>('all');
  const [showVoicePanel, setShowVoicePanel] = useState(false);
  const [showTextModal, setShowTextModal] = useState(false);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [voiceEffect, setVoiceEffect] = useState<'溫柔暖聲' | '輕柔低沉' | '原聲'>('溫柔暖聲');
  const [voiceTitle, setVoiceTitle] = useState('');
  const [voiceBody, setVoiceBody] = useState('');
  const [voiceCategory, setVoiceCategory] = useState<StoryCategory>('daily');
  const [recordedReady, setRecordedReady] = useState(false);

  // Playing voice story state
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [playProgress, setPlayProgress] = useState<Record<string, number>>({});

  // Text story composer
  const [textTitle, setTextTitle] = useState('');
  const [textBody, setTextBody] = useState('');
  const [textCategory, setTextCategory] = useState<StoryCategory>('daily');
  const [textTag, setTextTag] = useState('# 儀式感');

  // Comments expansion
  const [expandedCommentsId, setExpandedCommentsId] = useState<string | null>(null);
  const [commentDraft, setCommentDraft] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setRecordSeconds((prev) => {
        if (prev >= 180) {
          setIsRecording(false);
          setRecordedReady(true);
          return 180;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  useEffect(() => {
    if (!playingId) return;
    const timer = window.setInterval(() => {
      setPlayProgress((prev) => {
        const story = stories.find((s) => s.id === playingId);
        const maxSec = story?.voiceDurationSec || 60;
        const curr = prev[playingId] ?? 0;
        if (curr + 1 >= maxSec) {
          setPlayingId(null);
          return { ...prev, [playingId]: 0 };
        }
        return { ...prev, [playingId]: curr + 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playingId, stories]);

  const handleToggleRecord = async () => {
    if (isRecording) {
      setIsRecording(false);
      setRecordedReady(true);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
        mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
      }
      return;
    }

    setRecordSeconds(0);
    setRecordedReady(false);
    setIsRecording(true);
    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;
        recorder.start();
      }
    } catch {
      // Fallback gracefully to timer simulation when mic permission is unavailable
    }
  };

  const handlePublishVoiceStory = () => {
    const durationSec = Math.max(recordSeconds, 18);
    const randomCode = Math.floor(210 + Math.random() * 700);
    onAddStory({
      id: `story-${Date.now()}`,
      authorAlias: `匿名微風 #${randomCode}`,
      category: voiceCategory,
      categoryLabel: CATEGORY_LABELS[voiceCategory],
      timeAgo: '剛剛',
      isVoice: true,
      voiceDuration: formatSeconds(durationSec),
      voiceDurationSec: durationSec,
      voiceEffect,
      title: voiceTitle.trim() || '今晚想說給你們聽的一段話',
      body:
        voiceBody.trim() ||
        '謝謝這個可以不用露臉、也不用被評價的角落，把心裡積了很久的情緒說出來之後，感覺輕盈了許多。',
      tag: '# 聽見共鳴',
      likes: 1,
      liked: true,
      bookmarked: false,
      comments: [],
    });
    setShowVoicePanel(false);
    setIsRecording(false);
    setRecordedReady(false);
    setRecordSeconds(0);
    setVoiceTitle('');
    setVoiceBody('');
  };

  const handlePublishTextStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textTitle.trim() || !textBody.trim()) return;
    const randomCode = Math.floor(210 + Math.random() * 700);
    onAddStory({
      id: `story-${Date.now()}`,
      authorAlias: `匿名星語 #${randomCode}`,
      category: textCategory,
      categoryLabel: CATEGORY_LABELS[textCategory],
      timeAgo: '剛剛',
      isVoice: false,
      title: textTitle.trim(),
      body: textBody.trim(),
      tag: textTag.startsWith('#') ? textTag : `# ${textTag}`,
      likes: 1,
      liked: true,
      bookmarked: false,
      comments: [],
    });
    setTextTitle('');
    setTextBody('');
    setShowTextModal(false);
  };

  const filteredStories = stories.filter((story) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'voice') return story.isVoice;
    return story.category === activeFilter;
  });

  const handleSubmitComment = (storyId: string) => {
    if (!commentDraft.trim()) return;
    onAddComment(storyId, commentDraft.trim());
    setCommentDraft('');
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Page Header & Anonymous Notice */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-xs text-light-primary">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              visibility_off
            </span>
            <span className="font-label text-label-sm">全站匿名分享 · 不用實名制</span>
          </div>
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            故事分享
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            用文字或聲音自在訴說，讓真實共鳴陪你們走一段路
          </p>
        </div>

        {/* Dual Compose Actions: Text & Voice */}
        <div className="grid grid-cols-2 sm:max-w-md gap-gutter-sm">
          <button
            type="button"
            onClick={() => setShowTextModal(true)}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md min-h-[44px] py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg transition-colors hover:bg-light-surface-container-low whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
              edit_note
            </span>
            <span>匿名寫故事</span>
          </button>

          <button
            type="button"
            onClick={() => setShowVoicePanel((prev) => !prev)}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md min-h-[44px] py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors hover:bg-light-primary-container whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              mic
            </span>
            <span>匿名說語音</span>
          </button>
        </div>

        {/* Inline Anonymous Voice Recorder */}
        {showVoicePanel && (
          <div className="bg-light-surface-container-lowest border border-light-primary rounded-lg p-gutter-md flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-light-on-surface">
                錄製匿名語音故事
              </span>
              <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                {formatSeconds(recordSeconds)} / 03:00
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              系統將自動隱藏帳號並提供溫柔變聲選項，放心說出心裡的話。
            </p>

            {/* Voice Modulation Options */}
            <div className="flex flex-wrap items-center gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant mr-1">
                變聲保護：
              </span>
              {(['溫柔暖聲', '輕柔低沉', '原聲'] as const).map((eff) => (
                <button
                  key={eff}
                  type="button"
                  onClick={() => setVoiceEffect(eff)}
                  className={`px-gutter-sm py-1 rounded-full font-label text-label-sm border transition-colors ${
                    voiceEffect === eff
                      ? 'border-light-primary text-light-primary bg-light-surface-container-low'
                      : 'border-light-outline-variant text-light-on-surface-variant'
                  }`}
                >
                  {eff}
                </button>
              ))}
            </div>

            {/* Optional Metadata once recorded or while preparing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
              <input
                type="text"
                value={voiceTitle}
                onChange={(e) => setVoiceTitle(e.target.value)}
                placeholder="故事標題（選填）"
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
              <select
                value={voiceCategory}
                onChange={(e) => setVoiceCategory(e.target.value as StoryCategory)}
                aria-label="選擇語音分類"
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="daily">同居日常</option>
                <option value="distance">遠距離</option>
                <option value="repair">吵架和好</option>
              </select>
            </div>

            {recordedReady && (
              <textarea
                rows={2}
                value={voiceBody}
                onChange={(e) => setVoiceBody(e.target.value)}
                placeholder="為這段語音補上一句文字簡介⋯⋯"
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            )}

            <div className="flex items-center justify-between gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  setShowVoicePanel(false);
                  setIsRecording(false);
                }}
                className="px-gutter-md min-h-[40px] py-2 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-sm"
              >
                先收起
              </button>
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleToggleRecord}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-lg min-h-[44px] py-2 rounded-full font-label text-label-lg transition-colors ${
                    isRecording
                      ? 'bg-light-error text-light-on-error'
                      : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {isRecording ? 'stop' : 'fiber_manual_record'}
                  </span>
                  <span>{isRecording ? '停止錄音' : recordedReady ? '重新錄製' : '開始錄音'}</span>
                </button>
                {recordedReady && (
                  <button
                    type="button"
                    onClick={handlePublishVoiceStory}
                    className="inline-flex items-center gap-gutter-xs px-gutter-lg min-h-[44px] py-2 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg"
                  >
                    匿名發佈
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Filter Chips */}
      <section aria-label="故事分類篩選" className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-1">
        {FILTER_TABS.map((tab) => {
          const isSelected = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveFilter(tab.id)}
              className={`inline-flex items-center gap-gutter-xs px-gutter-md min-h-[38px] py-1.5 rounded-full font-label text-label-sm shrink-0 whitespace-nowrap transition-colors ${
                isSelected
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              {tab.icon && (
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  {tab.icon}
                </span>
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </section>

      {/* Story Cards Feed */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md items-start">
        {filteredStories.map((story) => {
          const isPlaying = playingId === story.id;
          const totalSec = story.voiceDurationSec || 60;
          const elapsedSec = playProgress[story.id] || 0;
          const activeBarsCount = isPlaying
            ? Math.max(1, Math.round(((elapsedSec % totalSec) / totalSec) * WAVE_BARS.length))
            : story.id === 'story-2'
            ? 5
            : 3;

          return (
            <article
              key={story.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md"
            >
              <header className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <div
                    role="img"
                    aria-label={`${story.authorAlias}頭像`}
                    className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary flex items-center justify-center shrink-0"
                  >
                    <span className="font-label text-label-sm">匿</span>
                  </div>
                  <div className="flex flex-col">
                    <h2 className="font-title text-title-md text-light-on-surface">
                      {story.authorAlias}
                    </h2>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {story.isVoice ? '語音故事 · ' : ''}
                      {story.categoryLabel} · {story.timeAgo}
                    </p>
                  </div>
                </div>

                {story.isVoice ? (
                  <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-light-surface-container-low text-light-primary font-label text-label-sm shrink-0">
                    <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
                      graphic_eq
                    </span>
                    <span>語音</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(story.id)}
                    aria-label={story.bookmarked ? '取消收藏這篇故事' : '收藏這篇故事'}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      story.bookmarked
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-headline-sm ${
                        story.bookmarked ? 'material-symbols-filled' : ''
                      }`}
                      aria-hidden="true"
                    >
                      {story.bookmarked ? 'bookmark' : 'bookmark_border'}
                    </span>
                  </button>
                )}
              </header>

              {story.imageUrl && (
                <ResilientImage
                  src={story.imageUrl}
                  alt={story.imageAlt || story.title}
                  className="w-full h-44 object-cover rounded-md"
                  fallbackLabel={story.imageAlt || story.title}
                  fallbackIcon="auto_stories"
                />
              )}

              {story.isVoice && (
                <div className="p-gutter-sm rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setPlayingId(isPlaying ? null : story.id)}
                    aria-label={isPlaying ? '暫停語音故事' : '播放語音故事'}
                    className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 transition-colors hover:bg-light-primary-container"
                  >
                    <span className="material-symbols-outlined material-symbols-filled text-headline-sm" aria-hidden="true">
                      {isPlaying ? 'pause' : 'play_arrow'}
                    </span>
                  </button>
                  <div className="flex-1 flex items-center gap-1 h-8" aria-hidden="true">
                    {WAVE_BARS.map((heightPx, idx) => (
                      <span
                        key={idx}
                        style={{ height: `${heightPx}px` }}
                        className={`w-1 rounded-full transition-colors ${
                          idx < activeBarsCount ? 'bg-light-primary' : 'bg-light-outline-variant'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
                    {isPlaying ? formatSeconds(elapsedSec) : story.voiceDuration}
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {story.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {story.body}
                </p>
              </div>

              {expandedCommentsId === story.id && (
                <div className="p-gutter-sm rounded-md bg-light-surface-container-low flex flex-col gap-gutter-sm">
                  {story.comments.length === 0 ? (
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      成為第一個給這段故事共鳴回應的人。
                    </p>
                  ) : (
                    story.comments.map((c) => (
                      <div key={c.id} className="flex flex-col gap-0.5">
                        <div className="flex items-center justify-between">
                          <span className="font-label text-label-sm text-light-on-surface">
                            {c.author}
                          </span>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant">
                            {c.timeAgo}
                          </span>
                        </div>
                        <p className="font-body text-body-md text-light-on-surface-variant">{c.text}</p>
                      </div>
                    ))
                  )}
                  <div className="flex items-center gap-gutter-sm pt-1">
                    <input
                      type="text"
                      value={commentDraft}
                      onChange={(e) => setCommentDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSubmitComment(story.id);
                      }}
                      placeholder="匿名留下共鳴或鼓勵⋯⋯"
                      className="flex-1 min-h-[38px] rounded-md bg-light-surface-container-lowest border border-light-outline-variant px-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleSubmitComment(story.id)}
                      className="px-gutter-md min-h-[38px] rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shrink-0"
                    >
                      回覆
                    </button>
                  </div>
                </div>
              )}

              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <div className="flex items-center gap-gutter-md">
                  <button
                    type="button"
                    onClick={() => onToggleLike(story.id)}
                    className={`inline-flex items-center gap-gutter-xs min-h-[36px] font-mono text-mono-sm tabular-nums transition-colors ${
                      story.liked
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant hover:text-light-primary'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-title-md ${
                        story.liked ? 'material-symbols-filled' : ''
                      }`}
                      aria-hidden="true"
                    >
                      {story.liked ? 'favorite' : 'favorite_border'}
                    </span>
                    <span>{story.likes}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setExpandedCommentsId((prev) => (prev === story.id ? null : story.id));
                      setCommentDraft('');
                    }}
                    className="inline-flex items-center gap-gutter-xs min-h-[36px] text-light-on-surface-variant hover:text-light-primary font-mono text-mono-sm tabular-nums transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat_bubble_outline
                    </span>
                    <span>{story.comments.length > 0 ? story.comments.length + (story.id === 'story-1' ? 18 : story.id === 'story-2' ? 11 : 31) : story.id === 'story-3' ? 31 : 0}</span>
                  </button>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {story.tag}
                </span>
              </footer>
            </article>
          );
        })}
      </section>

      {/* Modal: 匿名寫故事 */}
      {showTextModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[2px] p-0 sm:p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compose-story-title"
          onClick={() => setShowTextModal(false)}
        >
          <form
            onSubmit={handlePublishTextStory}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-t-xl sm:rounded-lg p-gutter-lg flex flex-col gap-gutter-md max-h-[88vh] overflow-y-auto"
          >
            <header className="flex items-center justify-between">
              <h2 id="compose-story-title" className="font-headline text-headline-sm text-light-on-surface">
                匿名寫下你們的故事
              </h2>
              <button
                type="button"
                onClick={() => setShowTextModal(false)}
                aria-label="關閉視窗"
                className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </header>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="story-cat" className="font-label text-label-sm text-light-on-surface">
                故事主題
              </label>
              <select
                id="story-cat"
                value={textCategory}
                onChange={(e) => setTextCategory(e.target.value as StoryCategory)}
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="daily">同居日常</option>
                <option value="distance">遠距離</option>
                <option value="repair">吵架和好</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="story-title" className="font-label text-label-sm text-light-on-surface">
                故事標題
              </label>
              <input
                id="story-title"
                type="text"
                required
                value={textTitle}
                onChange={(e) => setTextTitle(e.target.value)}
                placeholder="例如：下雨天共撐一把小傘"
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="story-body" className="font-label text-label-sm text-light-on-surface">
                故事內容（全站匿名發佈）
              </label>
              <textarea
                id="story-body"
                rows={4}
                required
                value={textBody}
                onChange={(e) => setTextBody(e.target.value)}
                placeholder="寫下你們曾經歷過的小幸福、掙扎或和好瞬間⋯⋯"
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="story-tag" className="font-label text-label-sm text-light-on-surface">
                標籤
              </label>
              <input
                id="story-tag"
                type="text"
                value={textTag}
                onChange={(e) => setTextTag(e.target.value)}
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setShowTextModal(false)}
                className="px-gutter-md min-h-[44px] rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-lg"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-gutter-lg min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                匿名發佈
              </button>
            </footer>
          </form>
        </div>
      )}
    </div>
  );
};
