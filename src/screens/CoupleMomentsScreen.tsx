import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { STITCH_IMAGES } from '../data/initialData';
import { AnniversaryItem, CoupleMoment, MoodId } from '../types';

interface CoupleMomentsScreenProps {
  coupleDays: number;
  anniversaries: AnniversaryItem[];
  onAddAnniversary: (item: AnniversaryItem) => void;
  moments: CoupleMoment[];
  onAddMoment: (moment: CoupleMoment) => void;
  onToggleLikeMoment: (id: string) => void;
  onAddReply: (momentId: string, text: string) => void;
  onShareMoodCheckin: (mood: MoodId, tags: string[], note: string) => void;
  partnerPulseText: string;
}

const MOOD_OPTIONS: { id: MoodId; label: string; icon: string }[] = [
  { id: 'happy', label: '開心', icon: 'sentiment_satisfied' },
  { id: 'calm', label: '平靜', icon: 'spa' },
  { id: 'unhappy', label: '有點不開心', icon: 'sentiment_dissatisfied' },
  { id: 'hug', label: '需要抱抱', icon: 'volunteer_activism' },
];

const REASON_TAGS_BY_MOOD: Record<MoodId, string[]> = {
  unhappy: ['# 回訊息太慢', '# 溝通語氣太急', '# 工作好累'],
  hug: ['# 今天好想你', '# 需要充充電', '# 想聽你的聲音'],
  happy: ['# 小小確幸', '# 想到你很開心', '# 晚餐好好吃'],
  calm: ['# 心裡很踏實', '# 喜歡這樣的慢節奏', '# 晚安前聊聊'],
};

const PHOTO_PRESETS = [
  { label: '不使用照片', url: '' },
  { label: '家裡晚餐', url: STITCH_IMAGES.homeCooking },
  { label: '陽台咖啡', url: STITCH_IMAGES.balconyCoffee },
];

