import React, { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { NotificationsModal } from './components/NotificationsModal';
import {
  INITIAL_ANNIVERSARIES,
  INITIAL_EXPERT_QAS,
  INITIAL_MAILBOX_LETTERS,
  INITIAL_MOMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_STORIES,
} from './data/initialData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { CoupleMomentsScreen } from './screens/CoupleMomentsScreen';
import { ExperienceTestScreen } from './screens/ExperienceTestScreen';
import { HomeHubScreen } from './screens/HomeHubScreen';
import { MailboxAndQAScreen } from './screens/MailboxAndQAScreen';
import { StoryFeedScreen } from './screens/StoryFeedScreen';
import {
  AnniversaryItem,
  AppNotification,
  CommunityStory,
  CoupleMoment,
  ExpertQuestionItem,
  MailboxLetter,
  MoodId,
  NavTab,
} from './types';

const MOOD_LABELS: Record<MoodId, string> = {
  happy: '開心',
  calm: '平靜',
  unhappy: '有點不開心',
  hug: '需要抱抱',
};

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage<NavTab>('pulse_active_tab', 'moments');
  const [anniversaries, setAnniversaries] = useLocalStorage<AnniversaryItem[]>(
    'pulse_anniversaries',
    INITIAL_ANNIVERSARIES
  );
  const [moments, setMoments] = useLocalStorage<CoupleMoment[]>(
    'pulse_moments',
    INITIAL_MOMENTS
  );
  const [stories, setStories] = useLocalStorage<CommunityStory[]>(
    'pulse_stories',
    INITIAL_STORIES
  );
  const [quizAnswers, setQuizAnswers] = useLocalStorage<Record<string, number>>(
    'pulse_quiz_answers',
    { m1: 0 }
  );
  const [letters, setLetters] = useLocalStorage<MailboxLetter[]>(
    'pulse_mailbox_letters',
    INITIAL_MAILBOX_LETTERS
  );
  const [expertQAs, setExpertQAs] = useLocalStorage<ExpertQuestionItem[]>(
    'pulse_expert_qas',
    INITIAL_EXPERT_QAS
  );
  const [notifications, setNotifications] = useLocalStorage<AppNotification[]>(
    'pulse_notifications',
    INITIAL_NOTIFICATIONS
  );
  const [hugSentToday, setHugSentToday] = useLocalStorage<boolean>('pulse_hug_today', false);
  const [dailyPromptAnswer, setDailyPromptAnswer] = useLocalStorage<string>(
    'pulse_daily_prompt',
    ''
  );

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const coupleDays = 730;
  const partnerPulseText = hugSentToday
    ? '阿哲 剛剛收到你的抱抱：謝謝你，回家一起吃晚餐！'
    : '阿哲 10 分鐘前：有點疲憊，想回家吃飯';

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleAddAnniversary = (item: AnniversaryItem) => {
    setAnniversaries((prev) => [item, ...prev]);
    showToast(`已新增紀念日「${item.title}」`);
  };

  const handleAddMoment = (moment: CoupleMoment) => {
    setMoments((prev) => [moment, ...prev]);
    showToast('已發佈至小安 & 阿哲的專屬圈');
  };

  const handleToggleLikeMoment = (id: string) => {
    setMoments((prev) =>
      prev.map((m) => (m.id === id ? { ...m, liked: !m.liked } : m))
    );
  };

  const handleAddMomentReply = (momentId: string, text: string) => {
    setMoments((prev) =>
      prev.map((m) =>
        m.id === momentId
          ? {
              ...m,
              replies: [...m.replies, { id: `rep-${Date.now()}`, author: '小安', text }],
            }
          : m
      )
    );
    showToast('已送出溫暖回覆');
  };

  const handleShareMoodCheckin = (mood: MoodId, tags: string[], note: string) => {
    const newMoment: CoupleMoment = {
      id: `mom-${Date.now()}`,
      author: '小安',
      avatarChar: '安',
      timeLocation: '剛剛 · 情緒紀錄',
      moodLabel: MOOD_LABELS[mood],
      isPrimaryMood: mood === 'happy' || mood === 'hug',
      content: note || `此刻心情：${MOOD_LABELS[mood]}`,
      tags,
      liked: false,
      replies: [],
    };
    setMoments((prev) => [newMoment, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `你分享了「${MOOD_LABELS[mood]}」的心情給阿哲`,
        body: note || '已同步送出溫柔提醒。',
        timeAgo: '剛剛',
        read: false,
        targetTab: 'moments',
      },
      ...prev,
    ]);
    showToast('已將此刻心情溫柔傳送給阿哲');
  };

  const handleAddStory = (story: CommunityStory) => {
    setStories((prev) => [story, ...prev]);
    showToast(story.isVoice ? '匿名語音故事已發佈' : '匿名故事已發佈');
  };

  const handleToggleStoryLike = (storyId: string) => {
    setStories((prev) =>
      prev.map((s) =>
        s.id === storyId
          ? { ...s, liked: !s.liked, likes: s.liked ? s.likes - 1 : s.likes + 1 }
          : s
      )
    );
  };

  const handleToggleStoryBookmark = (storyId: string) => {
    setStories((prev) =>
      prev.map((s) => (s.id === storyId ? { ...s, bookmarked: !s.bookmarked } : s))
    );
  };

  const handleAddStoryComment = (storyId: string, text: string) => {
    setStories((prev) =>
      prev.map((s) =>
        s.id === storyId
          ? {
              ...s,
              comments: [
                ...s.comments,
                {
                  id: `sc-${Date.now()}`,
                  author: '匿名同行者',
                  text,
                  timeAgo: '剛剛',
                },
              ],
            }
          : s
      )
    );
    showToast('已留下匿名共鳴回應');
  };

  const handleSelectQuizAnswer = (questionId: string, optionIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitLetter = (alias: string, durationLabel: string, content: string) => {
    const newLetter: MailboxLetter = {
      id: `mail-${Date.now()}`,
      alias,
      durationLabel,
      timeAgo: '剛剛',
      replyCount: 1,
      content: `「${content}」`,
      featuredReply: {
        id: `mr-${Date.now()}`,
        author: '心語守護團隊 · 收信回執',
        isExpert: true,
        text: '我們已安全收到你的心事。駐站心理師與暖心社群會在 24 小時內陸續為你寫下回信，先給自己一個深呼吸。',
      },
      communityReplies: [],
    };
    setLetters((prev) => [newLetter, ...prev]);
    showToast('解憂信已匿名投遞，請留意暖心回信');
  };

  const handleAddLetterReply = (letterId: string, text: string) => {
    setLetters((prev) =>
      prev.map((l) =>
        l.id === letterId
          ? {
              ...l,
              replyCount: l.replyCount + 1,
              communityReplies: [
                ...l.communityReplies,
                { id: `cr-${Date.now()}`, author: '匿名暖心陪伴者', text },
              ],
            }
          : l
      )
    );
    showToast('已送出你的暖心回信');
  };

  const handleToggleHelpful = (qaId: string) => {
    setExpertQAs((prev) =>
      prev.map((qa) =>
        qa.id === qaId
          ? {
              ...qa,
              helpfulVoted: !qa.helpfulVoted,
              helpfulCount: qa.helpfulVoted ? qa.helpfulCount - 1 : qa.helpfulCount + 1,
            }
          : qa
      )
    );
  };

  const handleSubmitExpertQuestion = (expertName: string, question: string) => {
    const template = expertQAs.find((q) => q.expertName === expertName) || expertQAs[0];
    const newQa: ExpertQuestionItem = {
      id: `qa-${Date.now()}`,
      expertName,
      expertRole: template.expertRole,
      specialty: template.specialty,
      avatarUrl: template.avatarUrl,
      question: `Q：${question}`,
      answer:
        '已收到你的匿名提問！老師將在每週精選專欄中親自回覆，同時建議先用「我感覺⋯⋯而不是你總是⋯⋯」開啟一段不帶指責的對話。',
      helpfulCount: 1,
      helpfulVoted: true,
    };
    setExpertQAs((prev) => [newQa, ...prev]);
    showToast(`已匿名傳送提問給 ${expertName}`);
  };

  const handleSendHug = () => {
    if (hugSentToday) return;
    setHugSentToday(true);
    showToast('已傳送一個溫暖抱抱給阿哲');
  };

  const handleSaveDailyPrompt = (answer: string) => {
    setDailyPromptAnswer(answer);
    setMoments((prev) => [
      {
        id: `mom-prompt-${Date.now()}`,
        author: '小安',
        avatarChar: '安',
        timeLocation: '剛剛 · 每日微對話',
        moodLabel: '心意同步',
        isPrimaryMood: true,
        content: answer,
        liked: false,
        replies: [],
      },
      ...prev,
    ]);
    showToast('已儲存今日微對話並同步至二人圈');
  };

  return (
    <>
      <AppShell
        activeTab={activeTab}
        onTabChange={setActiveTab}
        unreadCount={unreadCount}
        onOpenNotifications={() => setIsNotifOpen(true)}
        coupleDays={coupleDays}
      >
        {activeTab === 'home' && (
          <HomeHubScreen
            coupleDays={coupleDays}
            anniversaries={anniversaries}
            partnerPulseText={partnerPulseText}
            hugSentToday={hugSentToday}
            onSendHug={handleSendHug}
            dailyPromptAnswer={dailyPromptAnswer}
            onSaveDailyPrompt={handleSaveDailyPrompt}
            featuredStory={stories[0]}
            answeredQuizCount={Object.keys(quizAnswers).length}
            momentsCount={moments.length}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'moments' && (
          <CoupleMomentsScreen
            coupleDays={coupleDays}
            anniversaries={anniversaries}
            onAddAnniversary={handleAddAnniversary}
            moments={moments}
            onAddMoment={handleAddMoment}
            onToggleLikeMoment={handleToggleLikeMoment}
            onAddReply={handleAddMomentReply}
            onShareMoodCheckin={handleShareMoodCheckin}
            partnerPulseText={partnerPulseText}
          />
        )}

        {activeTab === 'stories' && (
          <StoryFeedScreen
            stories={stories}
            onAddStory={handleAddStory}
            onToggleLike={handleToggleStoryLike}
            onToggleBookmark={handleToggleStoryBookmark}
            onAddComment={handleAddStoryComment}
          />
        )}

        {activeTab === 'quiz' && (
          <ExperienceTestScreen
            quizAnswers={quizAnswers}
            onSelectAnswer={handleSelectQuizAnswer}
          />
        )}

        {activeTab === 'support' && (
          <MailboxAndQAScreen
            letters={letters}
            onSubmitLetter={handleSubmitLetter}
            onAddLetterReply={handleAddLetterReply}
            expertQAs={expertQAs}
            onToggleHelpful={handleToggleHelpful}
            onSubmitExpertQuestion={handleSubmitExpertQuestion}
          />
        )}
      </AppShell>

      <NotificationsModal
        isOpen={isNotifOpen}
        notifications={notifications}
        onClose={() => setIsNotifOpen(false)}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
        onSelectNotification={(notif) => {
          setNotifications((prev) =>
            prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
          );
          setActiveTab(notif.targetTab);
          setIsNotifOpen(false);
        }}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-gutter-lg py-2.5 rounded-full bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-sm shadow-md whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </>
  );
}