export const CoupleMomentsScreen: React.FC<CoupleMomentsScreenProps> = ({
  coupleDays,
  anniversaries,
  onAddAnniversary,
  moments,
  onAddMoment,
  onToggleLikeMoment,
  onAddReply,
  onShareMoodCheckin,
  partnerPulseText,
}) => {
  const [selectedMood, setSelectedMood] = useState<MoodId>('unhappy');
  const [selectedTags, setSelectedTags] = useState<string[]>(['# 回訊息太慢']);
  const [moodNote, setMoodNote] = useState(
    '下午忙到沒時間吃飯，看到訊息又很簡短，突然覺得有點委屈。'
  );

  const [replyOpenId, setReplyOpenId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  // New Moment Modal
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [newContent, setNewContent] = useState('');
  const [newLocation, setNewLocation] = useState('家裡客廳');
  const [newMoodLabel, setNewMoodLabel] = useState('幸福');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');

  // New Anniversary Modal
  const [isAnnivOpen, setIsAnnivOpen] = useState(false);
  const [annivTitle, setAnnivTitle] = useState('');
  const [annivDate, setAnnivDate] = useState('');

  const handleSelectMood = (mood: MoodId) => {
    setSelectedMood(mood);
    setSelectedTags([]);
    if (mood === 'unhappy') {
      setMoodNote('下午忙到沒時間吃飯，看到訊息又很簡短，突然覺得有點委屈。');
    } else if (mood === 'hug') {
      setMoodNote('今天能量有點低，下班想先靠在你肩膀上安靜抱抱三分鐘。');
    } else if (mood === 'happy') {
      setMoodNote('剛看到一件很有趣的小事，好想馬上分享給你！');
    } else {
      setMoodNote('泡了一杯熱茶，覺得有你在的日子很踏實。');
    }
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const getMoodPromptLabel = () => {
    if (selectedMood === 'unhappy') return '記下為什麼不開心，讓對方更懂你：';
    if (selectedMood === 'hug') return '想獲得什麼樣的抱抱或陪伴？';
    return '想對另一半說些什麼？';
  };

  const handleShareMood = () => {
    if (!moodNote.trim() && selectedTags.length === 0) return;
    onShareMoodCheckin(selectedMood, selectedTags, moodNote.trim());
    setMoodNote('');
    setSelectedTags([]);
  };

  const handleSubmitReply = (momentId: string) => {
    if (!replyDraft.trim()) return;
    onAddReply(momentId, replyDraft.trim());
    setReplyDraft('');
    setReplyOpenId(null);
  };

  const handlePublishMoment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    onAddMoment({
      id: `mom-${Date.now()}`,
      author: '小安',
      avatarChar: '安',
      timeLocation: `剛剛 ${hh}:${mm} · ${newLocation.trim() || '我們的小角落'}`,
      moodLabel: newMoodLabel,
      isPrimaryMood: newMoodLabel === '幸福',
      imageUrl: newPhotoUrl || undefined,
      imageAlt: newPhotoUrl ? `${newLocation || '情侶日常'}照片` : undefined,
      content: newContent.trim(),
      liked: false,
      replies: [],
    });
    setNewContent('');
    setNewPhotoUrl('');
    setIsComposeOpen(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublishAnniversary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annivTitle.trim() || !annivDate) return;
    const target = new Date(annivDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);
    const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    const isCountdown = diffDays >= 0;
    const metric = isCountdown ? `還有 ${diffDays} 天` : `${Math.abs(diffDays)} 天`;

    onAddAnniversary({
      id: `ann-${Date.now()}`,
      title: annivTitle.trim(),
      metric,
      isCountdown,
    });
    setAnnivTitle('');
    setAnnivDate('');
    setIsAnnivOpen(false);
  };

  const totalCount = 46 + moments.length;

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Page Header & Private Space Badge */}
      <section className="flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-xs text-light-primary">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              lock
            </span>
            <span className="font-label text-label-sm">僅限 小安 &amp; 阿哲 可見</span>
          </div>
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
            情侶專屬圈
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setIsComposeOpen(true)}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md min-h-[44px] py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors hover:bg-light-primary-container shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add_photo_alternate
          </span>
          <span>發動態</span>
        </button>
      </section>

      {/* Top Desktop 2-Column Grid: Anniversaries + Mood Check-in */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Special Anniversaries Card */}
        <section aria-label="特別紀念日" className="lg:col-span-5">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-light-surface-container border border-light-outline-variant shrink-0">
                  <ResilientImage
                    src={STITCH_IMAGES.coupleAvatar}
                    alt="小安與阿哲"
                    className="w-full h-full object-cover"
                    isAvatar
                    fallbackIcon="favorite"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    我們已經在一起
                  </span>
                  <div className="flex items-baseline gap-gutter-xs">
                    <span className="font-display text-display-lg-mobile text-light-primary tabular-nums">
                      {coupleDays}
                    </span>
                    <span className="font-label text-label-lg text-light-on-surface">天</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAnnivOpen(true)}
                className="inline-flex items-center gap-gutter-xs px-gutter-md min-h-[40px] py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-light-surface-container transition-colors whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  event
                </span>
                <span>新增紀念日</span>
              </button>
            </header>

            <div className="grid grid-cols-2 gap-gutter-sm">
              {anniversaries.map((ann) => (
                <div
                  key={ann.id}
                  className="p-gutter-sm rounded-md bg-light-surface-container-low flex items-center justify-between gap-gutter-xs"
                >
                  <span className="font-label text-label-sm text-light-on-surface truncate">
                    {ann.title}
                  </span>
                  <span
                    className={`font-mono text-mono-sm tabular-nums shrink-0 ${
                      ann.isCountdown ? 'text-light-primary' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {ann.metric}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* Mood & Unhappy Reason Check-in Card */}
        <section aria-label="心情與情緒紀錄" className="lg:col-span-7">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-md text-light-on-surface">
                  今天心情怎麼樣？
                </h2>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  {partnerPulseText}
                </p>
              </div>
            </header>

            {/* Mood Selector Chips */}
            <div className="flex flex-wrap items-center gap-gutter-sm" role="radiogroup" aria-label="選擇此刻心情">
              {MOOD_OPTIONS.map((mood) => {
                const isSelected = selectedMood === mood.id;
                return (
                  <button
                    key={mood.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectMood(mood.id)}
                    className={`inline-flex items-center gap-gutter-xs px-gutter-md min-h-[40px] py-1.5 rounded-full font-label text-label-sm transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      {mood.icon}
                    </span>
                    <span>{mood.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Why Unhappy / Mood Note Box */}
            <div className="p-gutter-md rounded-md bg-light-surface-container-low flex flex-col gap-gutter-sm">
              <label htmlFor="mood-note-input" className="font-label text-label-sm text-light-on-surface">
                {getMoodPromptLabel()}
              </label>
              <div className="flex flex-wrap gap-gutter-xs">
                {REASON_TAGS_BY_MOOD[selectedMood].map((tag) => {
                  const isTagSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-gutter-sm min-h-[34px] py-1 rounded-full bg-light-surface-container-lowest border font-label text-label-sm transition-colors whitespace-nowrap ${
                        isTagSelected
                          ? 'border-light-primary text-light-primary'
                          : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-outline'
                      }`}
                    >
                      <span>{tag}</span>
                    </button>
                  );
                })}
              </div>
              <textarea
                id="mood-note-input"
                rows={2}
                value={moodNote}
                onChange={(e) => setMoodNote(e.target.value)}
                placeholder="寫下此刻的小情緒，或希望對方怎麼陪你⋯⋯"
                className="w-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md p-gutter-sm focus:border-light-primary focus:outline-none"
              />
            </div>

            <footer className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                傳送後對方會收到溫柔提醒
              </span>
              <button
                type="button"
                onClick={handleShareMood}
                className="inline-flex items-center justify-center px-gutter-lg min-h-[44px] py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors hover:bg-light-primary-container shrink-0 whitespace-nowrap"
              >
                <span>分享給對方</span>
              </button>
            </footer>
          </article>
        </section>
      </div>

      {/* Private Couple Moments Feed */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            專屬朋友圈動態
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            共 {totalCount} 則紀錄
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md items-start">
          {moments.map((moment) => (
            <article
              key={moment.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md"
            >
              <header className="flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <div
                    role="img"
                    aria-label={`${moment.author}頭像`}
                    className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary flex items-center justify-center shrink-0"
                  >
                    <span className="font-label text-label-sm">{moment.avatarChar}</span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {moment.author}
                    </h3>
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {moment.timeLocation}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full bg-light-surface-container-low font-label text-label-sm whitespace-nowrap ${
                    moment.isPrimaryMood ? 'text-light-primary' : 'text-light-on-surface-variant'
                  }`}
                >
                  <span>{moment.moodLabel}</span>
                </span>
              </header>

              {moment.imageUrl && (
                <ResilientImage
                  src={moment.imageUrl}
                  alt={moment.imageAlt || '情侶日常紀錄'}
                  className="w-full h-44 object-cover rounded-md"
                  fallbackLabel={moment.imageAlt || '溫暖生活片段'}
                  fallbackIcon="photo_camera"
                />
              )}

              <p className="font-body text-body-md text-light-on-surface text-pretty">
                {moment.content}
              </p>

              {moment.tags && moment.tags.length > 0 && (
                <p className="font-label text-label-sm text-light-primary">
                  {moment.tags.join(' · ')}
                </p>
              )}

              {moment.replies.length > 0 && (
                <div className="p-gutter-sm rounded-md bg-light-surface-container-low flex flex-col gap-gutter-xs">
                  {moment.replies.map((reply) => (
                    <p key={reply.id} className="font-body text-body-md text-light-on-surface-variant">
                      <span className="font-title text-light-on-surface">{reply.author}：</span>
                      {reply.text}
                    </p>
                  ))}
                </div>
              )}

              {replyOpenId === moment.id && (
                <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                  <input
                    type="text"
                    value={replyDraft}
                    onChange={(e) => setReplyDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSubmitReply(moment.id);
                    }}
                    placeholder="寫一句溫暖的回覆給對方⋯⋯"
                    className="flex-1 min-h-[40px] rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleSubmitReply(moment.id)}
                    className="px-gutter-md min-h-[40px] rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0"
                  >
                    送出
                  </button>
                </div>
              )}

              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onToggleLikeMoment(moment.id)}
                  className={`inline-flex items-center gap-gutter-xs min-h-[40px] font-label text-label-sm transition-colors ${
                    moment.liked
                      ? 'text-light-primary'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-title-md ${
                      moment.liked ? 'material-symbols-filled' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {moment.liked ? 'favorite' : 'favorite_border'}
                  </span>
                  <span>{moment.liked ? '已送出愛心' : '送出愛心'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReplyOpenId((prev) => (prev === moment.id ? null : moment.id));
                    setReplyDraft('');
                  }}
                  className="inline-flex items-center gap-gutter-xs min-h-[40px] text-light-on-surface-variant hover:text-light-primary font-label text-label-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat_bubble_outline
                  </span>
                  <span>回覆這則動態</span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Modal: 發動態 */}
      {isComposeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[2px] p-0 sm:p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compose-moment-title"
          onClick={() => setIsComposeOpen(false)}
        >
          <form
            onSubmit={handlePublishMoment}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-t-xl sm:rounded-lg p-gutter-lg flex flex-col gap-gutter-md max-h-[88vh] overflow-y-auto"
          >
            <header className="flex items-center justify-between">
              <h2 id="compose-moment-title" className="font-headline text-headline-sm text-light-on-surface">
                發佈情侶專屬動態
              </h2>
              <button
                type="button"
                onClick={() => setIsComposeOpen(false)}
                aria-label="關閉視窗"
                className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </header>

            <div className="flex flex-col gap-gutter-xs">
              <label className="font-label text-label-sm text-light-on-surface">此刻氛圍</label>
              <div className="flex flex-wrap gap-gutter-xs">
                {['幸福', '平靜', '想念', '微委屈'].map((lbl) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => setNewMoodLabel(lbl)}
                    className={`px-gutter-md py-1.5 rounded-full font-label text-label-sm transition-colors ${
                      newMoodLabel === lbl
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="moment-location" className="font-label text-label-sm text-light-on-surface">
                地點或情境
              </label>
              <input
                id="moment-location"
                type="text"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                placeholder="例如：家裡餐桌、巷口散步"
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="moment-text" className="font-label text-label-sm text-light-on-surface">
                記錄這刻的心情
              </label>
              <textarea
                id="moment-text"
                rows={3}
                required
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="寫下只屬於你們兩人的生活小事⋯⋯"
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">搭配照片（選填）</span>
              <div className="flex flex-wrap items-center gap-gutter-xs">
                {PHOTO_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setNewPhotoUrl(preset.url)}
                    className={`px-gutter-sm py-1.5 rounded-full font-label text-label-sm border transition-colors ${
                      newPhotoUrl === preset.url
                        ? 'border-light-primary text-light-primary bg-light-surface-container-low'
                        : 'border-light-outline-variant text-light-on-surface-variant'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
                <label className="px-gutter-sm py-1.5 rounded-full font-label text-label-sm border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary cursor-pointer">
                  上傳相片
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setIsComposeOpen(false)}
                className="px-gutter-md min-h-[44px] rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-lg"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-gutter-lg min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                發佈動態
              </button>
            </footer>
          </form>
        </div>
      )}

      {/* Modal: 新增紀念日 */}
      {isAnnivOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-[2px] p-0 sm:p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-anniv-title"
          onClick={() => setIsAnnivOpen(false)}
        >
          <form
            onSubmit={handlePublishAnniversary}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-t-xl sm:rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
          >
            <header className="flex items-center justify-between">
              <h2 id="add-anniv-title" className="font-headline text-headline-sm text-light-on-surface">
                新增特別紀念日
              </h2>
              <button
                type="button"
                onClick={() => setIsAnnivOpen(false)}
                aria-label="關閉視窗"
                className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </header>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="anniv-title" className="font-label text-label-sm text-light-on-surface">
                紀念日名稱
              </label>
              <input
                id="anniv-title"
                type="text"
                required
                value={annivTitle}
                onChange={(e) => setAnnivTitle(e.target.value)}
                placeholder="例如：一起搬新家、跨年旅行"
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="anniv-date" className="font-label text-label-sm text-light-on-surface">
                日期（自動計算倒數或已過天數）
              </label>
              <input
                id="anniv-date"
                type="date"
                required
                value={annivDate}
                onChange={(e) => setAnnivDate(e.target.value)}
                className="w-full rounded-md bg-light-surface-container-low border border-light-outline-variant px-gutter-sm py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </div>

            <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setIsAnnivOpen(false)}
                className="px-gutter-md min-h-[44px] rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-lg"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-gutter-lg min-h-[44px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
              >
                儲存紀念日
              </button>
            </footer>
          </form>
        </div>
      )}
    </div>
  );
};
